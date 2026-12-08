import asyncio
import json
import subprocess
import tempfile
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
AUDIO_OUT = ROOT / "public" / "audio" / "listening"
TS_OUT = ROOT / "src" / "data" / "english" / "listeningScripts.ts"
FFMPEG = r"C:\Users\34480\AppData\Local\Programs\Python\Python313\Scripts\ffmpeg.exe"

# 四级标准语音配置：区分男女自然神经音色，语速 -8% 精准匹配 CET-4 ~125 WPM 标准
VOICES = {
    "male_student": "en-US-AndrewNeural",
    "male_news": "en-US-GuyNeural",
    "male_prof": "en-GB-RyanNeural",
    "female_staff": "en-US-JennyNeural",
    "female_news": "en-US-AriaNeural",
    "examiner": "en-US-EmmaNeural",
}
CET4_RATE = "-8%"

# 15 道听力题完整四级标准剧本（与 questionsPart2.ts 中的 15 道听力题一一对应）
LISTENING_ITEMS = [
    {
        "id": "eng-lw-01",
        "section": "Section B · Long Conversation",
        "title": "Campus Financial Aid & Budgeting (Part 1)",
        "turns": [
            {"speaker": "Arney (Male Student)", "gender": "male", "voice": "male_student",
             "text": "Hi, I’m a freshman and I was hoping someone could help me figure out my expenses. I have student loans that pay for most of the tuition, but it’s the everyday things that really add up."},
            {"speaker": "Advisor (Female Staff)", "gender": "female", "voice": "female_staff",
             "text": "I hear that a lot from first-year students. Do you receive any monthly support from home?"},
            {"speaker": "Arney (Male Student)", "gender": "male", "voice": "male_student",
             "text": "My parents give me an allowance for books and food, but it’s just not enough, and they think I need to learn to manage on my own."},
        ],
        "question": "Question 1: Why did the freshman Arney come to the student office for help?",
    },
    {
        "id": "eng-lw-02",
        "section": "Section B · Long Conversation",
        "title": "Campus Financial Aid & Budgeting (Part 2)",
        "turns": [
            {"speaker": "Advisor (Female Staff)", "gender": "female", "voice": "female_staff",
             "text": "I can send you a budget worksheet to help you see where you can cut costs. For example, if you spend two dollars on a cup of coffee each morning, that’s almost two hundred dollars a semester."},
            {"speaker": "Arney (Male Student)", "gender": "male", "voice": "male_student",
             "text": "Wow, I never added it up like that. Unfortunately, we’re not allowed to use coffee makers in the dormitory."},
            {"speaker": "Advisor (Female Staff)", "gender": "female", "voice": "female_staff",
             "text": "No problem. I also have a tip sheet with practical ideas like buying used textbooks online and riding a bicycle instead of taking campus shuttles or taxis."},
        ],
        "question": "Question 2: What practical money-saving advice does the staff member give the student?",
    },
    {
        "id": "eng-lw-03",
        "section": "Section B · Long Conversation",
        "title": "Balancing Course Load & Part-time Work",
        "turns": [
            {"speaker": "Arney (Male Student)", "gender": "male", "voice": "male_student",
             "text": "Should I look for a part-time job right away? I checked the job bulletin board outside, though it looked pretty empty."},
            {"speaker": "Advisor (Female Staff)", "gender": "female", "voice": "female_staff",
             "text": "If you have more than four courses, you might want to work on your budget and monitor your spending rather than get a job for now."},
            {"speaker": "Arney (Male Student)", "gender": "male", "voice": "male_student",
             "text": "I officially have four courses, but one of them is biology with a three-hour weekly lab, so it’s really like a fifth course."},
            {"speaker": "Advisor (Female Staff)", "gender": "female", "voice": "female_staff",
             "text": "Then definitely focus on managing your current budget first until you settle into your lab schedule."},
        ],
        "question": "Question 3: What does the staff member imply the student should do right now?",
    },
    {
        "id": "eng-lw-04",
        "section": "Section A · News Report",
        "title": "Unplugged Slow Reading Clubs",
        "turns": [
            {"speaker": "News Anchor (Female)", "gender": "female", "voice": "female_news",
             "text": "Amid growing alarm over shrinking attention spans, slow reading clubs are popping up in cafés from London to Shanghai. Participants lock away their smartphones for ninety minutes and immerse themselves silently in printed books, before sharing brief reflections over tea."},
        ],
        "question": "Question 4: What is the news report mainly about?",
    },
    {
        "id": "eng-lw-05",
        "section": "Section A · News Report",
        "title": "High Alert Over AI Deepfake Scams",
        "turns": [
            {"speaker": "Reporter (Male)", "gender": "male", "voice": "male_news",
             "text": "Chinese netizens are on high alert after police reported a sophisticated fraud case in which scammers used artificial intelligence face-swapping and voice cloning to impersonate a businessman’s close friend during a ten-second video call, tricking him into transferring millions of yuan. Police urge citizens to verify urgent transfer requests through a second channel."},
        ],
        "question": "Question 5: How did the scammers deceive the victim in the news report?",
    },
    {
        "id": "eng-lw-06",
        "section": "Section A · News Report",
        "title": "21st-Century Maritime Silk Road Cooperation",
        "turns": [
            {"speaker": "News Anchor (Female)", "gender": "female", "voice": "female_news",
             "text": "Marking a decade of maritime cooperation, port cities along the 21st-Century Maritime Silk Road have upgraded automated container terminals to accelerate green shipping, and launched joint marine archaeology programs to showcase shared ocean heritage across Asia, Africa, and Europe."},
        ],
        "question": "Question 6: Besides upgrading automated port terminals, what else have partner cities launched?",
    },
    {
        "id": "eng-lw-07",
        "section": "Section B · Long Conversation",
        "title": "Course Registration Conflict",
        "turns": [
            {"speaker": "Woman", "gender": "female", "voice": "female_staff",
             "text": "Hey Mark, are you still taking Professor Lin’s Friday seminar on classical poetry? I was hoping we could be study partners."},
            {"speaker": "Man", "gender": "male", "voice": "male_student",
             "text": "I really wanted to, because everyone says her lectures are brilliant. Unfortunately, it clashes with my mandatory organic chemistry lab on Friday afternoons, so I had to settle for an online literature elective instead."},
            {"speaker": "Woman", "gender": "female", "voice": "female_staff",
             "text": "What a shame! I’ll share my seminar notes with you anyway."},
        ],
        "question": "Question 7: Why did the man drop the Friday classical poetry seminar?",
    },
    {
        "id": "eng-lw-08",
        "section": "Section B · Long Conversation",
        "title": "Final Exam Library Study Space",
        "turns": [
            {"speaker": "Student (Male)", "gender": "male", "voice": "male_student",
             "text": "Excuse me, do you have any quiet individual study booths available this afternoon? I need to prepare for my calculus final."},
            {"speaker": "Librarian (Female)", "gender": "female", "voice": "female_staff",
             "text": "I’m afraid our quiet study booths are booked solid all week because of finals. However, our new audio-visual room on the fourth floor still has plenty of open desks if you bring noise-canceling headphones."},
            {"speaker": "Student (Male)", "gender": "male", "voice": "male_student",
             "text": "I have my headphones right in my backpack. Thanks a lot!"},
        ],
        "question": "Question 8: What does the librarian suggest the student do?",
    },
    {
        "id": "eng-lw-09",
        "section": "Section C · Listening Passage",
        "title": "CET-4 Listening Time Strategy",
        "turns": [
            {"speaker": "Instructor (Female)", "gender": "female", "voice": "female_news",
             "text": "Remember that in CET-4 and university final exams, the listening recordings are played only once. Experienced test-takers never sit idle during the spoken directions before each section. Instead, they quickly scan ahead and underline distinct nouns, verbs, and attitude words in the four choices rather than trying to read every single word."},
        ],
        "question": "Question 9: What listening strategy do experienced test-takers use during the directions?",
    },
    {
        "id": "eng-lw-13",
        "section": "Section C · Listening Passage",
        "title": "Should We Fear Artificial Intelligence?",
        "turns": [
            {"speaker": "Speaker (Male)", "gender": "male", "voice": "male_prof",
             "text": "Fear of automation is nothing new in human history. Yet panicking about science-fiction robots taking over the planet distracts us from urgent real-world issues right now—such as biased hiring algorithms, data privacy leaks, and unequal access to artificial intelligence education."},
        ],
        "question": "Question 13: What does the speaker believe we should focus on regarding AI?",
    },
    {
        "id": "eng-lw-14",
        "section": "Section A · News Report",
        "title": "Young Buyers & First-Time Home Ownership",
        "turns": [
            {"speaker": "Reporter (Male)", "gender": "male", "voice": "male_news",
             "text": "A recent housing survey highlights shifting attitudes among young professionals facing higher borrowing costs. We spoke to one twenty-six-year-old engineer in the city center."},
            {"speaker": "Interviewee (Female)", "gender": "female", "voice": "female_staff",
             "text": "Owning a home is still part of the dream for our generation, sure, but with mortgage rates climbing and starter homes scarce, we’d rather keep saving patiently than stretch our budget to the breaking point."},
        ],
        "question": "Question 14: What is the interviewee’s attitude toward buying a first home right now?",
    },
    {
        "id": "eng-lw-25",
        "section": "Section C · Academic Lecture",
        "title": "Active Recall vs. Passive Highlighting",
        "turns": [
            {"speaker": "Professor (Male)", "gender": "male", "voice": "male_prof",
             "text": "Notice that when college students highlight eighty percent of a textbook page in bright neon yellow, they feel remarkably productive. Yet two weeks later, they perform no better on exams than peers who never used a highlighter at all. Real comprehension happens when you close the book and actively summarize the core argument in your own words."},
        ],
        "question": "Question 25: What is the professor’s main advice on effective textbook reading?",
    },
    {
        "id": "eng-lw-26",
        "section": "Section B · Long Conversation",
        "title": "Big Tech vs. Climate Startup Offer",
        "turns": [
            {"speaker": "Man", "gender": "male", "voice": "male_student",
             "text": "I’m torn between two job offers. A huge tech giant wants me, though I’d mostly be maintaining one tiny legacy database. Meanwhile, a twelve-person climate startup wants me to help build their sensor platform from scratch—at twenty percent lower pay."},
            {"speaker": "Woman", "gender": "female", "voice": "female_staff",
             "text": "Look, you’re twenty-two with zero mortgage and no family bills yet. Ask yourself where you’ll learn more and grow faster over the next two years."},
            {"speaker": "Man", "gender": "male", "voice": "male_student",
             "text": "When you put it that way, the startup experience sounds priceless."},
        ],
        "question": "Question 26: What does the woman subtly encourage the man to consider?",
    },
    {
        "id": "eng-lw-27",
        "section": "Section A · News Report",
        "title": "Slow Art Saturdays in European Museums",
        "turns": [
            {"speaker": "Reporter (Female)", "gender": "female", "voice": "female_news",
             "text": "Several major European museums have launched Slow Art Saturdays, inviting visitors to spend ten uninterrupted minutes looking closely at a single painting rather than snapping quick smartphone photos of fifty masterpieces. Surprisingly, post-visit surveys revealed significantly higher emotional satisfaction and deeper memory retention."},
        ],
        "question": "Question 27: What surprised organizers about the Slow Art museum Saturdays?",
    },
    {
        "id": "eng-lw-28",
        "section": "Section C · Listening Passage",
        "title": "Digital Payments & Civic Inclusion",
        "turns": [
            {"speaker": "Speaker (Male)", "gender": "male", "voice": "male_news",
             "text": "While cashless QR code payments have largely eliminated the daily hassle of carrying loose change, urban planners warn that elderly citizens without smartphones must not be left behind. Maintaining parallel cash counters alongside digital kiosks is not backward—it is basic civic inclusion."},
        ],
        "question": "Question 28: What does the speaker advocate regarding urban payment systems?",
    },
]


async def synth_segment(text: str, voice: str, out_mp3: Path, rate: str = CET4_RATE):
    comm = edge_tts.Communicate(text, voice=voice, rate=rate)
    await comm.save(str(out_mp3))


def make_silence(duration: float, out_wav: Path):
    subprocess.run(
        [
            FFMPEG, "-y", "-f", "lavfi",
            "-i", "anullsrc=r=24000:cl=mono",
            "-t", f"{duration:.2f}",
            "-ar", "24000", "-ac", "1",
            str(out_wav),
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )


def get_duration(mp3_path: Path) -> float:
    res = subprocess.run(
        [FFMPEG, "-i", str(mp3_path)],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        encoding="utf-8",
        errors="ignore",
    )
    for line in res.stderr.splitlines():
        if "Duration:" in line:
            part = line.split("Duration:")[1].split(",")[0].strip()
            h, m, s = part.split(":")
            return round(int(h) * 3600 + int(m) * 60 + float(s), 1)
    return 15.0


async def build_item(item: dict, tmp_dir: Path):
    item_id = item["id"]
    seg_wavs = []
    sil_turn = tmp_dir / "sil_turn.wav"
    sil_pre_q = tmp_dir / "sil_pre_q.wav"
    sil_end = tmp_dir / "sil_end.wav"
    if not sil_turn.exists():
        make_silence(0.45, sil_turn)
        make_silence(1.15, sil_pre_q)
        make_silence(1.20, sil_end)

    for idx, turn in enumerate(item["turns"]):
        raw_mp3 = tmp_dir / f"{item_id}_t{idx}.mp3"
        wav_file = tmp_dir / f"{item_id}_t{idx}.wav"
        await synth_segment(turn["text"], VOICES[turn["voice"]], raw_mp3, CET4_RATE)
        subprocess.run(
            [FFMPEG, "-y", "-i", str(raw_mp3), "-ar", "24000", "-ac", "1", str(wav_file)],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
        )
        seg_wavs.append(wav_file)
        if idx < len(item["turns"]) - 1:
            seg_wavs.append(sil_turn)

    # 插入 1.15s 停顿后由标准考官朗读问题
    seg_wavs.append(sil_pre_q)
    q_mp3 = tmp_dir / f"{item_id}_q.mp3"
    q_wav = tmp_dir / f"{item_id}_q.wav"
    await synth_segment(item["question"], VOICES["examiner"], q_mp3, CET4_RATE)
    subprocess.run(
        [FFMPEG, "-y", "-i", str(q_mp3), "-ar", "24000", "-ac", "1", str(q_wav)],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
    )
    seg_wavs.append(q_wav)
    seg_wavs.append(sil_end)

    # 拼接并导出高清晰轻量化 MP3（48kbps mono 24kHz，完美语音清晰度且体积极小）
    concat_txt = tmp_dir / f"{item_id}_list.txt"
    concat_txt.write_text(
        "\n".join(f"file '{str(w).replace(chr(92), '/')}'" for w in seg_wavs),
        encoding="utf-8",
    )
    out_mp3 = AUDIO_OUT / f"{item_id}.mp3"
    subprocess.run(
        [
            FFMPEG, "-y", "-f", "concat", "-safe", "0", "-i", str(concat_txt),
            "-c:a", "libmp3lame", "-b:a", "48k", "-ar", "24000", "-ac", "1",
            str(out_mp3),
        ],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True,
    )
    dur = get_duration(out_mp3)
    print(f"  [OK] {item_id}.mp3 ({dur:.1f}s, {out_mp3.stat().st_size // 1024} KB)", flush=True)
    return dur


async def main():
    AUDIO_OUT.mkdir(parents=True, exist_ok=True)
    metadata = {}
    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)
        for item in LISTENING_ITEMS:
            dur = await build_item(item, tmp)
            genders = sorted({t["gender"] for t in item["turns"]})
            metadata[item["id"]] = {
                "id": item["id"],
                "section": item["section"],
                "title": item["title"],
                "audioFile": f"audio/listening/{item['id']}.mp3",
                "durationSec": dur,
                "voiceLabel": "男女双人对话" if len(genders) == 2 else ("女声播报" if genders == ["female"] else "男声播报"),
                "turns": [
                    {"speaker": t["speaker"], "gender": t["gender"], "text": t["text"]}
                    for t in item["turns"]
                ],
                "questionAudioText": item["question"],
            }

    ts_code = (
        "export interface ListeningTurn {\n"
        "  speaker: string\n"
        "  gender: 'male' | 'female'\n"
        "  text: string\n"
        "}\n\n"
        "export interface ListeningAudioScript {\n"
        "  id: string\n"
        "  section: string\n"
        "  title: string\n"
        "  audioFile: string\n"
        "  durationSec: number\n"
        "  voiceLabel: string\n"
        "  turns: ListeningTurn[]\n"
        "  questionAudioText: string\n"
        "}\n\n"
        f"export const LISTENING_SCRIPTS: Record<string, ListeningAudioScript> = {json.dumps(metadata, ensure_ascii=False, indent=2)}\n"
    )
    TS_OUT.write_text(ts_code, encoding="utf-8")
    print(f"All {len(metadata)} CET-4 AI listening MP3s & TS metadata generated!", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
