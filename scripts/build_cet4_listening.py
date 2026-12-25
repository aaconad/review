#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build 50 authentic CET-4 listening questions + audio.

Sources (public exam-review pages, 2024-06 / 2024-12 Set 1):
  * questions / options / answers / full transcripts:
      https://english-exam.lazynote.cn/cet4/sections/listening/<paper>/
  * official-style passage recordings:
      https://www.yingyuzhenti.com/cet-4/papers/<paper>/listening

The downloaded recording contains the passage followed by a long pause and the
"Questions X and Y are based on ..." announcement.  We cut the passage at the
first long silence, then append a neural-TTS reading of each individual
question, producing one self-contained audio file per question.  This keeps the
existing per-question player working while preserving the real exam audio.

Run from the repository root:
    python3 scripts/build_cet4_listening.py
"""
from __future__ import annotations

import asyncio
import json
import re
import subprocess
import sys
import tempfile
import time
import urllib.request
from pathlib import Path

from bs4 import BeautifulSoup
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
AUDIO_OUT = ROOT / "public" / "audio" / "listening"
TS_SCRIPTS = ROOT / "src" / "data" / "english" / "cet4ListeningScripts.ts"
TS_QUESTIONS = ROOT / "src" / "data" / "english" / "questionsCet4.ts"

PAPERS = [
    {
        "key": "2024-12-1",
        "label": "2024年12月第1套",
        "lazy": "https://english-exam.lazynote.cn/cet4/sections/listening/2024-12-1/",
        "ying": "https://www.yingyuzhenti.com/cet-4/papers/2024-12-set1/listening",
    },
    {
        "key": "2024-06-1",
        "label": "2024年6月第1套",
        "lazy": "https://english-exam.lazynote.cn/cet4/sections/listening/2024-06-1/",
        "ying": "https://www.yingyuzhenti.com/cet-4/papers/2024-06-set1/listening",
    },
]

QUESTION_VOICE = "en-US-EmmaNeural"
QUESTION_RATE = "-5%"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"


def fetch(url: str) -> bytes:
    last = None
    for attempt in range(4):
        try:
            req = urllib.request.Request(
                url,
                headers={
                    "User-Agent": UA,
                    "Referer": "https://www.yingyuzhenti.com/",
                    "Accept-Language": "en-US,en;q=0.9,zh-CN;q=0.8",
                },
            )
            return urllib.request.urlopen(req, timeout=60).read()
        except Exception as exc:  # noqa: BLE001
            last = exc
            time.sleep(2 + attempt * 2)
    raise RuntimeError(f"fetch failed: {url}: {last}")


def parse_lazynote(html: str):
    soup = BeautifulSoup(html, "html.parser")
    pieces = []
    for piece in soup.select(".lt-piece"):
        head = piece.select_one(".lt-piece-head")
        head_text = " ".join(head.get_text(" ", strip=True).split()) if head else ""
        m = re.search(r"Questions?\s+(\d+)(?:\s+(?:and|to)\s+(\d+))?", head_text)
        if not m:
            continue
        a = int(m.group(1))
        b = int(m.group(2) or a)
        paras = []
        for p in piece.select("p.lt-en"):
            for sp in p.select(".exam-pno"):
                sp.decompose()
            paras.append(" ".join(p.get_text(" ", strip=True).split()))
        pieces.append({"heading": head_text, "from": a, "to": b, "paras": paras})

    questions = []
    for unit in soup.select(".lqp-unit"):
        qid = unit.get("id", "")
        m = re.search(r"(\d+)$", qid)
        if not m:
            continue
        num = int(m.group(1))
        stem_el = unit.select_one("p.rp-stem-en")
        stem = " ".join(stem_el.get_text(" ", strip=True).split()) if stem_el else ""
        opts = []
        for sp in unit.select("span[data-pdh-letter]"):
            opts.append(
                {
                    "letter": sp.get("data-pdh-letter", "").strip(),
                    "text": " ".join(sp.get_text(" ", strip=True).split()),
                }
            )
        ans_el = unit.select_one("strong.rp-ans")
        ans = ans_el.get_text(strip=True) if ans_el else ""
        qtype_el = unit.select_one(".rp-qtype")
        qtype = qtype_el.get_text(strip=True) if qtype_el else ""
        loc_el = unit.select_one(".rp-locate-en")
        locate = " ".join(loc_el.get_text(" ", strip=True).split()) if loc_el else ""
        loc_zh_el = unit.select_one(".rp-locate-zh")
        locate_zh = " ".join(loc_zh_el.get_text(" ", strip=True).split()) if loc_zh_el else ""
        signal = ""
        for row in unit.select(".rp-ana > .rp-row"):
            tag = row.select_one(".rp-tag")
            if tag and "信号" in tag.get_text():
                for t in row.select(".rp-tag"):
                    t.decompose()
                signal = " ".join(row.get_text(" ", strip=True).split())
                break
        correct_el = unit.select_one(".lqp-correct")
        correct = " ".join(correct_el.get_text(" ", strip=True).split()) if correct_el else ""
        questions.append(
            {
                "num": num,
                "stem": stem,
                "options": opts,
                "answer": ans,
                "correct": correct,
                "qtype": qtype,
                "locate": locate,
                "locate_zh": locate_zh,
                "signal": signal,
            }
        )
    return pieces, questions


def parse_ying(html: str):
    soup = BeautifulSoup(html, "html.parser")
    articles = []
    for art in soup.select("article.cet-listening-item"):
        h = art.select_one("h3")
        au = art.select_one("audio")
        if not h or not au:
            continue
        m = re.search(r"第\s*(\d+)\s*[–-]\s*(\d+)\s*题", h.get_text(" ", strip=True))
        if not m:
            continue
        articles.append(
            {
                "heading": h.get_text(" ", strip=True),
                "from": int(m.group(1)),
                "to": int(m.group(2)),
                "audio": "https://www.yingyuzhenti.com" + au.get("src", ""),
            }
        )
    return articles


def detect_passage_end(path: Path) -> float:
    proc = subprocess.run(
        [
            "ffmpeg",
            "-hide_banner",
            "-i",
            str(path),
            "-af",
            "silencedetect=noise=-30dB:d=7",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    starts = [float(x) for x in re.findall(r"silence_start:\s*([\d.]+)", proc.stderr)]
    starts = [x for x in starts if x > 25]
    if not starts:
        raise RuntimeError(f"no long silence found in {path}")
    return starts[0]


async def tts_one(text: str, out: Path, sem: asyncio.Semaphore):
    async with sem:
        for attempt in range(6):
            try:
                comm = edge_tts.Communicate(text, voice=QUESTION_VOICE, rate=QUESTION_RATE)
                await comm.save(str(out))
                if out.exists() and out.stat().st_size > 1000:
                    return
            except Exception as exc:  # noqa: BLE001
                print(f"TTS retry {attempt + 1} for {out.name}: {exc}", file=sys.stderr)
                await asyncio.sleep(2 + attempt * 2)
        raise RuntimeError(f"TTS failed: {out.name}")


def probe_duration(path: Path) -> float:
    proc = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=nw=1:nk=1",
            str(path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return round(float(proc.stdout.strip()), 2)


def make_silence(path: Path):
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-f",
            "lavfi",
            "-i",
            "anullsrc=r=24000:cl=mono",
            "-t",
            "0.6",
            "-ar",
            "24000",
            "-ac",
            "1",
            str(path),
        ],
        check=True,
    )


def combine(passage: Path, silence: Path, question_audio: Path, end_sec: float, out: Path):
    fc = (
        f"[0:a]atrim=end={end_sec:.3f},asetpts=PTS-STARTPTS,aresample=24000[a0];"
        "[1:a]aresample=24000[a1];[2:a]aresample=24000[a2];"
        "[a0][a1][a2]concat=n=3:v=0:a=1,loudnorm=I=-17:TP=-1.5:LRA=11"
    )
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-i",
            str(passage),
            "-i",
            str(silence),
            "-i",
            str(question_audio),
            "-filter_complex",
            fc,
            "-ar",
            "24000",
            "-ac",
            "1",
            "-b:a",
            "48k",
            str(out),
        ],
        check=True,
    )


STOPWORDS = set(
    """a an the and or of to in on at for with from by is are was were be been being
    this that these those it its as but if then than so such not no do does did have has had
    will would can could should may might must more most very just also only about into over
    after before between among through during without within while when where who whom whose
    which what how why he she they them his her their our your you we i me my mine ours yours
    there here one two three first second next last""".split()
)


def key_words(correct: str, stem: str):
    words = re.findall(r"[A-Za-z][A-Za-z'\-]{2,}", f"{correct} {stem}")
    out, seen = [], set()
    for w in words:
        low = w.lower()
        if low in STOPWORDS or low in seen:
            continue
        seen.add(low)
        out.append(w)
        if len(out) >= 4:
            break
    return out


def make_explanation(q: dict, correct_option: str) -> str:
    letter = q["answer"]
    qtype = q["qtype"].strip("（）()")
    parts = [f"答案 {letter}"]
    if qtype:
        parts.append(f"（{qtype}）")
    parts.append("。")
    if q["locate"]:
        parts.append(f"原文定位：{q['locate']} ")
    if q["locate_zh"]:
        parts.append(f"译文：{q['locate_zh']} ")
    if q["signal"]:
        sig = q["signal"].strip()[:150]
        if not sig.endswith(("。", ".", "！", "!")):
            sig += "。"
        parts.append(f"出题信号：{sig}")
    if not q["signal"]:
        parts.append(f"正确项：{correct_option}")
    return "".join(parts).strip()


def make_turns(q: dict, piece: dict, kind: str):
    if kind != "conv":
        speaker = "News Anchor" if kind == "news" else "Narrator"
        gender = "female" if kind == "news" else "male"
        return [
            {
                "speaker": speaker,
                "gender": gender,
                "text": " ".join(piece["paras"]),
            }
        ]
    turns = []
    for para in piece["paras"]:
        m = re.match(r"^([MW]):\s*(.*)$", para)
        if m:
            who = m.group(1)
            turns.append(
                {
                    "speaker": "Man" if who == "M" else "Woman",
                    "gender": "male" if who == "M" else "female",
                    "text": m.group(2).strip(),
                }
            )
        elif turns:
            turns[-1]["text"] += " " + para
        else:
            turns.append({"speaker": "Speaker", "gender": "male", "text": para})
    return turns


async def build():
    tmp_root = Path(tempfile.mkdtemp(prefix="cet4-listening-"))
    silence = tmp_root / "silence.wav"
    make_silence(silence)
    AUDIO_OUT.mkdir(parents=True, exist_ok=True)

    all_questions = []
    global_number = 0
    sem = asyncio.Semaphore(3)

    for paper in PAPERS:
        print(f"fetching {paper['label']} ...")
        lazy_html = fetch(paper["lazy"]).decode("utf-8", "ignore")
        ying_html = fetch(paper["ying"]).decode("utf-8", "ignore")
        pieces, qs = parse_lazynote(lazy_html)
        arts = parse_ying(ying_html)
        if len(pieces) != 8 or len(qs) != 25 or len(arts) != 8:
            raise RuntimeError(
                f"{paper['label']}: unexpected counts pieces={len(pieces)} qs={len(qs)} arts={len(arts)}"
            )
        if [q["num"] for q in qs] != list(range(1, 26)):
            raise RuntimeError(f"{paper['label']}: question numbers are not 1..25")
        for i, art in enumerate(arts):
            if (art["from"], art["to"]) != (pieces[i]["from"], pieces[i]["to"]):
                raise RuntimeError(f"{paper['label']}: audio range mismatch at {i}")

        paper_dir = tmp_root / paper["key"]
        paper_dir.mkdir(parents=True, exist_ok=True)
        audio_files = []
        for i, art in enumerate(arts):
            p = paper_dir / f"passage-{i}.mp3"
            p.write_bytes(fetch(art["audio"]))
            end = detect_passage_end(p)
            audio_files.append((p, end))
            print(f"  {paper['label']} group {i + 1}: cut at {end:.2f}s")

        group_meta = []
        counts = {"news": 0, "conv": 0, "passage": 0}
        for piece in pieces:
            heading = piece["heading"].lower()
            if "news report" in heading:
                counts["news"] += 1
                group_meta.append(
                    {
                        "section": "Section A · News Report",
                        "label": f"短篇新闻 {counts['news']}",
                        "difficulty": "基础夯实",
                        "kind": "news",
                    }
                )
            elif "conversation" in heading:
                counts["conv"] += 1
                group_meta.append(
                    {
                        "section": "Section B · Long Conversation",
                        "label": f"长对话 {counts['conv']}",
                        "difficulty": "进阶强化",
                        "kind": "conv",
                    }
                )
            else:
                counts["passage"] += 1
                group_meta.append(
                    {
                        "section": "Section C · Listening Passage",
                        "label": f"听力篇章 {counts['passage']}",
                        "difficulty": "压轴拔高",
                        "kind": "passage",
                    }
                )

        for q in qs:
            piece_index = next(
                i for i, piece in enumerate(pieces) if piece["from"] <= q["num"] <= piece["to"]
            )
            meta = group_meta[piece_index]
            global_number += 1
            q["global_num"] = global_number
            q["id"] = f"eng-cet4-{paper['key']}-{q['num']:02d}"
            q["paper"] = paper
            q["meta"] = meta
            q["piece"] = pieces[piece_index]
            q["passage_path"] = audio_files[piece_index][0]
            q["passage_end"] = audio_files[piece_index][1]
            q["q_audio"] = paper_dir / f"q-{q['num']:02d}.mp3"
            q["audio_path"] = AUDIO_OUT / f"{q['id']}.mp3"
            q["tts_text"] = f"Question {q['num']}: {q['stem']}"
            q["turns"] = make_turns(q, q["piece"], meta["kind"])

        print(f"  generating TTS for {len(qs)} questions ...")
        await asyncio.gather(*(tts_one(q["tts_text"], q["q_audio"], sem) for q in qs))

        for q in qs:
            combine(q["passage_path"], silence, q["q_audio"], q["passage_end"], q["audio_path"])
            q["duration"] = probe_duration(q["audio_path"])
            print(f"    {q['id']}: {q['duration']}s")

        all_questions.extend(qs)

    scripts = {}
    question_rows = []
    for q in all_questions:
        scripts[q["id"]] = {
            "id": q["id"],
            "section": q["meta"]["section"],
            "title": f"{q['paper']['label']} · {q['meta']['label']}",
            "audioFile": f"audio/listening/{q['id']}.mp3",
            "durationSec": q["duration"],
            "voiceLabel": "题干 AI 朗读",
            "sourceKind": "cet4-real",
            "turns": q["turns"],
            "questionAudioText": q["tts_text"],
        }

        letter = q["answer"]
        correct_option = next((o["text"] for o in q["options"] if o["letter"] == letter), None)
        if not correct_option:
            raise RuntimeError(f"{q['id']}: answer {letter} not found in options")
        question_rows.append(
            {
                "id": q["id"],
                "chapterId": "listening_cet4",
                "number": q["global_num"],
                "type": "单选",
                "difficulty": q["meta"]["difficulty"],
                "source": f"{q['paper']['label']} CET-4 · {q['meta']['label']}",
                "prompt": q["stem"],
                "options": [f"{o['letter']}. {o['text']}" for o in q["options"]],
                "correctIndex": ord(letter) - ord("A"),
                "referenceAnswer": f"{letter}. {correct_option}",
                "explanation": make_explanation(q, correct_option),
                "keyWords": key_words(correct_option, q["stem"]),
            }
        )

    header_scripts = (
        "import type { ListeningAudioScript } from './listeningScripts'\n\n"
        "// 50 道 CET-4 真题听力（2024年12月第1套 + 2024年6月第1套）\n"
        "// 题目、选项、答案与原文来自公开真题解析；录音为公开真题原音，题干由 Edge-TTS 补读。\n"
        "export const CET4_LISTENING_SCRIPTS: Record<string, ListeningAudioScript> = "
    )
    TS_SCRIPTS.write_text(
        header_scripts + json.dumps(scripts, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    header_questions = (
        "import type { EnglishQuestion } from '../../types/learning'\n\n"
        "// 50 道 CET-4 真题听力（2024年12月第1套 + 2024年6月第1套）\n"
        "// 题目、选项、答案与原文来自公开真题解析；录音为公开真题原音，题干由 Edge-TTS 补读。\n"
        "export const CET4_LISTENING_QUESTIONS: EnglishQuestion[] = "
    )
    TS_QUESTIONS.write_text(
        header_questions + json.dumps(question_rows, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"done: {len(scripts)} scripts, {len(question_rows)} questions")


if __name__ == "__main__":
    asyncio.run(build())
