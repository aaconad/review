from pathlib import Path
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Inches, Pt
from PIL import Image

BASE_DIR = Path(__file__).resolve().parent
ASSETS = BASE_DIR / "assets"
OUT_PPTX = BASE_DIR / "珞珈智绘_LuojiaViz_武大数智马拉松路演PPT.pptx"

# 品牌配色板（与网站视觉完全统一）
C_NAVY = RGBColor(0x1E, 0x3A, 0x8A)      # 主墨蓝
C_DARK = RGBColor(0x0F, 0x17, 0x2A)      # 深石板
C_BLUE = RGBColor(0x25, 0x63, 0xEB)      # 亮科技蓝
C_AMBER = RGBColor(0xF5, 0x9E, 0x0B)     # 琥珀金
C_AMBER_BG = RGBColor(0xFE, 0xF3, 0xC7)
C_IVORY = RGBColor(0xFA, 0xF8, 0xF4)     # 象牙暖白底
C_WHITE = RGBColor(0xFF, 0xFF, 0xFF)
C_SLATE = RGBColor(0x47, 0x55, 0x69)     # 正文灰
C_MUTED = RGBColor(0x94, 0xA3, 0xB8)     # 辅助浅灰
C_BORDER = RGBColor(0xE2, 0xE8, 0xF0)
C_EMERALD = RGBColor(0x05, 0x96, 0x69)
C_ROSE = RGBColor(0xE1, 0x1D, 0x48)
C_INDIGO = RGBColor(0x43, 0x38, 0xCA)
C_RED = RGBColor(0xB9, 0x1C, 0x1C)

FONT_CN = "Microsoft YaHei"


def set_bg(slide, color):
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_rect(slide, left, top, width, height, fill_color, border_color=None, radius=True, border_pt=1):
    shape_type = MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE
    shp = slide.shapes.add_shape(shape_type, left, top, width, height)
    shp.fill.solid()
    shp.fill.fore_color.rgb = fill_color
    if border_color:
        shp.line.color.rgb = border_color
        shp.line.width = Pt(border_pt)
    else:
        shp.line.fill.background()
    if radius and len(shp.adjustments) > 0:
        shp.adjustments[0] = 0.08
    return shp


def add_text(slide, left, top, width, height, text, size=16, bold=False, color=C_DARK,
             align=PP_ALIGN.LEFT, valign=MSO_ANCHOR.TOP, line_spacing=1.22):
    tb = slide.shapes.add_textbox(left, top, width, height)
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = valign
    tf.margin_left = Pt(2)
    tf.margin_right = Pt(2)
    tf.margin_top = Pt(2)
    tf.margin_bottom = Pt(2)
    lines = text.split("\n")
    for idx, ln in enumerate(lines):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = line_spacing
        run = p.add_run()
        run.text = ln
        run.font.name = FONT_CN
        run.font.size = Pt(size)
        run.font.bold = bold
        run.font.color.rgb = color
    return tb


def add_image_fit(slide, img_path, left, top, max_w, max_h, add_frame=True):
    with Image.open(img_path) as im:
        iw, ih = im.size
    ratio = iw / ih
    box_ratio = max_w / max_h
    if ratio > box_ratio:
        w = max_w
        h = w / ratio
    else:
        h = max_h
        w = h * ratio
    x = left + (max_w - w) / 2
    y = top + (max_h - h) / 2
    if add_frame:
        pad = Inches(0.06)
        add_rect(slide, x - pad, y - pad, w + pad * 2, h + pad * 2, C_WHITE, C_BORDER, radius=True, border_pt=1.2)
    slide.shapes.add_picture(str(img_path), x, y, width=w, height=h)
    return x, y, w, h


def add_header_footer(slide, page_num, total_pages, section_tag, title):
    set_bg(slide, C_IVORY)
    # 顶部细饰条
    add_rect(slide, Inches(0), Inches(0), Inches(13.333), Inches(0.08), C_NAVY, radius=False)
    # 栏目胶囊
    pill = add_rect(slide, Inches(0.65), Inches(0.32), Inches(2.5), Inches(0.34), RGBColor(0xDB, 0xEA, 0xFE), None, radius=True)
    if len(pill.adjustments) > 0:
        pill.adjustments[0] = 0.5
    add_text(slide, Inches(0.75), Inches(0.35), Inches(2.3), Inches(0.28), section_tag,
             size=11, bold=True, color=C_NAVY, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)
    # 页面大标题
    add_text(slide, Inches(0.65), Inches(0.74), Inches(11.8), Inches(0.62), title,
             size=26, bold=True, color=C_DARK)
    # 底部分割线与页脚
    add_rect(slide, Inches(0.65), Inches(7.02), Inches(12.03), Inches(0.015), C_BORDER, radius=False)
    add_text(slide, Inches(0.65), Inches(7.10), Inches(8.5), Inches(0.3),
             "珞珈智绘 · LuojiaViz  |  武汉大学数智马拉松参赛作品  |  https://aaconad.github.io/review/",
             size=10, color=C_MUTED)
    add_text(slide, Inches(11.5), Inches(7.10), Inches(1.18), Inches(0.3),
             f"{page_num:02d} / {total_pages:02d}", size=10.5, bold=True, color=C_NAVY, align=PP_ALIGN.RIGHT)


def build():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]
    TOTAL = 9

    # ==========================================================
    # P1 封面：深墨蓝学术科技风
    # ==========================================================
    s1 = prs.slides.add_slide(blank)
    set_bg(s1, C_NAVY)
    # 装饰几何块
    add_rect(s1, Inches(0), Inches(0), Inches(0.22), Inches(7.5), C_AMBER, radius=False)
    add_rect(s1, Inches(8.3), Inches(-0.8), Inches(6.2), Inches(9.0), RGBColor(0x17, 0x2E, 0x73), radius=False)

    # 赛事标签
    badge = add_rect(s1, Inches(0.85), Inches(1.05), Inches(4.5), Inches(0.46), RGBColor(0x28, 0x4B, 0xA8), C_AMBER, radius=True, border_pt=1.2)
    if len(badge.adjustments) > 0:
        badge.adjustments[0] = 0.5
    add_text(s1, Inches(0.95), Inches(1.10), Inches(4.3), Inches(0.36),
             "★  武汉大学数智马拉松参赛作品", size=13.5, bold=True, color=C_AMBER, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)

    add_text(s1, Inches(0.85), Inches(1.85), Inches(7.2), Inches(1.05),
             "珞珈智绘 · LuojiaViz", size=46, bold=True, color=C_WHITE)
    add_text(s1, Inches(0.85), Inches(2.85), Inches(7.2), Inches(0.8),
             "数智赋能的多学科交互式可视化期末复习平台", size=22, bold=True, color=C_AMBER)
    add_text(s1, Inches(0.85), Inches(3.80), Inches(6.9), Inches(1.25),
             "用直观几何实验室、动态算法沙盒、印刷级 KaTeX 数学排版与交互挖空速记，\n"
             "打通大一理工科 6 门核心期末课程「学 — 练 — 测 — 评」全流程闭环。",
             size=15, color=RGBColor(0xDB, 0xEA, 0xFE), line_spacing=1.45)

    # 核心亮眼数据徽章
    kpis = [("6 门", "必考科目全覆盖"), ("18 个", "SVG 交互实验室"), ("1,124 道", "分级题库 + 闯关")]
    for i, (num, lab) in enumerate(kpis):
        x = Inches(0.85 + i * 2.25)
        add_rect(s1, x, Inches(5.32), Inches(2.05), Inches(1.05), RGBColor(0x14, 0x29, 0x6B), RGBColor(0x3B, 0x62, 0xC4), radius=True)
        add_text(s1, x + Inches(0.15), Inches(5.42), Inches(1.75), Inches(0.45), num, size=22, bold=True, color=C_AMBER)
        add_text(s1, x + Inches(0.15), Inches(5.90), Inches(1.75), Inches(0.35), lab, size=11.5, color=RGBColor(0xCB, 0xD5, 0xE1))

    add_text(s1, Inches(0.85), Inches(6.75), Inches(7.0), Inches(0.4),
             "在线演示：https://aaconad.github.io/review/   |   桌面 & 手机端即开即用",
             size=12, color=RGBColor(0x93, 0xC5, 0xFD))

    # 右侧产品主图预览卡
    add_image_fit(s1, ASSETS / "01_home_desktop.png", Inches(7.85), Inches(1.15), Inches(4.95), Inches(3.35), add_frame=True)
    add_image_fit(s1, ASSETS / "02b_calculus_taylor.png", Inches(8.20), Inches(4.65), Inches(4.40), Inches(2.35), add_frame=True)

    # ==========================================================
    # P2 痛点洞察与破局思路
    # ==========================================================
    s2 = prs.slides.add_slide(blank)
    add_header_footer(s2, 2, TOTAL, "01 · 背景与痛点洞察", "为什么大一期末复习总是“背了就忘、刷题效率低”？")

    pains = [
        ("痛点 01 · 数理抽象黑盒", C_NAVY,
         "高数 ε-δ 极限、泰勒展开与线代矩阵变换在纸质教材中高度静态化，学生缺乏几何直觉，只能死记结论。"),
        ("痛点 02 · 公式代码排版差", C_AMBER,
         "传统刷题工具常出现 1/2、sqrt(x) 等裸文本公式，代码无高亮，严重增加阅读与认知负荷。"),
        ("痛点 03 · 算法过程不可见", C_INDIGO,
         "Python 切片深浅拷贝、递归调用栈、二叉树遍历与八大排序仅靠脑补推演，极易在读程题失分。"),
        ("痛点 04 · 多科割裂 & 移动端弱", C_ROSE,
         "6 门期末考分散在 PDF、网盘与不同 App 中，缺乏统一倒计时与手机端碎片化速记体验。"),
    ]
    for idx, (pt_title, accent, desc) in enumerate(pains):
        col = idx % 2
        row = idx // 2
        x = Inches(0.65 + col * 4.15)
        y = Inches(1.62 + row * 2.52)
        add_rect(s2, x, y, Inches(3.92), Inches(2.26), C_WHITE, C_BORDER, radius=True)
        add_rect(s2, x, y, Inches(0.12), Inches(2.26), accent, radius=False)
        add_text(s2, x + Inches(0.28), y + Inches(0.22), Inches(3.45), Inches(0.45), pt_title, size=16.5, bold=True, color=accent)
        add_text(s2, x + Inches(0.28), y + Inches(0.78), Inches(3.45), Inches(1.30), desc, size=13, color=C_SLATE, line_spacing=1.35)

    # 右侧破局方案柱
    add_rect(s2, Inches(9.05), Inches(1.62), Inches(3.63), Inches(4.78), C_NAVY, None, radius=True)
    add_text(s2, Inches(9.35), Inches(1.92), Inches(3.05), Inches(0.45), "珞珈智绘破局公式", size=20, bold=True, color=C_AMBER)
    solutions = [
        "① 看得见的数理与算法\n18 个参数化 SVG 实验室，拖动滑块实时见证定理成立。",
        "② 印刷级公式与代码混排\n本地打包 KaTeX 引擎 + Python 语法高亮胶囊。",
        "③ 主动回忆与分层刷题\n关键词一键遮黑挖空 + 3D 闪卡 + 三梯度真题库。",
        "④ 零部署多端总控台\n6 科倒计时、番茄钟、本地持久化，手机直连即学。",
    ]
    for i, sol in enumerate(solutions):
        add_text(s2, Inches(9.35), Inches(2.58 + i * 0.92), Inches(3.05), Inches(0.86),
                 sol, size=12.2, color=C_WHITE, line_spacing=1.28)

    # ==========================================================
    # P3 产品全景与六科矩阵
    # ==========================================================
    s3 = prs.slides.add_slide(blank)
    add_header_footer(s3, 3, TOTAL, "02 · 产品架构与六科闭环", "对标睿云数智“学—练—测—评”，一站统筹 6 门期末必考")

    # 顶部 4 枚 KPI 卡
    stats_cards = [
        ("6 门全覆盖", "按真实开考日历排序", C_NAVY),
        ("18 大实验室", "高数7 + 线代5 + Python6", C_BLUE),
        ("1,124 道题", "904 分级大题 + 220 闯关", C_EMERALD),
        ("7,500+ 词典", "日常全覆盖 + 四六级高亮", C_ROSE),
    ]
    for i, (big, sub, col) in enumerate(stats_cards):
        x = Inches(0.65 + i * 3.06)
        add_rect(s3, x, Inches(1.52), Inches(2.86), Inches(1.12), C_WHITE, C_BORDER, radius=True)
        add_rect(s3, x, Inches(1.52), Inches(2.86), Inches(0.08), col, radius=False)
        add_text(s3, x + Inches(0.18), Inches(1.68), Inches(2.5), Inches(0.45), big, size=22, bold=True, color=col)
        add_text(s3, x + Inches(0.18), Inches(2.18), Inches(2.5), Inches(0.32), sub, size=11.5, color=C_SLATE)

    # 六科矩阵卡片（2x3）
    subjects = [
        ("12.26 首考 · Python 数据结构与程序设计", C_AMBER,
         "全 6 章算法沙盒（切片/递归/栈队列/二叉树/图/排序）+ 八大排序速查表 + 212 实战题 + 72 闯关题"),
        ("01.04 · 大学英语（大一上慢班 & 四级）", C_ROSE,
         "15 题 AI 男女声四级标准听力（全真考场模式）+ 7,500+ 日常/四六级离线词典 & 四六级高亮 + 222 题 + 重难句解剖"),
        ("01.06 · 高等数学 B（上）齐民友第二版", C_NAVY,
         "全 7 章交互几何实验室（ε-δ、导数切线、泰勒展开、黎曼和、旋转体、方向场）+ 218 真题 + 88 闯关"),
        ("01.08 · 习概（国家统编教材）", C_RED,
         "6 大高频专题脉络 + 关键词一键挖空点击揭示 + 10 张速记闪卡 + 20 题自测 + 4 道论述采分框架"),
        ("01.11 · 军事理论（高校军事课大纲）", C_EMERALD,
         "4 大国防模块（国防法规/周边安全/军事思想/高技术武器）+ 挖空背诵 + 8 闪卡 + 16 题自测 + 3 简答"),
        ("01.13 · 线性代数 A（胡新启·杨志坚）", C_INDIGO,
         "全 5 章几何可视化（行列式面积、线性变换、高斯消元、特征向量、二次型曲面）+ 216 真题 + 60 闯关"),
    ]
    for idx, (stitle, col, sdesc) in enumerate(subjects):
        c = idx % 2
        r = idx // 2
        x = Inches(0.65 + c * 6.14)
        y = Inches(2.90 + r * 1.32)
        add_rect(s3, x, y, Inches(5.88), Inches(1.14), C_WHITE, C_BORDER, radius=True)
        add_rect(s3, x + Inches(0.14), y + Inches(0.18), Inches(0.10), Inches(0.78), col, radius=True)
        add_text(s3, x + Inches(0.36), y + Inches(0.12), Inches(5.38), Inches(0.36), stitle, size=14, bold=True, color=col)
        add_text(s3, x + Inches(0.36), y + Inches(0.50), Inches(5.38), Inches(0.56), sdesc, size=11.5, color=C_SLATE, line_spacing=1.22)

    # ==========================================================
    # P4 核心亮点①：数理交互可视化实验室（高数 + 线代）
    # ==========================================================
    s4 = prs.slides.add_slide(blank)
    add_header_footer(s4, 4, TOTAL, "03 · 核心亮点一：数理可视化", "把高数与线代抽象定理变成“拖滑块看得见”的动态实验")

    add_image_fit(s4, ASSETS / "02b_calculus_taylor.png", Inches(0.65), Inches(1.52), Inches(6.15), Inches(3.85), add_frame=True)
    add_text(s4, Inches(0.65), Inches(5.45), Inches(6.15), Inches(0.35),
             "▲ 高数 B 上第 3 章：多阶麦克劳林多项式实时逼近 sin x 与拉格朗日中值点", size=11.5, bold=True, color=C_NAVY, align=PP_ALIGN.CENTER)

    add_image_fit(s4, ASSETS / "03_linalg_lab.png", Inches(6.95), Inches(1.52), Inches(5.73), Inches(3.85), add_frame=True)
    add_text(s4, Inches(6.95), Inches(5.45), Inches(5.73), Inches(0.35),
             "▲ 线性代数 A 第 2 章：拖动插值观看矩阵 A 如何扭曲平面网格与降维", size=11.5, bold=True, color=C_INDIGO, align=PP_ALIGN.CENTER)

    # 底部亮点条
    add_rect(s4, Inches(0.65), Inches(5.90), Inches(12.03), Inches(0.95), C_WHITE, C_BORDER, radius=True)
    highlights_math = [
        ("印刷级 KaTeX 全覆盖", "零 1/2 裸文本，全站 100% 标准 LaTeX 数学排版"),
        ("12 章全真几何交互", "涵盖 ε-δ 极限通道、黎曼和、旋转体体积、特征值与二次型"),
        ("阶梯式真题 + 闯关", "434 道武大真题/齐民友习题 + 148 道章节闯关，按难度分层"),
    ]
    for i, (ht, hd) in enumerate(highlights_math):
        x = Inches(0.90 + i * 3.95)
        add_text(s4, x, Inches(6.02), Inches(3.75), Inches(0.32), f"● {ht}", size=13, bold=True, color=C_NAVY)
        add_text(s4, x, Inches(6.36), Inches(3.75), Inches(0.42), hd, size=11.2, color=C_SLATE)

    # ==========================================================
    # P5 核心亮点②：Python 算法可视化沙盒
    # ==========================================================
    s5 = prs.slides.add_slide(blank)
    add_header_footer(s5, 5, TOTAL, "04 · 核心亮点二：算法沙盒", "Python 全 6 章数据结构与排序单步可视化，攻克首场考试")

    add_image_fit(s5, ASSETS / "04_python_lab.png", Inches(0.65), Inches(1.55), Inches(7.55), Inches(5.15), add_frame=True)

    # 右侧功能拆解
    py_cards = [
        ("6 大交互式算法实验室", C_AMBER,
         "列表切片内存与浅/深拷贝、递归调用树、栈队列出入动画、二叉树前中后序遍历、图 BFS/DFS 与冒泡/快排单步柱状图。"),
        ("代码混排 + 复杂度速查", C_NAVY,
         "自研 MathText 引擎同步支持 LaTeX 复杂度公式 O(n log n) 与深色 Python 代码块，附八大排序稳定性总表。"),
        ("284 道高仿真读程与编程题", C_EMERALD,
         "212 道难度分级题库 + 72 道 18 关闯关，精准覆盖切片越界、默认可变参数、闭包、堆与动态规划高频坑点。"),
    ]
    for i, (t, col, d) in enumerate(py_cards):
        y = Inches(1.55 + i * 1.76)
        add_rect(s5, Inches(8.45), y, Inches(4.23), Inches(1.58), C_WHITE, C_BORDER, radius=True)
        add_rect(s5, Inches(8.45), y, Inches(0.11), Inches(1.58), col, radius=False)
        add_text(s5, Inches(8.72), y + Inches(0.14), Inches(3.82), Inches(0.38), t, size=14.5, bold=True, color=col)
        add_text(s5, Inches(8.72), y + Inches(0.56), Inches(3.82), Inches(0.92), d, size=11.8, color=C_SLATE, line_spacing=1.28)

    # ==========================================================
    # P6 核心亮点③：AI 男女声四级听力 + 四六级高亮 & 思政军理交互挖空
    # ==========================================================
    s6 = prs.slides.add_slide(blank)
    add_header_footer(s6, 6, TOTAL, "05 · 核心亮点三：AI 听力与人文速记", "AI 男女分角色四级考场听力 + 万词四六级高亮 × 思政挖空")

    add_image_fit(s6, ASSETS / "05b_english_listening.png", Inches(0.65), Inches(1.52), Inches(5.90), Inches(3.78), add_frame=True)
    add_image_fit(s6, ASSETS / "06_xigai_cloze.png", Inches(6.78), Inches(1.52), Inches(5.90), Inches(3.78), add_frame=True)

    # 左下说明
    add_rect(s6, Inches(0.65), Inches(5.46), Inches(5.90), Inches(1.38), C_WHITE, C_BORDER, radius=True)
    add_text(s6, Inches(0.88), Inches(5.58), Inches(5.45), Inches(0.36), "大学英语 · AI 四级听力考场 & 7,500+ 四六级高亮词典", size=14.2, bold=True, color=C_ROSE)
    add_text(s6, Inches(0.88), Inches(5.96), Inches(5.45), Inches(0.78),
             "• 神经 AI 男女分角色语音（~125 WPM 四级标准），全真隐原文考场模式\n"
             "• 7,500+ 日常词典 + 在线兜底，正文自动标注 CET-4/CET-6 词汇，点词秒查",
             size=11.6, color=C_SLATE, line_spacing=1.3)

    # 右下说明
    add_rect(s6, Inches(6.78), Inches(5.46), Inches(5.90), Inches(1.38), C_WHITE, C_BORDER, radius=True)
    add_text(s6, Inches(7.00), Inches(5.58), Inches(5.45), Inches(0.36), "习概 & 军理 · 基于认知科学的主动回忆模式", size=14.5, bold=True, color=C_RED)
    add_text(s6, Inches(7.00), Inches(5.96), Inches(5.45), Inches(0.78),
             "• 一键开启「关键词挖空背诵」，核心采分点自动遮黑，点击逐个核对\n"
             "• 配套速记口诀、3D 翻转闪卡、高频单选自测与论述大题采分框架",
             size=11.8, color=C_SLATE, line_spacing=1.3)

    # ==========================================================
    # P7 多端自适应体验 & 技术架构
    # ==========================================================
    s7 = prs.slides.add_slide(blank)
    add_header_footer(s7, 7, TOTAL, "06 · 移动适配与工程架构", "390px 手机端丝滑自适应，纯前端零后端依赖极速部署")

    # 左侧精致手机外框 + 真实移动端截图
    add_rect(s7, Inches(0.95), Inches(1.48), Inches(2.92), Inches(5.38), C_DARK, C_SLATE, radius=True, border_pt=2)
    add_image_fit(s7, ASSETS / "08_mobile_home.png", Inches(1.10), Inches(1.66), Inches(2.62), Inches(5.02), add_frame=False)

    # 右侧架构与特性模块
    add_rect(s7, Inches(4.35), Inches(1.52), Inches(8.33), Inches(2.45), C_WHITE, C_BORDER, radius=True)
    add_text(s7, Inches(4.62), Inches(1.68), Inches(7.8), Inches(0.40), "现代轻量化前端技术栈（零服务器运维成本）", size=16, bold=True, color=C_NAVY)

    techs = [
        ("React 19 + TS 5", "强类型模块化组件\n6 科独立按需组织"),
        ("Tailwind CSS v4", "桌面/390px 移动端\n底部 5 键原生体验"),
        ("KaTeX + SVG", "本地打包零外链\n高帧率矢量交互"),
        ("GitHub Pages CI", "Push 即自动构建\n离线 LocalStorage"),
    ]
    for i, (tn, td) in enumerate(techs):
        tx = Inches(4.62 + i * 1.98)
        add_rect(s7, tx, Inches(2.22), Inches(1.84), Inches(1.50), C_IVORY, C_BORDER, radius=True)
        add_text(s7, tx + Inches(0.10), Inches(2.35), Inches(1.64), Inches(0.38), tn, size=12.5, bold=True, color=C_BLUE, align=PP_ALIGN.CENTER)
        add_text(s7, tx + Inches(0.10), Inches(2.82), Inches(1.64), Inches(0.76), td, size=11, color=C_SLATE, align=PP_ALIGN.CENTER, line_spacing=1.25)

    # 右下：复习效能工具箱
    add_rect(s7, Inches(4.35), Inches(4.20), Inches(8.33), Inches(2.62), C_WHITE, C_BORDER, radius=True)
    add_text(s7, Inches(4.62), Inches(4.36), Inches(7.8), Inches(0.40), "全周期自主学习管理工具箱（移动端同样完整可用）", size=16, bold=True, color=C_EMERALD)
    tools = [
        ("● 真实考试日历与倒计时", "精确到开考时刻（12.26 Python 首考至 01.13 线代），点击日期可自由校准。"),
        ("● 番茄专注计时器（25/15/5 分钟）", "可视化圆环进度 + 累计完成番茄数记录，手机横竖屏皆可伴学。"),
        ("● 六科进度双向同步碎片抽考", "聚合全 6 科速记闪卡与个人生词本，按考期紧迫度与推进章节智能抽考并同步掌握态。"),
    ]
    for i, (tt, td) in enumerate(tools):
        y = Inches(4.88 + i * 0.62)
        add_text(s7, Inches(4.62), y, Inches(7.8), Inches(0.28), tt, size=13, bold=True, color=C_DARK)
        add_text(s7, Inches(4.84), y + Inches(0.27), Inches(7.55), Inches(0.32), td, size=11.5, color=C_SLATE)

    # ==========================================================
    # P8 参赛价值与睿云数智平台延伸规划
    # ==========================================================
    s8 = prs.slides.add_slide(blank)
    add_header_footer(s8, 8, TOTAL, "07 · 创新价值与数智展望", "从个人期末冲刺利器，演进为武大睿云生态可复用的数智学伴")

    # 左侧：三大核心价值
    add_rect(s8, Inches(0.65), Inches(1.55), Inches(5.85), Inches(5.22), C_WHITE, C_BORDER, radius=True)
    add_text(s8, Inches(0.95), Inches(1.80), Inches(5.2), Inches(0.42), "核心创新与推广价值", size=18, bold=True, color=C_NAVY)
    values = [
        ("认知减负 · 变“背公式”为“见规律”",
         "将枯燥抽象的微积分、线性代数与数据结构转化为可操控的几何与动态图形，大幅提升理解留存率。"),
        ("高度贴合校本教材与真题考纲",
         "严格对标齐民友《高等数学》、胡新启《线性代数》及武大历年期末试卷，直击校内考试高频考点。"),
        ("开源可扩展的学科模板引擎",
         "沉淀出 MathSubjectShell（数理/算法）与 HumanitiesSubjectView（人文挖空）两套通用引擎，新学科 1 天即可接入。"),
    ]
    for i, (vt, vd) in enumerate(values):
        y = Inches(2.42 + i * 1.40)
        add_rect(s8, Inches(0.95), y, Inches(5.25), Inches(1.22), C_IVORY, C_BORDER, radius=True)
        add_text(s8, Inches(1.15), y + Inches(0.12), Inches(4.85), Inches(0.35), f"0{i+1}  {vt}", size=13.5, bold=True, color=C_BLUE)
        add_text(s8, Inches(1.15), y + Inches(0.50), Inches(4.85), Inches(0.65), vd, size=11.5, color=C_SLATE, line_spacing=1.28)

    # 右侧：接入睿云数智平台路线图
    add_rect(s8, Inches(6.78), Inches(1.55), Inches(5.90), Inches(5.22), C_NAVY, None, radius=True)
    add_text(s8, Inches(7.10), Inches(1.80), Inches(5.2), Inches(0.42), "未来接入武大「睿云数智平台」演进路线", size=18, bold=True, color=C_AMBER)
    roadmap = [
        ("Phase 1 · 当前已完成（v1.0）", "纯前端 6 科可视化平台、18 大交互实验室、1,124 道题库与移动端适配上线。"),
        ("Phase 2 · 接入大模型 AI 错题诊断 Agent", "对接武大睿云模型广场 API，针对用户错题本自动生成薄弱知识点图谱与定制变式题。"),
        ("Phase 3 · 众包学科市场与全校共建", "开放 JSON 题库与可视化组件规范，支持各院系同学共建大物、概率论、离散数学等更多课程模块。"),
    ]
    for i, (rt, rd) in enumerate(roadmap):
        y = Inches(2.42 + i * 1.40)
        add_rect(s8, Inches(7.10), y, Inches(5.26), Inches(1.22), RGBColor(0x16, 0x2F, 0x76), RGBColor(0x3B, 0x62, 0xC4), radius=True)
        add_text(s8, Inches(7.30), y + Inches(0.12), Inches(4.86), Inches(0.35), rt, size=13.5, bold=True, color=C_AMBER)
        add_text(s8, Inches(7.30), y + Inches(0.50), Inches(4.86), Inches(0.65), rd, size=11.5, color=RGBColor(0xE2, 0xE8, 0xF0), line_spacing=1.28)

    # ==========================================================
    # P9 致谢与现场体验页
    # ==========================================================
    s9 = prs.slides.add_slide(blank)
    set_bg(s9, C_NAVY)
    add_rect(s9, Inches(0), Inches(0), Inches(13.333), Inches(0.14), C_AMBER, radius=False)
    add_rect(s9, Inches(0), Inches(7.36), Inches(13.333), Inches(0.14), C_AMBER, radius=False)

    add_text(s9, Inches(1.0), Inches(1.55), Inches(11.33), Inches(0.55),
             "武汉大学数智马拉松参赛作品", size=16, bold=True, color=C_AMBER, align=PP_ALIGN.CENTER)
    add_text(s9, Inches(1.0), Inches(2.25), Inches(11.33), Inches(1.0),
             "珞珈智绘 · LuojiaViz", size=48, bold=True, color=C_WHITE, align=PP_ALIGN.CENTER)
    add_text(s9, Inches(1.0), Inches(3.40), Inches(11.33), Inches(0.65),
             "让抽象的知识看得见，让期末的冲刺有节奏", size=22, color=RGBColor(0xDB, 0xEA, 0xFE), align=PP_ALIGN.CENTER)

    # 居中网址胶囊
    url_box = add_rect(s9, Inches(3.35), Inches(4.42), Inches(6.63), Inches(0.86), C_WHITE, C_AMBER, radius=True, border_pt=2)
    if len(url_box.adjustments) > 0:
        url_box.adjustments[0] = 0.5
    add_text(s9, Inches(3.55), Inches(4.56), Inches(6.23), Inches(0.58),
             "https://aaconad.github.io/review/", size=21, bold=True, color=C_NAVY, align=PP_ALIGN.CENTER, valign=MSO_ANCHOR.MIDDLE)

    add_text(s9, Inches(1.0), Inches(5.85), Inches(11.33), Inches(0.55),
             "感谢各位评委老师聆听！欢迎现场扫码 / 访问体验并批评指正",
             size=15, color=RGBColor(0x93, 0xC5, 0xFD), align=PP_ALIGN.CENTER)

    prs.save(str(OUT_PPTX))
    print(f"PPT saved successfully to: {OUT_PPTX}")


if __name__ == "__main__":
    build()
