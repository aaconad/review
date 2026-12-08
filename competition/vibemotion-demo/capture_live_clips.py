import http.server
import math
import shutil
import socketserver
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

DEMO_DIR = Path(__file__).resolve().parent
ROOT = DEMO_DIR.parent.parent
DIST_DIR = ROOT / "dist"
CLIPS_DIR = DEMO_DIR / "live_clips"

# 注入到真实页面的炫彩虚拟鼠标 + 点击五彩涟漪 + 拖动火花粒子特效
CURSOR_OVERLAY_JS = r"""
(() => {
  if (window.__vmCursorInstalled) return;
  window.__vmCursorInstalled = true;

  const style = document.createElement('style');
  style.textContent = `
    #vm-cursor-layer {
      position: fixed; inset: 0; pointer-events: none; z-index: 2147483647; overflow: hidden;
    }
    #vm-cursor {
      position: fixed; left: 0; top: 0; width: 34px; height: 34px;
      transform: translate(-4px, -4px);
      filter: drop-shadow(0 4px 10px rgba(37, 99, 235, 0.75)) drop-shadow(0 0 8px rgba(245, 158, 11, 0.8));
      will-change: left, top, transform;
    }
    #vm-cursor.down {
      transform: translate(-4px, -4px) scale(0.84);
    }
    .vm-ripple {
      position: fixed; border-radius: 50%; pointer-events: none;
      transform: translate(-50%, -50%);
      border: 3.5px solid #F59E0B;
      box-shadow: 0 0 18px rgba(245, 158, 11, 0.9), inset 0 0 12px rgba(56, 189, 248, 0.7);
    }
    .vm-spark {
      position: fixed; border-radius: 50%; pointer-events: none;
      transform: translate(-50%, -50%);
    }
    .vm-trail {
      position: fixed; border-radius: 50%; pointer-events: none;
      transform: translate(-50%, -50%);
      background: radial-gradient(circle, rgba(251,191,36,0.9) 0%, rgba(56,189,248,0.45) 55%, rgba(56,189,248,0) 100%);
    }
  `;
  document.head.appendChild(style);

  const layer = document.createElement('div');
  layer.id = 'vm-cursor-layer';
  layer.innerHTML = `
    <div id="vm-cursor">
      <svg viewBox="0 0 36 36" width="34" height="34">
        <defs>
          <linearGradient id="vmCurGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="55%" stop-color="#38BDF8"/>
            <stop offset="100%" stop-color="#F59E0B"/>
          </linearGradient>
        </defs>
        <path d="M4 3 L4 29 L11.5 22 L16.8 32.5 L20.8 30.6 L15.6 20.2 L25.5 20.2 Z"
              fill="url(#vmCurGrad)" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
      </svg>
    </div>
  `;
  document.documentElement.appendChild(layer);

  const curEl = document.getElementById('vm-cursor');
  const effects = [];
  window.__vmState = { x: 640, y: 360, down: false };

  window.__vmSetCursor = (x, y, down = false, emitTrail = false) => {
    window.__vmState.x = x;
    window.__vmState.y = y;
    window.__vmState.down = down;
    curEl.style.left = x + 'px';
    curEl.style.top = y + 'px';
    curEl.className = down ? 'down' : '';
    if (emitTrail) {
      const el = document.createElement('div');
      el.className = 'vm-trail';
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.width = down ? '22px' : '14px';
      el.style.height = down ? '22px' : '14px';
      layer.appendChild(el);
      effects.push({ type: 'trail', el, age: 0, maxAge: 10 });
    }
  };

  window.__vmBurst = (x, y) => {
    // 双层炫彩扩散波纹
    const colors = ['#F59E0B', '#38BDF8', '#F43F5E', '#34D399', '#A78BFA'];
    for (let r = 0; r < 2; r++) {
      const el = document.createElement('div');
      el.className = 'vm-ripple';
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.borderColor = r === 0 ? '#F59E0B' : '#38BDF8';
      layer.appendChild(el);
      effects.push({ type: 'ripple', el, age: -r * 3, maxAge: 18, maxR: r === 0 ? 78 : 54 });
    }
    // 10 颗彩色点击火花飞散
    for (let i = 0; i < 10; i++) {
      const ang = (Math.PI * 2 * i) / 10 + 0.2;
      const spd = 3.5 + (i % 3) * 1.8;
      const el = document.createElement('div');
      el.className = 'vm-spark';
      el.style.background = colors[i % colors.length];
      el.style.boxShadow = `0 0 10px ${colors[i % colors.length]}`;
      el.style.width = '7px';
      el.style.height = '7px';
      layer.appendChild(el);
      effects.push({
        type: 'spark', el, x, y,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        age: 0, maxAge: 16
      });
    }
  };

  window.__vmTickEffects = () => {
    for (let i = effects.length - 1; i >= 0; i--) {
      const ef = effects[i];
      ef.age += 1;
      if (ef.age < 0) {
        ef.el.style.opacity = '0';
        continue;
      }
      if (ef.age > ef.maxAge) {
        ef.el.remove();
        effects.splice(i, 1);
        continue;
      }
      const p = ef.age / ef.maxAge;
      if (ef.type === 'ripple') {
        const d = 12 + ef.maxR * (1 - Math.pow(1 - p, 2.2));
        ef.el.style.width = d + 'px';
        ef.el.style.height = d + 'px';
        ef.el.style.opacity = (1 - p).toFixed(2);
      } else if (ef.type === 'spark') {
        ef.x += ef.vx;
        ef.y += ef.vy;
        ef.vx *= 0.9;
        ef.vy *= 0.9;
        ef.el.style.left = ef.x + 'px';
        ef.el.style.top = ef.y + 'px';
        ef.el.style.opacity = (1 - p).toFixed(2);
        const s = 1 - p * 0.6;
        ef.el.style.transform = `translate(-50%, -50%) scale(${s.toFixed(2)})`;
      } else if (ef.type === 'trail') {
        ef.el.style.opacity = ((1 - p) * 0.65).toFixed(2);
        const s = 1 - p * 0.7;
        ef.el.style.transform = `translate(-50%, -50%) scale(${s.toFixed(2)})`;
      }
    }
  };

  window.__vmSetCursor(640, 360, false, false);
})();
"""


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


class ClipRecorder:
    def __init__(self, page, out_dir: Path):
        self.page = page
        self.out_dir = out_dir
        if out_dir.exists():
            shutil.rmtree(out_dir)
        out_dir.mkdir(parents=True, exist_ok=True)
        self.idx = 0
        self.cx = 640.0
        self.cy = 360.0

    def ensure_overlay(self):
        self.page.evaluate(CURSOR_OVERLAY_JS)

    def snap(self, count=1, wait_ms=0):
        for _ in range(count):
            if wait_ms > 0:
                self.page.wait_for_timeout(wait_ms)
            self.page.evaluate("window.__vmTickEffects && window.__vmTickEffects()")
            self.page.screenshot(
                path=str(self.out_dir / f"f_{self.idx:04d}.jpg"),
                type="jpeg",
                quality=88,
            )
            self.idx += 1

    def move_to(self, tx, ty, steps=12, down=False, trail=True):
        sx, sy = self.cx, self.cy
        for i in range(1, steps + 1):
            t = i / steps
            # easeInOutCubic
            e = 4 * t * t * t if t < 0.5 else 1 - ((-2 * t + 2) ** 3) / 2
            nx = sx + (tx - sx) * e
            ny = sy + (ty - sy) * e
            self.cx, self.cy = nx, ny
            self.page.evaluate(f"window.__vmSetCursor({nx:.1f}, {ny:.1f}, {'true' if down else 'false'}, {'true' if trail else 'false'})")
            self.snap(1)

    def click_locator(self, locator, move_steps=12, hold_after=10):
        box = locator.bounding_box()
        if not box:
            return False
        tx = box["x"] + box["width"] / 2
        ty = box["y"] + box["height"] / 2
        self.move_to(tx, ty, steps=move_steps, down=False, trail=True)
        self.page.evaluate(f"window.__vmSetCursor({tx:.1f}, {ty:.1f}, true, false); window.__vmBurst({tx:.1f}, {ty:.1f});")
        self.snap(2)
        locator.click()
        self.page.wait_for_timeout(80)
        self.page.evaluate(f"window.__vmSetCursor({tx:.1f}, {ty:.1f}, false, false)")
        self.snap(hold_after)
        return True

    def drag_slider(self, slider_locator, from_ratio: float, to_ratio: float, steps=24):
        box = slider_locator.bounding_box()
        if not box:
            return False
        y = box["y"] + box["height"] / 2
        sx = box["x"] + 8 + (box["width"] - 16) * from_ratio
        ex = box["x"] + 8 + (box["width"] - 16) * to_ratio
        self.move_to(sx, y, steps=10, down=False, trail=True)
        self.page.evaluate(f"window.__vmSetCursor({sx:.1f}, {y:.1f}, true, false); window.__vmBurst({sx:.1f}, {y:.1f});")
        self.page.mouse.move(sx, y)
        self.page.mouse.down()
        self.snap(2)
        for i in range(1, steps + 1):
            t = i / steps
            e = 0.5 - 0.5 * math.cos(math.pi * t)
            nx = sx + (ex - sx) * e
            self.cx, self.cy = nx, y
            self.page.mouse.move(nx, y)
            self.page.evaluate(f"window.__vmSetCursor({nx:.1f}, {y:.1f}, true, true)")
            self.snap(1)
        self.page.mouse.up()
        self.page.evaluate(f"window.__vmSetCursor({ex:.1f}, {y:.1f}, false, false)")
        self.snap(6)
        return True


def main():
    server, port = start_temp_server()
    base_url = f"http://127.0.0.1:{port}/review/"
    CLIPS_DIR.mkdir(parents=True, exist_ok=True)

    try:
        with sync_playwright() as p:
            try:
                browser = p.chromium.launch(channel="msedge")
            except Exception:
                browser = p.chromium.launch(channel="chrome")

            ctx = browser.new_context(viewport={"width": 1280, "height": 760}, device_scale_factor=1.25)
            page = ctx.new_page()

            # ==============================================================
            # CLIP 1: 高数 ε-δ 真实拖动滑块 + 泰勒展开 1->9 阶连续点击 (约 175 帧)
            # ==============================================================
            print("[Clip 1] 录制高数 ε-δ 拖动滑块 + 泰勒展开点击...", flush=True)
            page.goto(base_url + "#/calculus/1/visual", wait_until="networkidle")
            page.wait_for_timeout(400)
            page.evaluate("window.scrollTo(0, 320)")
            page.wait_for_timeout(150)
            rec1 = ClipRecorder(page, CLIPS_DIR / "clip1_calculus")
            rec1.ensure_overlay()
            rec1.snap(8)

            slider = page.locator("input[type='range']").first
            rec1.drag_slider(slider, 0.35, 0.08, steps=26)  # 把 ε 拖小，走廊急剧压窄、N 猛增！
            rec1.drag_slider(slider, 0.08, 0.72, steps=22)  # 再拉宽对比

            # 切到高数第 3 章泰勒展开实验室，连续点击 1阶 -> 3阶 -> 5阶 -> 7阶 -> 9阶！
            page.goto(base_url + "#/calculus/3/visual", wait_until="networkidle")
            page.wait_for_timeout(300)
            page.evaluate("window.scrollTo(0, 260)")
            page.wait_for_timeout(120)
            rec1.ensure_overlay()
            rec1.snap(6)
            for label in ["1 阶", "3 阶", "5 阶", "7 阶", "9 阶"]:
                btn = page.locator("button", has_text=label).first
                rec1.click_locator(btn, move_steps=8, hold_after=11)
            print(f"  -> Clip 1 完成: {rec1.idx} 帧", flush=True)

            # ==============================================================
            # CLIP 2: 线性代数矩阵变换拖动插值 + 旋转/缩放/奇异降维坍缩 (约 165 帧)
            # ==============================================================
            print("[Clip 2] 录制线代矩阵变换拖动与奇异降维坍缩...", flush=True)
            page.goto(base_url + "#/linalg/2/visual", wait_until="networkidle")
            page.wait_for_timeout(350)
            page.evaluate("window.scrollTo(0, 285)")
            page.wait_for_timeout(120)
            rec2 = ClipRecorder(page, CLIPS_DIR / "clip2_linalg")
            rec2.ensure_overlay()
            rec2.snap(6)

            la_slider = page.locator("input[type='range']").first
            rec2.drag_slider(la_slider, 0.98, 0.05, steps=20)
            rec2.drag_slider(la_slider, 0.05, 0.98, steps=22)

            for preset_lbl in ["旋转 60°", "不等缩放", "奇异降维 (r=1)"]:
                pbtn = page.locator("button", has_text=preset_lbl).first
                rec2.click_locator(pbtn, move_steps=9, hold_after=12)

            # 在奇异降维状态下再来回拖动插值条，亲眼见证二维网格被压扁成 1D 直线！
            rec2.drag_slider(la_slider, 0.98, 0.15, steps=16)
            rec2.drag_slider(la_slider, 0.15, 0.98, steps=20)
            rec2.snap(8)
            print(f"  -> Clip 2 完成: {rec2.idx} 帧", flush=True)

            # ==============================================================
            # CLIP 3: Python 排序实时动态柱状图 + 切片滑动条 (约 170 帧)
            # ==============================================================
            print("[Clip 3] 录制 Python 排序动态演奏与切片实时拖动...", flush=True)
            page.goto(base_url + "#/python/6/visual", wait_until="networkidle")
            page.wait_for_timeout(350)
            page.evaluate("window.scrollTo(0, 235)")
            page.wait_for_timeout(120)
            rec3 = ClipRecorder(page, CLIPS_DIR / "clip3_python")
            rec3.ensure_overlay()
            rec3.snap(6)

            # 点击“冒泡”再点“快排”再点击“播放”看着柱状图自动跳动排序！
            for bname in ["冒泡", "快排"]:
                b = page.locator("button", has_text=bname).first
                rec3.click_locator(b, move_steps=8, hold_after=7)

            play_btn = page.locator("button", has_text="播放").first
            rec3.click_locator(play_btn, move_steps=9, hold_after=5)
            # 捕获实时排序播放动画（每次等待 85ms 捕捉真实 React setInterval 排序交换状态！）
            for _ in range(52):
                rec3.snap(1, wait_ms=85)

            # 切至第 1 章切片步进器，拖动 stop 滑块 + 点击 -1 反向切片
            page.goto(base_url + "#/python/1/visual", wait_until="networkidle")
            page.wait_for_timeout(300)
            page.evaluate("window.scrollTo(0, 235)")
            page.wait_for_timeout(120)
            rec3.ensure_overlay()
            rec3.snap(6)
            py_sliders = page.locator("input[type='range']")
            if py_sliders.count() >= 2:
                rec3.drag_slider(py_sliders.nth(1), 0.78, 0.45, steps=16)
            neg_btn = page.locator("button", has_text="-1").first
            rec3.click_locator(neg_btn, move_steps=10, hold_after=16)
            print(f"  -> Clip 3 完成: {rec3.idx} 帧", flush=True)

            # ==============================================================
            # CLIP 4: 真实拖动英语模块条 -> AI 男女声四级考场听力 -> 7500+查词 -> 习概挖空
            # ==============================================================
            print("[Clip 4] 录制模块条拖拽 + AI 四级听力考场 + 万词查词 + 习概挖空...", flush=True)
            page.goto(base_url + "#/english", wait_until="networkidle")
            page.wait_for_timeout(650)
            rec4 = ClipRecorder(page, CLIPS_DIR / "clip4_eng_xigai")
            rec4.ensure_overlay()
            rec4.snap(6)

            # 1) 真实鼠标按住拖拽英语 6 大题型模块条向左滑动，露出 Module 06 [AI 音频]！
            m4_btn = page.locator("button", has_text="Module 04").first
            m4_box = m4_btn.bounding_box()
            if m4_box:
                dy = m4_box["y"] + m4_box["height"] / 2
                sx = m4_box["x"] + m4_box["width"] * 0.7
                ex = m4_box["x"] - 360
                rec4.move_to(sx, dy, steps=9, down=False, trail=True)
                page.evaluate(f"window.__vmSetCursor({sx:.1f}, {dy:.1f}, true, false); window.__vmBurst({sx:.1f}, {dy:.1f});")
                page.mouse.move(sx, dy)
                page.mouse.down()
                rec4.snap(2)
                for step_i in range(1, 17):
                    t = step_i / 16
                    nx = sx + (ex - sx) * (1 - (1 - t) ** 3)
                    rec4.cx, rec4.cy = nx, dy
                    page.mouse.move(nx, dy)
                    page.evaluate(f"window.__vmSetCursor({nx:.1f}, {dy:.1f}, true, true)")
                    rec4.snap(1)
                page.mouse.up()
                page.evaluate(f"window.__vmSetCursor({ex:.1f}, {dy:.1f}, false, false)")
                rec4.snap(5)

            # 点击 Module 06 · 听力高频场景与高分写作 [AI 音频]
            m6_btn = page.locator("button", has_text="Module 06").first
            rec4.click_locator(m6_btn, move_steps=9, hold_after=8)
            page.evaluate("window.scrollTo(0, 340)")
            page.wait_for_timeout(150)
            rec4.snap(8)

            # 点击播放 AI 四级男女声听力按钮
            play_audio = page.locator("button[aria-label='播放听力']").first
            rec4.click_locator(play_audio, move_steps=10, hold_after=24)

            # 真实点击 B 选项作答，瞬间解锁带男女角色头像的完整剧本与四六级高亮词汇！
            opt_b = page.locator("button", has_text="struggling to manage daily living expenses").first
            rec4.click_locator(opt_b, move_steps=10, hold_after=22)

            # 滚回顶部快捷查词框，敲入 "sustain" 展示 7,500+ 词典与 CET-4 高亮徽章
            page.evaluate("window.scrollTo(0, 0)")
            page.wait_for_timeout(120)
            search_inp = page.locator("input[placeholder*='快捷查词']").first
            rec4.click_locator(search_inp, move_steps=9, hold_after=3)
            for ch in "sustain":
                page.keyboard.type(ch)
                rec4.snap(2, wait_ms=25)
            rec4.snap(16)

            # 切至习概：一键开启挖空背诵 -> 真实逐个点击 4 个黑块揭开金色关键词！
            page.goto(base_url + "#/xigai", wait_until="networkidle")
            page.wait_for_timeout(350)
            page.evaluate("window.scrollTo(0, 140)")
            page.wait_for_timeout(100)
            rec4.ensure_overlay()
            rec4.snap(5)
            cloze_btn = page.locator("button", has_text="开启关键词挖空背诵").first
            rec4.click_locator(cloze_btn, move_steps=9, hold_after=8)

            masked_btns = page.locator("button[title='点击揭示关键词']")
            for _ in range(min(4, masked_btns.count())):
                rec4.click_locator(masked_btns.nth(0), move_steps=8, hold_after=7)
            rec4.snap(8)
            print(f"  -> Clip 4 完成: {rec4.idx} 帧", flush=True)

            ctx.close()

            # ==============================================================
            # CLIP 5: 390px 手机端滑动 + 番茄钟启动 + 六科进度同步碎片抽考翻转同步
            # ==============================================================
            print("[Clip 5] 录制 390px 手机端番茄钟 + 六科进度同步碎片抽考...", flush=True)
            m_ctx = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2)
            m_page = m_ctx.new_page()
            m_page.goto(base_url + "#/", wait_until="networkidle")
            m_page.wait_for_timeout(400)
            rec5 = ClipRecorder(m_page, CLIPS_DIR / "clip5_mobile")
            rec5.cx, rec5.cy = 195.0, 420.0
            rec5.ensure_overlay()
            rec5.snap(8)

            # 手机端平滑滚动浏览 6 科日程直达底部抽考卡与番茄钟
            for step_y in range(0, 2100, 62):
                m_page.evaluate(f"window.scrollTo(0, {step_y})")
                rec5.move_to(195, 520 - (step_y % 180) * 0.4, steps=1, down=True, trail=True)
            rec5.snap(6)

            # 1) 启动番茄钟
            pomo_btn = m_page.locator("button", has_text="开始专注").first
            if pomo_btn.count() > 0:
                pomo_btn.scroll_into_view_if_needed()
                m_page.wait_for_timeout(120)
                rec5.click_locator(pomo_btn, move_steps=9, hold_after=8)

            # 2) 滚到六科进度同步碎片抽考卡，切换学科 + 翻转 + 点击「标记已掌握（同步进度）」
            sync_heading = m_page.locator("h3", has_text="六科碎片抽考").first
            if sync_heading.count() > 0:
                sync_heading.scroll_into_view_if_needed()
                m_page.wait_for_timeout(150)
                rec5.snap(6)
                card_area = m_page.locator("text=点击翻转").first
                if card_area.count() > 0:
                    rec5.click_locator(card_area, move_steps=9, hold_after=12)
                master_btn = m_page.locator("button", has_text="标记已掌握").first
                if master_btn.count() > 0:
                    rec5.click_locator(master_btn, move_steps=9, hold_after=14)
            else:
                rec5.snap(24)

            print(f"  -> Clip 5 完成: {rec5.idx} 帧", flush=True)
            m_ctx.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()

    print("ALL LIVE CLIPS CAPTURED SUCCESSFULLY!", flush=True)


if __name__ == "__main__":
    main()
