import http.server
import math
import socketserver
import struct
import subprocess
import threading
import time
import wave
from pathlib import Path
from playwright.sync_api import sync_playwright

DEMO_DIR = Path(__file__).resolve().parent
COMP_DIR = DEMO_DIR.parent
BGM_WAV = DEMO_DIR / "bgm_fx_v2.wav"
OUT_MP4 = COMP_DIR / "珞珈智绘_LuojiaViz_演示视频.mp4"
FFMPEG = r"C:\Users\34480\AppData\Local\Programs\Python\Python313\Scripts\ffmpeg.exe"

FPS = 30
TOTAL_FRAMES = 1365  # 45.5 秒
DURATION_SEC = TOTAL_FRAMES / FPS
TRANSITION_TIMES = [f / FPS for f in [145, 348, 581, 757, 1036, 1206]]
LISTENING_CLIP_MP3 = COMP_DIR.parent / "public" / "audio" / "listening" / "eng-lw-01.mp3"
VOICE_START_SEC = 27.1   # 精准踩点 Act 5 点击「▶ 播放 AI 四级听力」瞬间
VOICE_DUR_SEC = 5.6      # 清晰试听 5.6 秒自然流畅的美式 AI 四级英语原声


class DemoServerHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DEMO_DIR), **kwargs)

    def log_message(self, format, *args):
        pass


def start_demo_server():
    server = socketserver.TCPServer(("127.0.0.1", 0), DemoServerHandler)
    port = server.server_address[1]
    t = threading.Thread(target=server.serve_forever, daemon=True)
    t.start()
    return server, port


def generate_upbeat_fx_bgm(path: Path, duration: float, sample_rate: int = 44100):
    """合成 120 BPM 动感现代电子科技 BGM + 每幕转场上升 Whoosh 扫频音效"""
    chords = [
        [220.00, 261.63, 329.63, 392.00],  # Am7
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [261.63, 329.63, 392.00, 493.88],  # Cmaj7
        [196.00, 246.94, 293.66, 392.00],  # G6
    ]
    arp = [523.25, 659.25, 783.99, 1046.50, 783.99, 659.25, 587.33, 659.25]
    beat = 0.5  # 120 BPM -> 0.5s 一拍
    n_samples = int(duration * sample_rate)

    with wave.open(str(path), "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)

        chunk = 4410
        buf = bytearray()
        for s0 in range(0, n_samples, chunk):
            s1 = min(s0 + chunk, n_samples)
            for i in range(s0, s1):
                t = i / sample_rate
                env = 1.0
                if t < 1.0:
                    env = t / 1.0
                elif t > duration - 2.0:
                    env = max(0.0, (duration - t) / 2.0)

                # 4 拍换一次和弦
                c_idx = int(t / (beat * 4)) % len(chords)
                pad = 0.0
                for freq in chords[c_idx]:
                    pad += math.sin(2.0 * math.pi * freq * t) * 0.11
                    pad += math.sin(2.0 * math.pi * (freq * 0.5) * t) * 0.08

                # 软电子 Kick 鼓点（每拍一下，频率从 120Hz 快速下潜到 46Hz）
                bp = t % beat
                kick_env = math.exp(-bp * 16.0)
                kick_freq = 46.0 + 75.0 * math.exp(-bp * 28.0)
                kick = math.sin(2.0 * math.pi * kick_freq * bp) * 0.24 * kick_env

                # 十六分音符清脆合成器琶音（每 0.25s 一个音）
                step_len = beat / 2.0
                a_idx = int(t / step_len) % len(arp)
                ap = t % step_len
                arp_env = math.exp(-ap * 11.0)
                arp_sig = math.sin(2.0 * math.pi * arp[a_idx] * t) * 0.13 * arp_env

                # 转场炫彩 Whoosh 扫频音（在每次切幕点前后 0.35s 响起）
                whoosh = 0.0
                for tt in TRANSITION_TIMES:
                    dt = t - tt
                    if -0.22 <= dt <= 0.32:
                        wp = (dt + 0.22) / 0.54
                        w_env = math.sin(wp * math.pi)
                        w_freq = 280.0 + wp * 920.0
                        whoosh += math.sin(2.0 * math.pi * w_freq * dt) * 0.16 * w_env

                # Sidechain 轻微抽吸感 + 播放真实 AI 四级听力原声时 BGM 自动柔和闪避压低
                duck = 0.72 + 0.28 * min(1.0, bp / 0.18)
                voice_duck = 0.24 if (VOICE_START_SEC - 0.3 <= t <= VOICE_START_SEC + VOICE_DUR_SEC + 0.3) else 1.0
                sig_l = ((pad * duck) + kick + arp_sig * 0.85 + whoosh) * env * 0.72 * voice_duck
                sig_r = ((pad * duck) + kick + arp_sig * 1.15 + whoosh * 0.92) * env * 0.72 * voice_duck

                sl = max(-32767, min(32767, int(sig_l * 32767)))
                sr = max(-32767, min(32767, int(sig_r * 32767)))
                buf += struct.pack("<hh", sl, sr)
            wf.writeframes(buf)
            buf.clear()


def main():
    t0 = time.time()
    print("[1/3] 合成 120 BPM 动感科技配乐与转场 Whoosh 音效...", flush=True)
    generate_upbeat_fx_bgm(BGM_WAV, DURATION_SEC)

    server, port = start_demo_server()
    url = f"http://127.0.0.1:{port}/scene_v2.html"
    ffmpeg_log = DEMO_DIR / "ffmpeg_v2.log"

    print(f"[2/3] 启动 Vibe Motion 2.0 真实交互 + AI 听力原声 + 多彩特效渲染 ({TOTAL_FRAMES} 帧 @ {FPS}fps)...", flush=True)
    delay_ms = int(VOICE_START_SEC * 1000)
    filter_complex = (
        f"[2:a]atrim=0:{VOICE_DUR_SEC:.1f},afade=t=in:st=0:d=0.25,afade=t=out:st={VOICE_DUR_SEC-0.4:.1f}:d=0.4,"
        f"volume=1.35,adelay={delay_ms}|{delay_ms}[voice];"
        f"[1:a][voice]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[aout]"
    )
    ffmpeg_cmd = [
        FFMPEG, "-y",
        "-f", "image2pipe",
        "-vcodec", "mjpeg",
        "-r", str(FPS),
        "-i", "-",
        "-i", str(BGM_WAV),
        "-i", str(LISTENING_CLIP_MP3),
        "-filter_complex", filter_complex,
        "-map", "0:v",
        "-map", "[aout]",
        "-c:v", "libx264",
        "-preset", "medium",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "192k",
        "-shortest",
        "-movflags", "+faststart",
        str(OUT_MP4),
    ]

    log_fp = open(ffmpeg_log, "wb")
    proc = subprocess.Popen(ffmpeg_cmd, stdin=subprocess.PIPE, stderr=log_fp)

    try:
        with sync_playwright() as p:
            try:
                browser = p.chromium.launch(channel="msedge")
            except Exception:
                browser = p.chromium.launch(channel="chrome")
            page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
            page.goto(url, wait_until="load")
            page.wait_for_timeout(300)

            for f in range(TOTAL_FRAMES):
                page.evaluate(f"window.seekToFrame({f})")
                jpg_bytes = page.screenshot(type="jpeg", quality=92)
                proc.stdin.write(jpg_bytes)
                if (f + 1) % 150 == 0 or f == TOTAL_FRAMES - 1:
                    elapsed = time.time() - t0
                    print(f"  -> 已渲染 {f + 1}/{TOTAL_FRAMES} 帧 ({(f+1)/TOTAL_FRAMES*100:.1f}%), 用时 {elapsed:.1f}s", flush=True)

            browser.close()
    finally:
        server.shutdown()
        server.server_close()

    proc.stdin.close()
    ret = proc.wait()
    log_fp.close()
    if ret != 0:
        print("FFMPEG ERROR:\n", ffmpeg_log.read_text(encoding="utf-8", errors="ignore")[-1200:], flush=True)
        raise RuntimeError(f"FFmpeg exited with code {ret}")

    size_mb = OUT_MP4.stat().st_size / (1024 * 1024)
    print(f"[3/3] 特效成片渲染完成！输出：{OUT_MP4} ({size_mb:.2f} MB), 总耗时 {time.time() - t0:.1f}s", flush=True)


if __name__ == "__main__":
    main()
