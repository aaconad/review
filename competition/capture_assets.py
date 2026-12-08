import http.server
import os
import socketserver
import threading
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
DIST_DIR = ROOT / "dist"
OUT_DIR = Path(__file__).resolve().parent / "assets"
OUT_DIR.mkdir(parents=True, exist_ok=True)


class ReviewHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIST_DIR), **kwargs)

    def translate_path(self, path):
        if path.startswith("/review/"):
            path = path[len("/review"):]
        elif path == "/review":
            path = "/"
        return super().translate_path(path)

    def log_message(self, format, *args):
        pass


def start_temp_server():
    server = socketserver.TCPServer(("127.0.0.1", 0), ReviewHandler)
    port = server.server_address[1]
    t = threading.Thread(target=server.serve_forever, daemon=True)
    t.start()
    return server, port


def main():
    server, port = start_temp_server()
    base_url = f"http://127.0.0.1:{port}/review/"
    console_errors = []
    page_errors = []

    try:
        with sync_playwright() as p:
            try:
                browser = p.chromium.launch(channel="msedge")
            except Exception:
                browser = p.chromium.launch(channel="chrome")
            ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2)
            page = ctx.new_page()
            page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
            page.on("pageerror", lambda err: page_errors.append(str(err)))

            # 1. 首页总控台
            page.goto(base_url + "#/", wait_until="networkidle")
            page.wait_for_timeout(600)
            katex_err = page.locator(".katex-error").count()
            print(f"[HOME] katex_error={katex_err}")
            page.screenshot(path=str(OUT_DIR / "01_home_desktop.png"))

            # 2. 高数 第1章 ε-δ 实验室（微滚展示完整交互图）
            page.goto(base_url + "#/calculus/1/visual", wait_until="networkidle")
            page.wait_for_timeout(500)
            page.evaluate("window.scrollTo(0, 290)")
            page.wait_for_timeout(200)
            print(f"[CALC ch1] katex_error={page.locator('.katex-error').count()}")
            page.screenshot(path=str(OUT_DIR / "02_calculus_lab.png"))

            # 2b. 高数 第3章 泰勒展开实验室
            page.goto(base_url + "#/calculus/3/visual", wait_until="networkidle")
            page.wait_for_timeout(500)
            page.evaluate("window.scrollTo(0, 280)")
            page.wait_for_timeout(200)
            print(f"[CALC ch3] katex_error={page.locator('.katex-error').count()}")
            page.screenshot(path=str(OUT_DIR / "02b_calculus_taylor.png"))

            # 3. 线代 第2章 矩阵线性变换实验室
            page.goto(base_url + "#/linalg/2/visual", wait_until="networkidle")
            page.wait_for_timeout(500)
            page.evaluate("window.scrollTo(0, 290)")
            page.wait_for_timeout(200)
            print(f"[LINALG ch2] katex_error={page.locator('.katex-error').count()}")
            page.screenshot(path=str(OUT_DIR / "03_linalg_lab.png"))

            # 4. Python 第6章 排序算法可视化（点击单步几下展示比较高亮状态）
            page.goto(base_url + "#/python/6/visual", wait_until="networkidle")
            page.wait_for_timeout(500)
            step_btn = page.locator("button", has_text="单步").first
            if step_btn.count() > 0:
                for _ in range(4):
                    step_btn.click()
                    page.wait_for_timeout(120)
            page.evaluate("window.scrollTo(0, 240)")
            page.wait_for_timeout(200)
            print(f"[PYTHON ch6] katex_error={page.locator('.katex-error').count()}")
            page.screenshot(path=str(OUT_DIR / "04_python_lab.png"))

            # 4b. Python 第4章 二叉树遍历
            page.goto(base_url + "#/python/4/visual", wait_until="networkidle")
            page.wait_for_timeout(500)
            page.evaluate("window.scrollTo(0, 240)")
            page.wait_for_timeout(200)
            page.screenshot(path=str(OUT_DIR / "04b_python_tree.png"))

            # 5. 大学英语 -> 重难句解析
            page.goto(base_url + "#/english", wait_until="networkidle")
            page.wait_for_timeout(700)
            # 5b. 先截 AI 四级听力考场模式 + 四六级高亮（点击右箭头露出 Module 06 并点击）
            right_arrow = page.locator("button[aria-label='向右滑动']").first
            if right_arrow.count() > 0:
                right_arrow.click()
                page.wait_for_timeout(350)
            m6_btn = page.locator("button", has_text="Module 06").first
            if m6_btn.count() > 0:
                m6_btn.click()
                page.wait_for_timeout(500)
            page.evaluate("window.scrollTo(0, 340)")
            page.wait_for_timeout(200)
            page.screenshot(path=str(OUT_DIR / "05b_english_listening.png"))

            # 再切重难句解析
            page.evaluate("window.scrollTo(0, 0)")
            btn = page.locator("button", has_text="重难句解析").first
            if btn.count() > 0:
                btn.click()
                page.wait_for_timeout(400)
            page.screenshot(path=str(OUT_DIR / "05_english_sentences.png"))

            # 6. 习概 -> 开启关键词挖空背诵
            page.goto(base_url + "#/xigai", wait_until="networkidle")
            page.wait_for_timeout(500)
            cloze_btn = page.locator("button", has_text="开启关键词挖空背诵").first
            if cloze_btn.count() > 0:
                cloze_btn.click()
                page.wait_for_timeout(300)
            page.screenshot(path=str(OUT_DIR / "06_xigai_cloze.png"))

            # 7. 军理
            page.goto(base_url + "#/military", wait_until="networkidle")
            page.wait_for_timeout(500)
            page.screenshot(path=str(OUT_DIR / "07_military_topics.png"))

            ctx.close()

            # 8. 手机端 390x844
            m_ctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=3)
            m_page = m_ctx.new_page()
            m_page.goto(base_url + "#/", wait_until="networkidle")
            m_page.wait_for_timeout(600)
            m_page.screenshot(path=str(OUT_DIR / "08_mobile_home.png"))
            m_ctx.close()

            browser.close()
    finally:
        server.shutdown()
        server.server_close()

    print(f"Done! console_errors={len(console_errors)}, page_errors={len(page_errors)}")
    for e in console_errors + page_errors:
        print("ERR:", e)


if __name__ == "__main__":
    main()
