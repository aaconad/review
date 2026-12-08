import math
import struct
import subprocess
import time
import wave
from pathlib import Path
from playwright.sync_api import sync_playwright

DEMO_DIR = Path(__file__).resolve().parent
COMP_DIR = DEMO_DIR.parent
SCENE_HTML = DEMO_DIR / "scene.html"
BGM_WAV = DEMO_DIR / "bgm_ambient.wav"
OUT_MP4 = COMP_DIR / "珞珈智绘_LuojiaViz_演示视频.mp4"
FFMPEG = r"C:\Users\34480\AppData\Local\Programs\Python\Python313\Scripts\ffmpeg.exe"

FPS = 30
TOTAL_FRAMES = 1260  # 42 秒
DURATION_SEC = TOTAL_FRAMES / FPS


def generate_ambient_bgm(path: Path, duration: float, sample_rate: int = 44100):
    """合成一段 42 秒温暖明亮的现代科技感 Ambient Synth BGM（完全原创无版权风险）"""
    # 和弦进行：Fmaj7 -> G6 -> Em7 -> Am7（每 3.5 秒换和弦，温暖高级科技感）
    chords = [
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [196.00, 246.94, 293.66, 329.63],  # G6
        [164.81, 196.00, 246.94, 293.66],  # Em7
        [220.00, 261.63, 329.63, 392.00],  # Am7
    ]
    arp_notes = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 493.88]
    chord_len = 3.5
    n_samples = int(duration * sample_rate)

    with wave.open(str(path), "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)

        chunk_size = 4410
        buf = bytearray()
        for start in range(0, n_samples, chunk_size):
            end = min(start + chunk_size, n_samples)
            for i in range(start, end):
                t = i / sample_rate
                # 整体淡入淡出包络
                env = 1.0
                if t < 1.8:
                    env = t / 1.8
                elif t > duration - 2.5:
                    env = max(0.0, (duration - t) / 2.5)

                c_idx = int(t / chord_len) % len(chords)
                c_pos = (t % chord_len) / chord_len
                c_env = math.sin(min(1.0, c_pos / 0.12) * math.pi * 0.5) * (1.0 - 0.15 * c_pos)

                pad = 0.0
                for freq in chords[c_idx]:
                    pad += math.sin(2.0 * math.pi * freq * t) * 0.16
                    pad += math.sin(2.0 * math.pi * (freq * 0.5) * t) * 0.09

                # 轻柔脉冲琶音（每 0.4375 秒一拍，清脆科技感）
                beat_len = 0.4375
                b_idx = int(t / beat_len) % len(arp_notes)
                b_pos = t % beat_len
                arp_env = math.exp(-b_pos * 7.5)
                arp = math.sin(2.0 * math.pi * arp_notes[b_idx] * t) * 0.11 * arp_env

                # 轻柔低频脉动
                bass_env = 0.75 + 0.25 * math.sin(2.0 * math.pi * t / beat_len)
                sig_l = (pad * c_env * bass_env + arp * 0.9) * env * 0.62
                sig_r = (pad * c_env * bass_env + arp * 1.1) * env * 0.62

                sl = max(-32767, min(32767, int(sig_l * 32767)))
                sr = max(-32767, min(32767, int(sig_r * 32767)))
                buf += struct.pack("<hh", sl, sr)
            wf.writeframes(buf)
            buf.clear()


def render_video():
    t0 = time.time()
    print("[1/3] 合成原创科技感氛围 BGM...")
    generate_ambient_bgm(BGM_WAV, DURATION_SEC)

    print(f"[2/3] 启动 Vibe Motion 帧精确渲染管线 ({TOTAL_FRAMES} 帧 @ {FPS}fps, 1920x1080)...")
    ffmpeg_cmd = [
        FFMPEG, "-y",
        "-f", "image2pipe",
        "-vcodec", "mjpeg",
        "-r", str(FPS),
        "-i", "-",
        "-i", str(BGM_WAV),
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
    ffmpeg_log = DEMO_DIR / "ffmpeg.log"
    log_fp = open(ffmpeg_log, "wb")
    proc = subprocess.Popen(ffmpeg_cmd, stdin=subprocess.PIPE, stderr=log_fp)

    with sync_playwright() as p:
        try:
            browser = p.chromium.launch(channel="msedge")
        except Exception:
            browser = p.chromium.launch(channel="chrome")
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page.goto(SCENE_HTML.as_uri(), wait_until="load")
        page.wait_for_timeout(400)

        for f in range(TOTAL_FRAMES):
            page.evaluate(f"window.seekToFrame({f})")
            jpg_bytes = page.screenshot(type="jpeg", quality=92)
            proc.stdin.write(jpg_bytes)
            if (f + 1) % 150 == 0 or f == TOTAL_FRAMES - 1:
                elapsed = time.time() - t0
                print(f"  -> 已渲染 {f + 1}/{TOTAL_FRAMES} 帧 ({(f+1)/TOTAL_FRAMES*100:.1f}%), 用时 {elapsed:.1f}s", flush=True)

        browser.close()

    proc.stdin.close()
    ret = proc.wait()
    log_fp.close()
    if ret != 0:
        print("FFMPEG ERROR:\n", ffmpeg_log.read_text(encoding="utf-8", errors="ignore")[-1200:], flush=True)
        raise RuntimeError(f"FFmpeg exited with code {ret}")

    size_mb = OUT_MP4.stat().st_size / (1024 * 1024)
    print(f"[3/3] 渲染完成！输出文件：{OUT_MP4} ({size_mb:.2f} MB), 总耗时 {time.time() - t0:.1f}s")


if __name__ == "__main__":
    render_video()
