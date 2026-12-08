import json
import re
import subprocess
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_JSON = ROOT / "public" / "data" / "daily_cet_dict.json"
OUT_JSON.parent.mkdir(parents=True, exist_ok=True)

SOURCES = [
    ("1-初中-顺序.json", 1),   # 日常基础词（不打扰高亮，查词秒出）
    ("2-高中-顺序.json", 2),   # 日常进阶词
    ("3-CET4-顺序.json", 4),   # 四级核心（CET-4 高亮）
    ("4-CET6-顺序.json", 6),   # 六级高阶（CET-6 高亮）
]
BASE_URL = "https://raw.githubusercontent.com/KyleBing/english-vocabulary/master/json/"


LOCAL_CLONE_JSON = Path(r"C:\Users\34480\AppData\Local\Temp\eng-vocab-tmp\json")


def fetch_json(filename: str):
    local_p = LOCAL_CLONE_JSON / filename
    if local_p.exists():
        return json.loads(local_p.read_text(encoding="utf-8-sig"))
    url = urllib.parse.quote(BASE_URL + filename, safe=":/-@")
    res = subprocess.run(
        ["curl.exe", "-sSL", "--http1.1", "--retry", "3", "--retry-delay", "1", "--max-time", "45", url],
        capture_output=True,
        check=True,
    )
    return json.loads(res.stdout.decode("utf-8-sig"))


def format_trans(item: dict) -> tuple[str, str]:
    trs = item.get("translations") or []
    pos_list = []
    meanings = []
    for t in trs[:3]:
        tp = (t.get("type") or "").strip()
        tx = (t.get("translation") or "").strip()
        if not tx:
            continue
        if tp and tp not in pos_list:
            pos_list.append(tp if tp.endswith(".") else tp + ".")
        prefix = f"{tp}. " if tp and not tp.endswith(".") else (f"{tp} " if tp else "")
        meanings.append(f"{prefix}{tx}")
    meaning_str = "；".join(meanings)
    if len(meaning_str) > 70:
        meaning_str = meaning_str[:69] + "…"
    pos_str = "/".join(pos_list[:2]) or "n./v."
    return pos_str, meaning_str


def format_phrase(item: dict) -> str:
    phrases = item.get("phrases") or []
    if not phrases:
        return ""
    p0 = phrases[0]
    ph = (p0.get("phrase") or "").strip()
    tr = (p0.get("translation") or "").strip()
    if ph and tr:
        s = f"{ph} ({tr})"
        return s[:48] + "…" if len(s) > 49 else s
    return ""


def main():
    word_map = {}  # lower -> [word, pos, meaning, tier, phrase]
    junior_set = set()

    for fname, tier in SOURCES:
        print(f"Fetching {fname} (tier={tier})...", flush=True)
        data = fetch_json(fname)
        for item in data:
            w = (item.get("word") or "").strip()
            if not w or not re.fullmatch(r"[A-Za-z][A-Za-z\-']{0,26}", w):
                continue
            wl = w.lower()
            pos_str, meaning_str = format_trans(item)
            if not meaning_str:
                continue
            phrase_str = format_phrase(item)

            if tier == 1:
                junior_set.add(wl)
                if wl not in word_map:
                    word_map[wl] = [w, pos_str, meaning_str, 1, phrase_str]
            elif tier == 2:
                if wl not in word_map:
                    word_map[wl] = [w, pos_str, meaning_str, 2, phrase_str]
                elif not word_map[wl][4] and phrase_str:
                    word_map[wl][4] = phrase_str
            elif tier == 4:
                # 若已在初中基础词中（如 apple, book, good），保留 tier=1 避免满屏误高亮；
                # 高中及新增四级词一律晋升为 tier=4（CET-4 高亮！）
                if wl in junior_set:
                    if not word_map[wl][4] and phrase_str:
                        word_map[wl][4] = phrase_str
                else:
                    word_map[wl] = [w, pos_str, meaning_str, 4, phrase_str]
            elif tier == 6:
                # 不在初中和四级里的六级词标记为 tier=6（CET-6 高亮！）
                if wl not in word_map:
                    word_map[wl] = [w, pos_str, meaning_str, 6, phrase_str]
                elif word_map[wl][3] == 2:
                    word_map[wl][3] = 6
                    if phrase_str and not word_map[wl][4]:
                        word_map[wl][4] = phrase_str

    entries = sorted(word_map.values(), key=lambda x: x[0].lower())
    OUT_JSON.write_text(json.dumps(entries, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    counts = {1: 0, 2: 0, 4: 0, 6: 0}
    for e in entries:
        counts[e[3]] += 1
    size_kb = OUT_JSON.stat().st_size / 1024
    print(
        f"Built extended dictionary: Total={len(entries)} "
        f"(Daily-Basic={counts[1]}, Daily-Adv={counts[2]}, CET-4={counts[4]}, CET-6={counts[6]}), "
        f"size={size_kb:.1f} KB",
        flush=True,
    )


if __name__ == "__main__":
    main()
