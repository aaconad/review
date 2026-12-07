import type { ChapterContentData } from './ch2to4Content'

// ============================================================
// 第 5 章：定积分及其应用
// ============================================================
export const CH5_CONTENT: ChapterContentData = {
  id: 5,
  code: '第 5 章',
  title: '定积分及其应用',
  subtitle: '黎曼和、微积分基本定理与几何物理微元',
  keyFormula: '\\int_a^b f(x)\\,\\mathrm{d}x = F(b) - F(a)',
  sections: [
    { code: '全部', title: '全部 6 节' },
    { code: '5.1', title: '定积分的概念与性质' },
    { code: '5.2', title: '微积分基本定理与变限积分' },
    { code: '5.3', title: '定积分的换元与分部积分' },
    { code: '5.4', title: '平面图形的面积' },
    { code: '5.5', title: '旋转体体积与曲线弧长' },
    { code: '5.6', title: '定积分的物理应用' },
  ],
  knowledge: [
    {
      id: 'k-5-1-def',
      section: '5.1',
      sectionTitle: '第1节 定积分的概念与性质',
      title: '定积分的黎曼和定义与可积充分条件',
      tag: '核心定义',
      summary:
        '通过“分割、近似、求和、取极限”四步定义定积分 $\\int_a^b f(x)\\,\\mathrm{d}x = \\lim_{\\lambda\\to 0}\\sum_{i=1}^n f(\\xi_i)\\Delta x_i$。三大可积充分条件：① 闭区间连续；② 有界且仅有有限个间断点；③ 闭区间单调。定积分值只与被积函数和上下限有关，与积分变量字母无关。',
      formula:
        '\\lim_{n \\to \\infty} \\frac{1}{n} \\sum_{k=1}^{n} f\\left(\\frac{k}{n}\\right) = \\int_0^1 f(x)\\,\\mathrm{d}x',
      intuition:
        '定积分就是把曲边梯形切成无数条极细的竖直矩形，把所有矩形面积加起来，在宽度趋近于 $0$ 时得到的精确“代数面积”（$x$ 轴下方带负号）。',
      pitfall:
        '用定积分定义求 $n$ 项和极限时，必须能提出统一的步长 $\\frac{1}{n}$，且剩余部分完全写成关于 $\\frac{k}{n}$ 的函数！若不能（如 $\\sum_{k=1}^n\\frac{1}{n^2+k}$），应改用夹逼准则。',
    },
    {
      id: 'k-5-1-prop',
      section: '5.1',
      sectionTitle: '第1节 定积分的概念与性质',
      title: '定积分保号性、估值定理与积分中值定理',
      tag: '核心定理',
      summary:
        '若在 $[a, b]$ 上 $m \\le f(x) \\le M$，则 $m(b-a) \\le \\int_a^b f(x)\\,\\mathrm{d}x \\le M(b-a)$。积分中值定理：若 $f \\in C[a, b]$，则 $\\exists \\xi \\in [a, b]$ 使得 $\\int_a^b f(x)\\,\\mathrm{d}x = f(\\xi)(b-a)$；推论（对称区间奇偶性）：奇函数在 $[-a, a]$ 上积分为 $0$，偶函数为 $2\\int_0^a f(x)\\,\\mathrm{d}x$。',
      formula:
        '\\int_a^b f(x)\\,\\mathrm{d}x = f(\\xi)(b - a), \\qquad \\int_{-a}^{a} f(x)\\,\\mathrm{d}x = \\begin{cases} 0, & f \\text{ 为奇函数} \\\\ 2\\int_0^a f(x)\\,\\mathrm{d}x, & f \\text{ 为偶函数} \\end{cases}',
      intuition:
        '积分中值定理说明：任何连续曲边梯形，都存在一个“平均高度” $f(\\xi)$，使得同底矩形的面积与曲边梯形完全相等。',
      pitfall:
        '使用保号性比较 $\\int_a^b f(x)\\,\\mathrm{d}x$ 与 $\\int_a^b g(x)\\,\\mathrm{d}x$ 大小时，**必须确保下限 $a < b$**！若 $a > b$，不等号方向要翻转！',
    },
    {
      id: 'k-5-2-varlimit',
      section: '5.2',
      sectionTitle: '第2节 微积分基本定理与变限积分',
      title: '变限积分求导公式（含上下限均为函数）',
      tag: '高频考点',
      summary:
        '若 $f(t)$ 连续，则积分上限函数 $\\Phi(x) = \\int_a^x f(t)\\,\\mathrm{d}t$ 必可导且 $\\Phi\'(x) = f(x)$。推广到上下限均为可导函数 $\\varphi(x), \\psi(x)$ 时，结合链式法则得到万能变限积分求导公式。',
      formula:
        "\\frac{\\mathrm{d}}{\\mathrm{d}x}\\left[\\int_{\\varphi(x)}^{\\psi(x)} f(t)\\,\\mathrm{d}t\\right] = f\\left(\\psi(x)\\right)\\psi'(x) - f\\left(\\varphi(x)\\right)\\varphi'(x)",
      intuition:
        '积分面积随右边界 $\\psi(x)$ 向右推进的瞬时增速，等于边界处的高度 $f(\\psi(x))$ 乘以边界推进速度 $\\psi\'(x)$，再减去左边界吃掉的速度！',
      pitfall:
        '期末头号失分陷阱：如果被积函数里**混进了自变量 $x$**（如 $\\int_0^x (x-t)f(t)\\,\\mathrm{d}t$ 或 $\\int_0^x f(x-t)\\,\\mathrm{d}t$），**绝对不能直接求导**！必须先拆开把 $x$ 提到积分号外，或先做换元 $u = x - t$ 把 $x$ 从被积函数中赶出去！',
    },
    {
      id: 'k-5-2-nl',
      section: '5.2',
      sectionTitle: '第2节 微积分基本定理与变限积分',
      title: '牛顿–莱布尼茨（Newton–Leibniz）公式',
      tag: '核心定理',
      summary:
        '若 $f(x)$ 在 $[a, b]$ 上连续且 $F(x)$ 是 $f(x)$ 的任一原函数，则 $\\int_a^b f(x)\\,\\mathrm{d}x = F(b) - F(a)$。它历史性地把“黎曼和求面积”与“求原函数”这两大独立世界合二为一。',
      formula:
        '\\int_a^b f(x)\\,\\mathrm{d}x = \\Big[F(x)\\Big]_a^b = F(b) - F(a)',
      intuition:
        '想要知道全程净位移，不必把每一毫秒的速度加起来，只需用终点位置 $F(b)$ 减去起点位置 $F(a)$ 即可！',
      pitfall:
        '使用牛顿–莱布尼茨公式前，务必确认被积函数在 $[a, b]$ 上**没有瑕点（无穷间断点）**！例如 $\\int_{-1}^1 \\frac{1}{x^2}\\,\\mathrm{d}x$ 若盲套 $[-\\frac{1}{x}]_{-1}^1 = -2$ 会把正函数积出负数（实则发散）！',
    },
    {
      id: 'k-5-3-sub',
      section: '5.3',
      sectionTitle: '第3节 定积分的换元与分部积分',
      title: '定积分换元“换元必换限”与点火（Wallis）公式',
      tag: '高频考点',
      summary:
        '定积分换元 $x = \\varphi(t)$ 时，上下限同步更换为 $t = \\alpha, \\beta$，算出关于 $t$ 的定积分后**无需还原回 $x$**！特别地，必须熟背 $[0, \\frac{\\pi}{2}]$ 上正余弦高次幂的华里士（点火）公式。',
      formula:
        'I_n = \\int_0^{\\frac{\\pi}{2}} \\sin^n x\\,\\mathrm{d}x = \\int_0^{\\frac{\\pi}{2}} \\cos^n x\\,\\mathrm{d}x = \\begin{cases} \\frac{n-1}{n}\\cdot\\frac{n-3}{n-2}\\cdots\\frac{2}{3}\\cdot 1, & n \\text{ 为奇数} \\\\ \\frac{n-1}{n}\\cdot\\frac{n-3}{n-2}\\cdots\\frac{1}{2}\\cdot\\frac{\\pi}{2}, & n \\text{ 为偶数} \\end{cases}',
      intuition:
        '点火公式就像倒数发射火箭：分子分母每次各减 $2$ 依次连乘，奇数乘到 $1$ 为止，偶数乘到 $\\frac{1}{2}$ 再乘点火燃料 $\\frac{\\pi}{2}$！',
      pitfall:
        '记住点火公式的积分区间严格限定在 $\\left[0, \\frac{\\pi}{2}\\right]$！若区间是 $[0, \\pi]$，注意 $\\sin^n x$ 关于 $\\frac{\\pi}{2}$ 对称等于 $2 I_n$，而 $\\cos^n x$ 当 $n$ 为奇数时积分为 $0$！',
    },
    {
      id: 'k-5-3-parts',
      section: '5.3',
      sectionTitle: '第3节 定积分的换元与分部积分',
      title: '定积分分部积分与区间再现公式',
      tag: '重要公式',
      summary:
        '定积分分部积分公式：$\\int_a^b u\\,\\mathrm{d}v = \\big[uv\\big]_a^b - \\int_a^b v\\,\\mathrm{d}u$。此外，做换元 $t = a + b - x$ 得到的**区间再现公式** $\\int_a^b f(x)\\,\\mathrm{d}x = \\int_a^b f(a+b-x)\\,\\mathrm{d}x$ 是巧算对称定积分与消去因子 $x$ 的神技！',
      formula:
        '\\int_a^b f(x)\\,\\mathrm{d}x = \\frac{1}{2}\\int_a^b \\left[f(x) + f(a + b - x)\\right]\\,\\mathrm{d}x, \\qquad \\int_0^\\pi x f(\\sin x)\\,\\mathrm{d}x = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,\\mathrm{d}x',
      intuition:
        '区间再现相当于把函数图像在 $[a, b]$ 内左右镜像翻转后再与原图叠加求平均，对称的复杂结构往往瞬间约成常数 $1$！',
      pitfall:
        '使用公式 $\\int_0^\\pi x f(\\sin x)\\,\\mathrm{d}x = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,\\mathrm{d}x$ 时，务必核实区间恰好是 $[0, \\pi]$ 且后面的函数满足 $g(\\pi - x) = g(x)$！',
    },
    {
      id: 'k-5-4-area-vol',
      section: '5.4',
      sectionTitle: '第4–5节 平面图形面积与旋转体体积',
      title: '直角/极坐标面积与圆盘法/柱壳法旋转体体积',
      tag: '高频考点',
      summary:
        '直角坐标面积 $\\int_a^b |y_{\\text{上}} - y_{\\text{下}}|\\,\\mathrm{d}x$；极坐标扇形面积 $\\frac{1}{2}\\int_\\alpha^\\beta r^2(\\theta)\\,\\mathrm{d}\\theta$。由 $y = f(x) \\ge 0$ 与 $x$ 轴在 $[a, b]$ 围成的图形：绕 $x$ 轴旋转用圆盘法 $V_x = \\pi\\int_a^b y^2\\,\\mathrm{d}x$；绕 $y$ 轴旋转用柱壳法 $V_y = 2\\pi\\int_a^b x y\\,\\mathrm{d}x$（$a \\ge 0$）。',
      formula:
        'S_{\\text{极}} = \\frac{1}{2}\\int_\\alpha^\\beta r^2(\\theta)\\,\\mathrm{d}\\theta, \\qquad V_x = \\pi\\int_a^b y^2\\,\\mathrm{d}x, \\qquad V_y = 2\\pi\\int_a^b x y\\,\\mathrm{d}x \\;(a \\ge 0)',
      intuition:
        '绕 $x$ 轴切成一叠半径为 $y$ 的硬币（$\\pi y^2\\,\\mathrm{d}x$）；绕 $y$ 轴剥成一层层半径为 $x$、高为 $y$ 的空心纸筒（$2\\pi x y\\,\\mathrm{d}x$）！',
      pitfall:
        '若围成图形介于两条曲线 $y_1(x) \\ge y_2(x) \\ge 0$ 之间绕 $x$ 轴旋转，圆环体积微元是 $\\pi(y_1^2 - y_2^2)\\,\\mathrm{d}x$，**绝不是** $\\pi(y_1 - y_2)^2\\,\\mathrm{d}x$！',
    },
    {
      id: 'k-5-5-arc-phys',
      section: '5.5',
      sectionTitle: '第5–6节 平面曲线弧长与物理应用',
      title: '三类坐标系弧长公式与物理微元法',
      tag: '重要公式',
      summary:
        '弧长微元 $\\mathrm{d}s = \\sqrt{(\\mathrm{d}x)^2 + (\\mathrm{d}y)^2}$ 统一导出三种形式：直角坐标 $\\sqrt{1+(y\')^2}\\,\\mathrm{d}x$、参数方程 $\\sqrt{(x\')^2+(y\')^2}\\,\\mathrm{d}t$、极坐标 $\\sqrt{r^2+(r\')^2}\\,\\mathrm{d}\\theta$。物理应用（变力做功、抽水做功、液体静压力）均用微元法建立定积分。',
      formula:
        "s = \\int_a^b \\sqrt{1 + (y')^2}\\,\\mathrm{d}x = \\int_\\alpha^\\beta \\sqrt{(x'(t))^2 + (y'(t))^2}\\,\\mathrm{d}t = \\int_\\alpha^\\beta \\sqrt{r^2 + (r')^2}\\,\\mathrm{d}\\theta",
      intuition:
        '弧长微元就是无穷小直角三角形的斜边勾股定理 $\\mathrm{d}s = \\sqrt{\\mathrm{d}x^2 + \\mathrm{d}y^2}$；所有三种公式都是它换不同坐标系的直接变形。',
      pitfall:
        '算弧长脱根号时务必保证根号开出来**非负**（例如摆线 $\\sqrt{2-2\\cos t} = 2\\left|\\sin\\frac{t}{2}\\right|$），千万别漏掉绝对值导致正负相消算出 $0$！',
    },
  ],
  techniques: [
    {
      id: 'tech-5-riemann',
      badge: '必杀技 01',
      title: '定积分定义求 $n$ 项和极限“提 $\\frac{1}{n}$ 造 $\\frac{k}{n}$”法',
      scenario: '计算形如 $\\lim_{n\\to\\infty}\\sum_{k=1}^n g(n, k)$ 的极限，放缩夹逼发现上下界不等时（如 $\\sum_{k=1}^n\\frac{1}{n+k}$）。',
      steps: [
        '强行从和式前面提出一个公共步长 $\\frac{1}{n}$。',
        '把通项里剩下的所有 $n$ 和 $k$ 全部打包凑成比值 $\\frac{k}{n}$ 的函数 $f\\left(\\frac{k}{n}\\right)$。',
        '若 $k$ 从 $1$ 跑到 $n$，直接写成 $\\int_0^1 f(x)\\,\\mathrm{d}x$；若 $k$ 从 $1$ 跑到 $mn$，积分上限就是 $m$！',
      ],
      keyFormula:
        '\\lim_{n \\to \\infty} \\frac{1}{n}\\sum_{k=1}^{mn} f\\left(\\frac{k}{n}\\right) = \\int_0^m f(x)\\,\\mathrm{d}x',
      exampleTitle: '求极限 $\\lim_{n \\to \\infty} \\left(\\frac{1}{n+1} + \\frac{1}{n+2} + \\cdots + \\frac{1}{2n}\\right)$',
      exampleSteps: [
        '提出 $\\frac{1}{n}$：原式 $= \\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{k=1}^n \\frac{1}{1 + \\frac{k}{n}}$。',
        '识别 $f(x) = \\frac{1}{1+x}$，区间为 $[0, 1]$。',
        '化为定积分计算：$\\int_0^1 \\frac{1}{1+x}\\,\\mathrm{d}x = \\Big[\\ln(1+x)\\Big]_0^1 = \\ln 2$。',
      ],
      warning: '如果连乘式 $\\lim_{n\\to\\infty}\\sqrt[n]{\\prod_{k=1}^n u_k}$ 出现，先取自然对数 $\\ln$ 把连乘化为 $\\frac{1}{n}\\sum_{k=1}^n\\ln u_k$，算出定积分 $I$ 后再写回 $e^I$！',
    },
    {
      id: 'tech-5-varlimit-lhop',
      badge: '必杀技 02',
      title: '变限积分极限“先换元清 $x$ $\\to$ 再洛必达”',
      scenario: '形如 $\\lim_{x\\to 0}\\frac{\\int_0^{g(x)} f(t)\\,\\mathrm{d}t}{x^k}$ 或被积函数含 $x$ 的未定式极限（武大期末必考大题）。',
      steps: [
        '先检查被积函数内部是否含有自变量 $x$：若有（如 $(x-t)f(t)$），先拆项提取 $x$ 或换元 $u = x - t$ 将 $x$ 彻底赶到积分限上！',
        '确认分子分母均为 $\\frac{0}{0}$ 型后，对分子使用变限积分求导公式瞬间脱掉积分号。',
        '结合等价无穷小替换化简，得出最终极限值。',
      ],
      keyFormula:
        "\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_0^x (x - t)f(t)\\,\\mathrm{d}t = \\int_0^x f(t)\\,\\mathrm{d}t, \\qquad \\frac{\\mathrm{d}^2}{\\mathrm{d}x^2}\\int_0^x (x - t)f(t)\\,\\mathrm{d}t = f(x)",
      exampleTitle: '【武大 2020-2021 期末真题】计算极限 $\\lim_{x \\to 0} \\frac{\\int_0^{1-\\cos x} e^{-t^2}\\,\\mathrm{d}t}{x(x + \\sin x)}$',
      exampleSteps: [
        '分母等价化简：$x(x + \\sin x) = x^2\\left(1 + \\frac{\\sin x}{x}\\right) \\sim 2x^2$。',
        '原式为 $\\frac{0}{0}$ 型，应用洛必达法则配合变限积分求导：分子导数为 $e^{-(1-\\cos x)^2}\\cdot\\sin x$，分母导数为 $4x$。',
        '取极限：$\\lim_{x\\to 0}\\frac{e^{-(1-\\cos x)^2}\\sin x}{4x} = \\frac{1\\cdot 1}{4} = \\frac{1}{4}$。',
      ],
      warning: '变限积分求导时，**千万别忘了乘以上限的导数 $\\psi\'(x)$**（如本题的 $(1-\\cos x)\' = \\sin x$）！',
    },
    {
      id: 'tech-5-king',
      badge: '必杀技 03',
      title: '对称区间再现“国王法则”一招消元',
      scenario: '计算 $\\int_a^b \\frac{f(x)}{f(x)+f(a+b-x)}\\,\\mathrm{d}x$ 或 $\\int_0^\\pi x f(\\sin x)\\,\\mathrm{d}x$，被积函数完全找不到初等原函数！',
      steps: [
        '设原积分为 $I = \\int_a^b g(x)\\,\\mathrm{d}x$。',
        '作线性代换 $t = a + b - x$，化简后仍把积分变量记回 $x$，得到镜像表达式 $I = \\int_a^b g(a+b-x)\\,\\mathrm{d}x$。',
        '将两式相加得 $2I = \\int_a^b [g(x) + g(a+b-x)]\\,\\mathrm{d}x$，复杂因子瞬间消去或凑成常数 $1$，除以 $2$ 收工！',
      ],
      keyFormula:
        '\\int_a^b \\frac{f(x)}{f(x) + f(a + b - x)}\\,\\mathrm{d}x = \\frac{b - a}{2}',
      exampleTitle: '计算定积分 $\\int_0^{\\frac{\\pi}{2}} \\frac{\\sin^3 x}{\\sin^3 x + \\cos^3 x}\\,\\mathrm{d}x$',
      exampleSteps: [
        '令 $t = \\frac{\\pi}{2} - x$，则 $\\sin x$ 与 $\\cos x$ 互换，得 $I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\cos^3 x}{\\cos^3 x + \\sin^3 x}\\,\\mathrm{d}x$。',
        '两式相加：$2I = \\int_0^{\\frac{\\pi}{2}} \\frac{\\sin^3 x + \\cos^3 x}{\\sin^3 x + \\cos^3 x}\\,\\mathrm{d}x = \\int_0^{\\frac{\\pi}{2}} 1\\,\\mathrm{d}x = \\frac{\\pi}{2}$。',
        '除以 $2$ 得 $I = \\frac{\\pi}{4}$。',
      ],
      warning: '只要看到无初等原函数的定积分，先扫一眼上下限：对称 $[-a, a]$ 看奇偶；$[0, \\frac{\\pi}{2}]$ 或 $[a, b]$ 立刻试国王法则 $t = a+b-x$！',
    },
    {
      id: 'tech-5-element',
      badge: '必杀技 04',
      title: '几何应用“画草图 $\\to$ 选轴向 $\\to$ 写微元”三步曲',
      scenario: '求围成区域面积、绕 $x$ 轴/$y$ 轴/任意直线 $x=c$ 旋转体体积及弧长（武大期末必考 10 分大题）。',
      steps: [
        '第一步【画草图求交点】：准确联立方程解出所有曲线交点，判断谁在上谁在下（或谁在右谁在左）。',
        '第二步【选最省事积分轴】：若竖切需要分段而横切只需一段，果断选 $y$ 作积分变量！',
        '第三步【精准写微元】：绕直线 $y = c$ 旋转时，半径是 $|y - c|$；绕直线 $x = c$ 用柱壳法时，半径是 $|x - c|$！',
      ],
      keyFormula:
        'V_{y=c} = \\pi\\int_a^b \\left|(y_{\\text{外}}-c)^2 - (y_{\\text{内}}-c)^2\\right|\\,\\mathrm{d}x, \\qquad V_{x=c} = 2\\pi\\int_a^b |x - c|\\cdot |y_{\\text{上}} - y_{\\text{下}}|\\,\\mathrm{d}x',
      exampleTitle: '【武大 2019-2020 期末真题】求抛物线 $y = x(2-x)$ 与 $x$ 轴所围图形绕 $x$ 轴旋转的体积',
      exampleSteps: [
        '求交点：令 $y = 0$ 得 $x = 0$ 与 $x = 2$，区间为 $[0, 2]$，图形位于 $x$ 轴上方。',
        '写圆盘微元：$\\mathrm{d}V = \\pi y^2\\,\\mathrm{d}x = \\pi x^2(2-x)^2\\,\\mathrm{d}x = \\pi(4x^2 - 4x^3 + x^4)\\,\\mathrm{d}x$。',
        '积分计算：$V = \\pi\\left[\\frac{4}{3}x^3 - x^4 + \\frac{1}{5}x^5\\right]_0^2 = \\pi\\left(\\frac{32}{3} - 16 + \\frac{32}{5}\\right) = \\frac{16\\pi}{15}$。',
      ],
      warning: '柱壳法 $V_y = 2\\pi\\int_a^b x y\\,\\mathrm{d}x$ 在图形位于 $y$ 轴左侧（$x < 0$）时半径为 $-x = |x|$，切勿积出负体积！',
    },
  ],
  flashcards: [
    {
      id: 'fc-5-1',
      category: '核心公式',
      frontTitle: '华里士（点火）公式口诀与特例',
      frontBody: '直接心算 $\\int_0^{\\frac{\\pi}{2}} \\sin^4 x\\,\\mathrm{d}x$ 与 $\\int_0^{\\frac{\\pi}{2}} \\cos^5 x\\,\\mathrm{d}x$ 的值。',
      backTitle: '$\\frac{3\\pi}{16}$ 与 $\\frac{8}{15}$',
      backBody: '$$I_4 = \\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2} = \\frac{3\\pi}{16}, \\qquad I_5 = \\frac{4}{5}\\cdot\\frac{2}{3}\\cdot 1 = \\frac{8}{15}$$',
      mnemonic: '偶次尾乘 $\\frac{\\pi}{2}$，奇次尾乘 $1$；分子从 $n-1$ 降，分母从 $n$ 降，步长为 $2$！',
    },
    {
      id: 'fc-5-2',
      category: '核心公式',
      frontTitle: '经典卷积型变限积分求导',
      frontBody: '计算 $\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_0^x (x - t)f(t)\\,\\mathrm{d}t$（其中 $f$ 连续）。',
      backTitle: '等于 $\\int_0^x f(t)\\,\\mathrm{d}t$！',
      backBody: '先拆成 $x\\int_0^x f(t)\\,\\mathrm{d}t - \\int_0^x t f(t)\\,\\mathrm{d}t$，再用乘法求导：$1\\cdot\\int_0^x f(t)\\,\\mathrm{d}t + x f(x) - x f(x) = \\int_0^x f(t)\\,\\mathrm{d}t$。再求一次导即为 $f(x)$！',
      mnemonic: '看见 $\\int_0^x (x-t)f(t)\\,\\mathrm{d}t$，一次导消 $(x-t)$，二次导直接露 $f(x)$！',
    },
    {
      id: 'fc-5-3',
      category: '核心公式',
      frontTitle: '周期函数的定积分性质',
      frontBody: '若连续函数 $f(x)$ 以 $T$ 为周期，则 $\\int_a^{a+T} f(x)\\,\\mathrm{d}x$ 与起点 $a$ 有关吗？',
      backTitle: '无关！恒等于 $\\int_0^T f(x)\\,\\mathrm{d}x$',
      backBody: '任意长度为 $1$ 个周期的闭区间上的定积分完全相等；长度为 $nT$ 的区间上的定积分等于 $n\\int_0^T f(x)\\,\\mathrm{d}x$。',
      mnemonic: '周期函数积整周期，区间随便平移结果不变！',
    },
    {
      id: 'fc-5-4',
      category: '高频考点',
      frontTitle: '四分之一圆与半圆面积秒杀定积分',
      frontBody: '不用三角代换，直接用几何意义写出 $\\int_0^a \\sqrt{a^2 - x^2}\\,\\mathrm{d}x$ 与 $\\int_{-a}^a \\sqrt{a^2 - x^2}\\,\\mathrm{d}x$。',
      backTitle: '$\\frac{\\pi a^2}{4}$ 与 $\\frac{\\pi a^2}{2}$',
      backBody: '$y = \\sqrt{a^2 - x^2}$ 是以原点为圆心、半径为 $a$ 的上半圆，在 $[0, a]$ 上为四分之一圆面积 $\\frac{1}{4}\\pi a^2$，在 $[-a, a]$ 上为半圆面积 $\\frac{1}{2}\\pi a^2$。',
      mnemonic: '凡遇 $\\int \\sqrt{a^2-x^2}\\,\\mathrm{d}x$ 在整圆/半圆/四分之一圆上，直接画圆秒出答案！',
    },
    {
      id: 'fc-5-5',
      category: '核心公式',
      frontTitle: '消去因子 $x$ 的三角对称公式',
      frontBody: '计算 $\\int_0^\\pi x f(\\sin x)\\,\\mathrm{d}x$ 的简化公式是什么？',
      backTitle: '等于 $\\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,\\mathrm{d}x$',
      backBody: '令 $t = \\pi - x$ 得 $I = \\int_0^\\pi (\\pi - t)f(\\sin t)\\,\\mathrm{d}t = \\pi\\int_0^\\pi f(\\sin x)\\,\\mathrm{d}x - I$，移项除以 $2$ 即得。',
      mnemonic: '区间 $[0, \\pi]$ 遇 $x\\cdot f(\\sin x)$，直接把 $x$ 换成区间中点 $\\frac{\\pi}{2}$！',
    },
    {
      id: 'fc-5-6',
      category: '核心公式',
      frontTitle: '极坐标面积与弧长双公式对比',
      frontBody: '写出极坐标曲线 $r = r(\\theta) \\;(\\alpha \\le \\theta \\le \\beta)$ 的面积公式与弧长公式。',
      backTitle: '面积用 $\\frac{1}{2}r^2$，弧长用 $\\sqrt{r^2 + (r\')^2}$',
      backBody: '$$S = \\frac{1}{2}\\int_\\alpha^\\beta r^2(\\theta)\\,\\mathrm{d}\\theta, \\qquad s = \\int_\\alpha^\\beta \\sqrt{r^2(\\theta) + \\left(r\'(\\theta)\\right)^2}\\,\\mathrm{d}\\theta$$',
      mnemonic: '面积是扇形 $\\frac{1}{2}r^2\\mathrm{d}\\theta$，弧长是径向 $\\mathrm{d}r$ 与切向 $r\\mathrm{d}\\theta$ 的勾股定理！',
    },
    {
      id: 'fc-5-7',
      category: '易错反例',
      frontTitle: '定积分换元可以不换限吗？',
      frontBody: '做定积分换元 $x = \\varphi(t)$ 时，如果原上下限为 $a, b$，新上下限为 $\\alpha, \\beta$，有哪些注意事项？',
      backTitle: '换元必换限，且只需 $\\varphi(\\alpha)=a, \\varphi(\\beta)=b$，无需单调也可（若 $\\varphi\'$ 连续）',
      backBody: '只要 $\\varphi(t)$ 在以 $\\alpha, \\beta$ 为端点的区间上有连续导数，且值域不超出 $f$ 的定义域，直接替换上下限即可，**绝不可还原后忘换限或换限后又重复还原**！',
      mnemonic: '口诀：换元必换限，换限不还原！',
    },
    {
      id: 'fc-5-8',
      category: '概念辨析',
      frontTitle: '积分中值定理的 $\\xi$ 在开区间还是闭区间？',
      frontBody: '若 $f(x) \\in C[a, b]$，积分中值定理保证的 $\\xi$ 满足 $\\int_a^b f(x)\\,\\mathrm{d}x = f(\\xi)(b-a)$，能不能强化成 $\\xi \\in (a, b)$？',
      backTitle: '可以！实际上必存在 $\\xi \\in (a, b)$',
      backBody: '对变限积分 $F(x) = \\int_a^x f(t)\\,\\mathrm{d}t$ 在 $[a, b]$ 上直接应用拉格朗日中值定理，立得 $\\exists \\xi \\in (a, b)$ 使得 $F(b) - F(a) = F\'(\\xi)(b-a) = f(\\xi)(b-a)$！',
      mnemonic: '教材写 $[a, b]$ 稳妥，拉格朗日一证就能加强到开区间 $(a, b)$！',
    },
    {
      id: 'fc-5-9',
      category: '高频考点',
      frontTitle: '绕 $y$ 轴旋转体体积的柱壳法优势',
      frontBody: '求由 $y = \\sin x \\;(0 \\le x \\le \\pi)$ 与 $x$ 轴围成的图形绕 $y$ 轴旋转的体积，为什么柱壳法远胜圆盘法？',
      backTitle: '因为无需反解 $x = \\arcsin y$，直接 $V_y = 2\\pi\\int_0^\\pi x\\sin x\\,\\mathrm{d}x$',
      backBody: '用分部积分一算得 $V_y = 2\\pi\\left([-x\\cos x]_0^\\pi + \\int_0^\\pi \\cos x\\,\\mathrm{d}x\\right) = 2\\pi^2$！',
      mnemonic: '绕 $y$ 轴旋转却给 $y=f(x)$ 时，柱壳法 $2\\pi\\int xy\\,\\mathrm{d}x$ 一步到位！',
    },
    {
      id: 'fc-5-10',
      category: '核心公式',
      frontTitle: '已知平行截面面积求立体体积',
      frontBody: '若立体夹在 $x = a$ 与 $x = b$ 之间，且垂直于 $x$ 轴的截面面积函数为 $A(x)$，立体体积如何计算？',
      backTitle: '$V = \\int_a^b A(x)\\,\\mathrm{d}x$',
      backBody: '切下一片厚 $\\mathrm{d}x$ 的薄片，体积微元 $\\mathrm{d}V = A(x)\\,\\mathrm{d}x$，积分即得总体积。圆盘法就是 $A(x) = \\pi [f(x)]^2$ 的特例！',
      mnemonic: '切片积分公式：截面面积沿着坐标轴积一遍！',
    },
  ],
  quests: [
    {
      id: 'quest-5-1',
      levelNumber: 1,
      title: '定积分性质快闪营',
      subtitle: '奇偶对称、几何意义与点火公式',
      difficulty: '入门',
      description: '不走弯路硬算原函数，用对称性、几何意义和点火公式 10 秒出答案！',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'q5-1-1',
          prompt: '定积分 $\\int_{-1}^{1} \\left(x^3\\cos x + \\sqrt{1 - x^2}\\right)\\,\\mathrm{d}x$ 的值为：',
          options: ['$\\frac{\\pi}{2}$', '$\\pi$', '$0$', '$\\frac{\\pi}{4}$'],
          correctIndex: 0,
          explanation:
            '$x^3\\cos x$ 是奇函数，在对称区间 $[-1, 1]$ 上积分为 $0$；$\\int_{-1}^1\\sqrt{1-x^2}\\,\\mathrm{d}x$ 表示单位上半圆面积 $\\frac{\\pi}{2}$，相加得 $\\frac{\\pi}{2}$。',
          keyPoint: '对称区间奇偶性 + 半圆几何意义',
        },
        {
          id: 'q5-1-2',
          prompt: '计算定积分 $\\int_0^{\\frac{\\pi}{2}} \\sin^5 x\\,\\mathrm{d}x$ 的值为：',
          options: ['$\\frac{3\\pi}{16}$', '$\\frac{8}{15}$', '$\\frac{4}{15}$', '$\\frac{16}{15}$'],
          correctIndex: 1,
          explanation:
            '直接套用点火公式（$n=5$ 为奇数）：$I_5 = \\frac{4}{5}\\cdot\\frac{2}{3}\\cdot 1 = \\frac{8}{15}$。',
          keyPoint: '华里士（点火）公式',
        },
        {
          id: 'q5-1-3',
          prompt: '利用定积分定义计算极限 $\\lim_{n \\to \\infty} \\frac{1}{n}\\left(\\sqrt{1 + \\frac{1}{n}} + \\sqrt{1 + \\frac{2}{n}} + \\cdots + \\sqrt{1 + \\frac{n}{n}}\\right)$ 的值为：',
          options: [
            '$\\frac{2}{3}\\left(2\\sqrt{2} + 1\\right)$',
            '$\\sqrt{2} - 1$',
            '$\\frac{2}{3}\\left(2\\sqrt{2} - 1\\right)$',
            '$\\frac{4\\sqrt{2}}{3}$',
          ],
          correctIndex: 2,
          explanation:
            '由定积分定义，原式 $= \\int_0^1 \\sqrt{1+x}\\,\\mathrm{d}x = \\left[\\frac{2}{3}(1+x)^{\\frac{3}{2}}\\right]_0^1 = \\frac{2}{3}(2\\sqrt{2} - 1)$。',
          keyPoint: '定积分定义求极限',
        },
        {
          id: 'q5-1-4',
          prompt: '计算定积分 $\\int_0^{\\frac{\\pi}{2}} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,\\mathrm{d}x$ 的值为：',
          options: ['$\\frac{\\pi}{2}$', '$1$', '$\\frac{\\pi}{8}$', '$\\frac{\\pi}{4}$'],
          correctIndex: 3,
          explanation:
            '用区间再现 $t = \\frac{\\pi}{2} - x$ 得 $I = \\int_0^{\\frac{\\pi}{2}}\\frac{\\sqrt{\\cos x}}{\\sqrt{\\cos x}+\\sqrt{\\sin x}}\\,\\mathrm{d}x$，两式相加 $2I = \\int_0^{\\frac{\\pi}{2}}1\\,\\mathrm{d}x = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$。',
          keyPoint: '区间再现（国王法则）',
        },
      ],
    },
    {
      id: 'quest-5-2',
      levelNumber: 2,
      title: '变限积分实验室',
      subtitle: '变限求导、卷积拆项与换元分部实战',
      difficulty: '进阶',
      description: '熟练驾驭变限积分求导公式及其与洛必达法则的完美联动。',
      badgeColor: 'blue',
      questions: [
        {
          id: 'q5-2-1',
          prompt: '设 $F(x) = \\int_{x}^{x^2} \\frac{\\sin t}{t}\\,\\mathrm{d}t \\;(x > 0)$，则 $F\'(x)$ 等于：',
          options: [
            '$\\frac{2\\sin(x^2) - \\sin x}{x}$',
            '$\\frac{\\sin(x^2) - \\sin x}{x}$',
            '$\\frac{2\\sin(x^2)}{x^2} - \\frac{\\sin x}{x}$',
            '$\\frac{\\sin(x^2)}{x^2} - \\frac{\\sin x}{x}$',
          ],
          correctIndex: 0,
          explanation:
            "$F'(x) = \\frac{\\sin(x^2)}{x^2}\\cdot(2x) - \\frac{\\sin x}{x}\\cdot 1 = \\frac{2\\sin(x^2) - \\sin x}{x}$。",
          keyPoint: '上下限均为函数的变限积分求导',
        },
        {
          id: 'q5-2-2',
          prompt: '计算极限 $\\lim_{x \\to 0} \\frac{\\int_0^{x^2} \\ln(1 + t)\\,\\mathrm{d}t}{x^4}$ 的值为：',
          options: ['$1$', '$\\frac{1}{2}$', '$\\frac{1}{4}$', '$2$'],
          correctIndex: 1,
          explanation:
            '属于 $\\frac{0}{0}$ 型，洛必达法则配合变限求导：原式 $= \\lim_{x\\to 0}\\frac{\\ln(1+x^2)\\cdot 2x}{4x^3} = \\lim_{x\\to 0}\\frac{x^2\\cdot 2x}{4x^3} = \\frac{1}{2}$。',
          keyPoint: '变限积分 + 洛必达法则',
        },
        {
          id: 'q5-2-3',
          prompt: '【武大 2018-2019 期末真题】设 $f(x) = \\int_1^{x^2} e^{-t^2}\\,\\mathrm{d}t$，计算定积分 $\\int_0^1 x f(x)\\,\\mathrm{d}x$ 的结果为：',
          options: [
            '$\\frac{1}{2}\\left(1 - e^{-1}\\right)$',
            '$\\frac{1}{4}\\left(1 - e^{-1}\\right)$',
            '$\\frac{1}{4}\\left(e^{-1} - 1\\right)$',
            '$\\frac{1}{2}\\left(e^{-1} - 1\\right)$',
          ],
          correctIndex: 2,
          explanation:
            "先分部积分：$\\int_0^1 f(x)\\,\\mathrm{d}\\left(\\frac{1}{2}x^2\\right) = \\left[\\frac{1}{2}x^2 f(x)\\right]_0^1 - \\frac{1}{2}\\int_0^1 x^2 f'(x)\\,\\mathrm{d}x$。注意 $f(1) = \\int_1^1 e^{-t^2}\\,\\mathrm{d}t = 0$，故边界项为 $0$！又 $f'(x) = 2x e^{-x^4}$，于是原式 $= -\\int_0^1 x^3 e^{-x^4}\\,\\mathrm{d}x = \\frac{1}{4}\\Big[e^{-x^4}\\Big]_0^1 = \\frac{1}{4}(e^{-1} - 1)$！",
          keyPoint: '变限积分被积函数的分部积分巧算',
        },
        {
          id: 'q5-2-4',
          prompt: '计算定积分 $\\int_0^\\pi \\frac{x\\sin x}{1 + \\cos^2 x}\\,\\mathrm{d}x$ 的值为：',
          options: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi^2}{2}$', '$\\pi^2$', '$\\frac{\\pi^2}{4}$'],
          correctIndex: 3,
          explanation:
            '用对称消 $x$ 公式：原式 $= \\frac{\\pi}{2}\\int_0^\\pi \\frac{\\sin x}{1+\\cos^2 x}\\,\\mathrm{d}x = -\\frac{\\pi}{2}\\Big[\\arctan(\\cos x)\\Big]_0^\\pi = -\\frac{\\pi}{2}\\left(-\\frac{\\pi}{4} - \\frac{\\pi}{4}\\right) = \\frac{\\pi^2}{4}$。',
          keyPoint: '消 $x$ 公式 + 凑微分计算',
        },
      ],
    },
    {
      id: 'quest-5-3',
      levelNumber: 3,
      title: '几何微元 Boss 殿堂',
      subtitle: '面积、旋转体体积、弧长与积分不等式',
      difficulty: 'Boss',
      description: '拿下武大期末必考的几何应用计算大题与积分中值压轴题！',
      badgeColor: 'rose',
      questions: [
        {
          id: 'q5-3-1',
          prompt: '由抛物线 $y = x^2$ 与直线 $y = x$ 所围成的平面图形面积为：',
          options: ['$\\frac{1}{6}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{1}{12}$'],
          correctIndex: 0,
          explanation:
            '交点 $x = 0$ 与 $x = 1$，在 $[0, 1]$ 上 $x \\ge x^2$，故 $S = \\int_0^1 (x - x^2)\\,\\mathrm{d}x = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$。',
          keyPoint: '直角坐标平面面积',
        },
        {
          id: 'q5-3-2',
          prompt: '由心形线 $r = a(1 + \\cos\\theta) \\;(a > 0)$ 所围成的全平面图形的面积为：',
          options: ['$\\pi a^2$', '$\\frac{3}{2}\\pi a^2$', '$2\\pi a^2$', '$\\frac{3}{4}\\pi a^2$'],
          correctIndex: 1,
          explanation:
            '由对称性 $S = 2\\cdot\\frac{1}{2}\\int_0^\\pi a^2(1+\\cos\\theta)^2\\,\\mathrm{d}\\theta = a^2\\int_0^\\pi(1 + 2\\cos\\theta + \\cos^2\\theta)\\,\\mathrm{d}\\theta = a^2\\left(\\pi + 0 + \\frac{\\pi}{2}\\right) = \\frac{3}{2}\\pi a^2$。',
          keyPoint: '极坐标心形线面积',
        },
        {
          id: 'q5-3-3',
          prompt: '【武大 2020-2021 期末真题改编】由 $y = e^x,\\; y = \\ln x,\\; x = 1,\\; x = 2$ 围成的图形面积为：',
          options: [
            '$e^2 - e - 2\\ln 2$',
            '$e^2 - e + 2\\ln 2 - 1$',
            '$e^2 - e - 2\\ln 2 + 1$',
            '$e^2 - e - \\ln 2 + 1$',
          ],
          correctIndex: 2,
          explanation:
            '在 $[1, 2]$ 上 $e^x > \\ln x$，故 $S = \\int_1^2 (e^x - \\ln x)\\,\\mathrm{d}x = \\Big[e^x - (x\\ln x - x)\\Big]_1^2 = (e^2 - 2\\ln 2 + 2) - (e - 0 + 1) = e^2 - e - 2\\ln 2 + 1$。',
          keyPoint: '指数与对数围成区域面积',
        },
        {
          id: 'q5-3-4',
          prompt: '曲线 $y = \\frac{2}{3}x^{\\frac{3}{2}}$ 在区间 $[0, 3]$ 上的一段弧长为：',
          options: ['$\\frac{16}{3}$', '$4$', '$\\frac{10}{3}$', '$\\frac{14}{3}$'],
          correctIndex: 3,
          explanation:
            "$y' = x^{\\frac{1}{2}}$，故 $\\sqrt{1 + (y')^2} = \\sqrt{1 + x}$。弧长 $s = \\int_0^3 \\sqrt{1+x}\\,\\mathrm{d}x = \\left[\\frac{2}{3}(1+x)^{\\frac{3}{2}}\\right]_0^3 = \\frac{2}{3}(8 - 1) = \\frac{14}{3}$。",
          keyPoint: '直角坐标曲线弧长公式',
        },
      ],
    },
  ],
}

// ============================================================
// 第 6 章：反常积分
// ============================================================
export const CH6_CONTENT: ChapterContentData = {
  id: 6,
  code: '第 6 章',
  title: '反常积分',
  subtitle: '无穷区间、无界瑕点与敛散性判别标尺',
  keyFormula: '\\int_a^{+\\infty} f(x)\\,\\mathrm{d}x = \\lim_{b \\to +\\infty} \\int_a^b f(x)\\,\\mathrm{d}x',
  sections: [
    { code: '全部', title: '全部 3 节' },
    { code: '6.1', title: '无穷区间上的反常积分' },
    { code: '6.2', title: '无界函数的反常积分（瑕积分）' },
    { code: '6.3', title: '反常积分的敛散性判别法' },
  ],
  knowledge: [
    {
      id: 'k-6-1-inf',
      section: '6.1',
      sectionTitle: '第1节 无穷区间上的反常积分',
      title: '无穷限反常积分的定义与双侧无穷拆分原则',
      tag: '核心定义',
      summary:
        '在无穷区间 $[a, +\\infty)$ 上，定义反常积分为定积分的极限 $\\lim_{b\\to+\\infty}\\int_a^b f(x)\\,\\mathrm{d}x$；若极限存在（有限）则称**收敛**，否则称**发散**。对于双侧无穷积分 $\\int_{-\\infty}^{+\\infty} f(x)\\,\\mathrm{d}x$，必须拆成 $\\int_{-\\infty}^c + \\int_c^{+\\infty}$ 且**两部分同时收敛**才算收敛！',
      formula:
        '\\int_{-\\infty}^{+\\infty} f(x)\\,\\mathrm{d}x = \\lim_{a\\to -\\infty}\\int_a^c f(x)\\,\\mathrm{d}x + \\lim_{b\\to +\\infty}\\int_c^b f(x)\\,\\mathrm{d}x',
      intuition:
        '即使底边延伸到无穷远，只要曲线衰减得足够快（像越拉越细的针尖），总面积依然可以收敛为一个有限的数字！',
      pitfall:
        '双侧反常积分**绝对不能**用对称极限 $\\lim_{A\\to+\\infty}\\int_{-A}^A f(x)\\,\\mathrm{d}x$ 代替！例如 $\\int_{-\\infty}^{+\\infty} x\\,\\mathrm{d}x$ 是发散的，而不是 $0$（对称极限只能求柯西主值）！',
    },
    {
      id: 'k-6-2-singular',
      section: '6.2',
      sectionTitle: '第2节 无界函数的反常积分（瑕积分）',
      title: '无界函数瑕积分的定义与内部瑕点拆分',
      tag: '核心定义',
      summary:
        '若函数在点 $c$ 的附近无界（即 $\\lim_{x\\to c} f(x) = \\infty$），称 $c$ 为**瑕点**。若左端点 $a$ 为瑕点，则定义为 $\\lim_{\\varepsilon\\to 0^+}\\int_{a+\\varepsilon}^b f(x)\\,\\mathrm{d}x$。若瑕点 $c$ 藏在区间内部 $(a, b)$ 中，必须拆为 $\\int_a^c + \\int_c^b$ 且**两者均收敛**才收敛！',
      formula:
        '\\int_a^b f(x)\\,\\mathrm{d}x = \\lim_{\\varepsilon_1 \\to 0^+} \\int_a^{c-\\varepsilon_1} f(x)\\,\\mathrm{d}x + \\lim_{\\varepsilon_2 \\to 0^+} \\int_{c+\\varepsilon_2}^b f(x)\\,\\mathrm{d}x',
      intuition:
        '就像一根无限高但越来越窄的尖塔，如果宽度收缩得比高度攀升更快（如 $\\frac{1}{\\sqrt{x}}$ 在 $0$ 附近），它的面积依然可以是有限值！',
      pitfall:
        '遇到任何表面像普通定积分的式子，**先扫一眼区间内部有无分母为零的隐藏瑕点**！如 $\\int_{-1}^1\\frac{\\mathrm{d}x}{x}$ 在 $x=0$ 有瑕点，它是发散的，绝不能按奇函数对称性写 $0$！',
    },
    {
      id: 'k-6-3-p-test',
      section: '6.3',
      sectionTitle: '第3节 反常积分的敛散性判别法',
      title: '两类 $p$-积分敛散性黄金标尺（大收小散 vs 小收大散）',
      tag: '高频考点',
      summary:
        '这是反常积分敛散判别的总司令部，务必烂熟于心：**无穷远看 $p > 1$ 收敛（大收小散）；有限瑕点看 $p < 1$ 收敛（小收大散）**。两者刚好相反，临界点 $p = 1$ 永远发散！',
      formula:
        '\\int_a^{+\\infty} \\frac{\\mathrm{d}x}{x^p} \\; (a>0)\\; \\begin{cases} \\text{收敛}, & p > 1 \\\\ \\text{发散}, & p \\le 1 \\end{cases} \\qquad \\int_a^b \\frac{\\mathrm{d}x}{(x - a)^p} \\; \\begin{cases} \\text{收敛}, & p < 1 \\\\ \\text{发散}, & p \\ge 1 \\end{cases}',
      intuition:
        '在无穷远处，指数 $p$ 越大衰减越快，所以 $p > 1$ 收敛；在瑕点 $0$ 附近，指数 $p$ 越小爆炸越温和，所以 $p < 1$ 收敛！',
      pitfall:
        '注意对数修正标尺：$\\int_2^{+\\infty} \\frac{\\mathrm{d}x}{x(\\ln x)^q}$ 与 $\\int_0^{\\frac{1}{2}} \\frac{\\mathrm{d}x}{x|\\ln x|^q}$ 都是在 **$q > 1$ 时收敛、$q \\le 1$ 时发散**！',
    },
    {
      id: 'k-6-3-comp',
      section: '6.3',
      sectionTitle: '第3节 反常积分的敛散性判别法',
      title: '非负函数比较判别法与极限比较判别法',
      tag: '高频考点',
      summary:
        '设 $0 \\le f(x) \\le g(x)$：大的收敛推出小的收敛，小的发散推出大的发散。实战中最常用**极限比较法**：在无穷远找等价主部 $f(x) \\sim \\frac{c}{x^p}$，或在瑕点 $a$ 处找等价主部 $f(x) \\sim \\frac{c}{(x-a)^p}$，直接读出阶数 $p$ 判定敛散！',
      formula:
        '\\lim_{x \\to +\\infty} x^p f(x) = c \\in (0, +\\infty) \\implies \\int_a^{+\\infty} f(x)\\,\\mathrm{d}x \\text{ 与 } \\int_a^{+\\infty}\\frac{\\mathrm{d}x}{x^p} \\text{ 同敛散}',
      intuition:
        '反常积分的敛散性只取决于“在无穷远或瑕点附近尾巴的衰减/爆炸阶数”，中间有限光滑段完全不影响敛散性！',
      pitfall:
        '比较判别法和极限比较法的前提是被积函数在尾巴上**保号（非负）**！若被积函数变号振荡（如 $\\frac{\\sin x}{x}$），不能直接套用比较判别法！',
    },
    {
      id: 'k-6-3-abs',
      section: '6.3',
      sectionTitle: '第3节 反常积分的敛散性判别法',
      title: '绝对收敛与条件收敛（含狄利克雷积分简介）',
      tag: '选学拔高',
      summary:
        '若 $\\int_a^{+\\infty} |f(x)|\\,\\mathrm{d}x$ 收敛，则原积分必收敛，称为**绝对收敛**；若原积分收敛但加绝对值后发散，称为**条件收敛**。经典例子：$\\int_1^{+\\infty}\\frac{\\sin x}{x^p}\\,\\mathrm{d}x$ 当 $p > 1$ 绝对收敛，当 $0 < p \\le 1$ 条件收敛。',
      formula:
        '\\int_a^{+\\infty} |f(x)|\\,\\mathrm{d}x \\text{ 收敛} \\implies \\int_a^{+\\infty} f(x)\\,\\mathrm{d}x \\text{ 收敛（绝对收敛）}',
      intuition:
        '绝对收敛是“不靠正负抵消就能压住面积”，条件收敛则是靠正负波峰波谷彼此抵消才勉强收敛（如 $\\int_0^{+\\infty}\\frac{\\sin x}{x}\\,\\mathrm{d}x = \\frac{\\pi}{2}$）。',
      pitfall:
        '验证 $\\int_1^{+\\infty}\\frac{\\sin x}{x}\\,\\mathrm{d}x$ 收敛时，最巧妙的一招是对它做一次**分部积分**：$\\int_1^b \\frac{\\sin x}{x}\\,\\mathrm{d}x = \\left[-\\frac{\\cos x}{x}\\right]_1^b - \\int_1^b \\frac{\\cos x}{x^2}\\,\\mathrm{d}x$，右端瞬间变成绝对收敛的 $p=2$ 积分！',
    },
    {
      id: 'k-6-3-gamma',
      section: '6.3',
      sectionTitle: '第3节 反常积分的敛散性判别法',
      title: '伽马（Gamma）函数与常见反常积分恒等式',
      tag: '重要公式',
      summary:
        '伽马函数定义为 $\\Gamma(s) = \\int_0^{+\\infty} x^{s-1} e^{-x}\\,\\mathrm{d}x \\;(s > 0)$，它是阶乘向实数的光滑延拓：满足递推关系 $\\Gamma(s+1) = s\\Gamma(s)$，对正整数有 $\\Gamma(n+1) = n!$，且 $\\Gamma\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}$。',
      formula:
        '\\Gamma(s) = \\int_0^{+\\infty} x^{s-1} e^{-x}\\,\\mathrm{d}x \\;(s > 0), \\qquad \\Gamma(n+1) = n!, \\qquad \\int_0^{+\\infty} e^{-x^2}\\,\\mathrm{d}x = \\frac{\\sqrt{\\pi}}{2}',
      intuition:
        '记住 $\\int_0^{+\\infty} x^n e^{-x}\\,\\mathrm{d}x = n!$ 后，任何含 $x^n e^{-ax}$ 的无穷积分都能直接一步口算！',
      pitfall:
        '套用 $\\int_0^{+\\infty} x^n e^{-ax}\\,\\mathrm{d}x = \\frac{n!}{a^{n+1}} \\;(a > 0)$ 时，别忘了分母是 $a^{n+1}$ 而不是 $a^n$（换元 $t = ax$ 会多出一个 $\\frac{1}{a}$ 因子）！',
    },
  ],
  techniques: [
    {
      id: 'tech-6-split-singular',
      badge: '必杀技 01',
      title: '反常积分“先查瑕点再计算”防坑指南',
      scenario: '计算任何定积分或反常积分，尤其是积分区间两端或内部含分母零点、对数零点时。',
      steps: [
        '先扫全区间 $[a, b]$：检查端点和内部是否存在让被积函数趋于 $\\infty$ 的瑕点，以及是否含 $\\pm\\infty$ 限。',
        '若既有瑕点又有无穷限（如 $\\int_0^{+\\infty}$），以中间正常点（如 $1$）拆成两段，**必须两段各自收敛**才能相加！',
        '求出原函数 $F(x)$ 后，对每个反常端点严格用单侧极限 $\\lim F(x)$ 计算，严禁把无穷直接代数相减！',
      ],
      keyFormula:
        '\\int_0^{+\\infty} f(x)\\,\\mathrm{d}x = \\int_0^1 f(x)\\,\\mathrm{d}x + \\int_1^{+\\infty} f(x)\\,\\mathrm{d}x',
      exampleTitle: '【武大 2021-2022 期末真题】计算反常积分 $\\int_0^1 x\\ln x\\,\\mathrm{d}x$',
      exampleSteps: [
        '识别瑕点：$x = 0^+$ 时 $\\ln x \\to -\\infty$（虽然 $x\\ln x \\to 0$ 可补充定义连续，仍按瑕积分极限严谨写出）。',
        '分部积分求原函数：$\\int x\\ln x\\,\\mathrm{d}x = \\frac{1}{2}x^2\\ln x - \\frac{1}{4}x^2 + C$。',
        '代入上下限并求极限：$\\lim_{\\varepsilon\\to 0^+}\\left[\\frac{1}{2}x^2\\ln x - \\frac{1}{4}x^2\\right]_\\varepsilon^1 = \\left(0 - \\frac{1}{4}\\right) - \\lim_{\\varepsilon\\to 0^+}\\left(\\frac{1}{2}\\varepsilon^2\\ln\\varepsilon - \\frac{1}{4}\\varepsilon^2\\right) = -\\frac{1}{4}$。',
      ],
      warning: '只要拆分后的**任何一段发散**，整个反常积分立即判定为发散，千万别把 $+\\infty$ 和 $-\\infty$ 凑在一起互相抵消！',
    },
    {
      id: 'tech-6-p-equiv',
      badge: '必杀技 02',
      title: '等价主部“一秒判敛散”法',
      scenario: '选择题或解答题判定复杂反常积分的收敛性，或求使反常积分收敛的参数 $p$ 取值范围。',
      steps: [
        '先拆开所有反常点（例如 $\\int_0^{+\\infty}$ 拆为 $0$ 附近瑕点段和 $+\\infty$ 远端段，两个条件取**交集**！）。',
        '在无穷远 $x \\to +\\infty$ 处“抓大头”留最高次幂，化为 $\\frac{C}{x^p}$，要求 $p > 1$。',
        '在有限瑕点 $x \\to a$ 处用等价无穷小“抓小头”留最低次幂，化为 $\\frac{C}{(x-a)^q}$，要求 $q < 1$。',
      ],
      keyFormula:
        '\\text{远端 } x\\to +\\infty \\text{ 抓大头要 } p > 1; \\qquad \\text{瑕点 } x\\to a \\text{ 抓小头要 } q < 1',
      exampleTitle: '确定参数 $p$ 的范围，使反常积分 $\\int_0^{+\\infty} \\frac{\\mathrm{d}x}{x^p(1 + x)}$ 收敛',
      exampleSteps: [
        '拆分为 $\\int_0^1 + \\int_1^{+\\infty}$ 两段，必须同时收敛。',
        '在 $x \\to 0^+$ 处：$1 + x \\to 1$，被积函数 $\\sim \\frac{1}{x^p}$，由瑕积分 $p$-判别法需 $p < 1$。',
        '在 $x \\to +\\infty$ 处：被积函数 $\\sim \\frac{1}{x^{p+1}}$，由无穷限 $p$-判别法需 $p + 1 > 1 \\implies p > 0$。取交集得 $0 < p < 1$！',
      ],
      warning: '指数衰减 $e^{-ax} \\;(a>0)$ 强于任何幂函数 $x^k$，幂函数 $x^\\alpha \\;(\\alpha>0)$ 强于任何对数 $(\\ln x)^m$！',
    },
    {
      id: 'tech-6-sub-limit',
      badge: '必杀技 03',
      title: '反常积分“凑微分/换元同步改限”秒算术',
      scenario: '计算武大期末真题中的无穷限有理函数、复合函数或根式反常积分。',
      steps: [
        '优先观察分子是不是分母内部函数 $u(x)$ 的导数（如武大 2020-2021 真题含 $f\'(x)$ 与 $f(x)$）。',
        '直接换元 $u = f(x)$，并同步算出 $x = a$ 与 $x \\to +\\infty$ 时对应的 $u$ 的极限值作为新上下限！',
        '把原反常积分转化为最简单的标准有理/三角反常积分，配方直接得 $\\arctan$ 或 $\\ln$ 极限。',
      ],
      keyFormula:
        '\\int_0^{+\\infty} \\frac{f\'(x)}{g(f(x))}\\,\\mathrm{d}x = \\int_{f(0)}^{\\lim_{x\\to+\\infty}f(x)} \\frac{\\mathrm{d}u}{g(u)}',
      exampleTitle: '【武大 2020-2021 期末真题】设 $f(x)=\\ln(1+x^2)$，计算 $\\int_0^{+\\infty} \\frac{f\'(x)}{[f(x)]^2 + 2f(x) + 5}\\,\\mathrm{d}x$',
      exampleSteps: [
        '令 $u = f(x) = \\ln(1+x^2)$，则 $\\mathrm{d}u = f\'(x)\\,\\mathrm{d}x$。',
        '同步换限：当 $x = 0$ 时 $u = 0$；当 $x \\to +\\infty$ 时 $u \\to +\\infty$。',
        '原式 $= \\int_0^{+\\infty} \\frac{\\mathrm{d}u}{(u+1)^2 + 4} = \\left[\\frac{1}{2}\\arctan\\frac{u+1}{2}\\right]_0^{+\\infty} = \\frac{1}{2}\\left(\\frac{\\pi}{2} - \\arctan\\frac{1}{2}\\right)$。',
      ],
      warning: '如果换元后 $u = f(x)$ 趋向一个**有限数**，原本的无穷限反常积分甚至会直接变成一道普通定积分！',
    },
    {
      id: 'tech-6-invert',
      badge: '必杀技 04',
      title: '无穷积分的倒代换 $x = \\frac{1}{t}$ 巧算术',
      scenario: '计算 $\\int_0^{+\\infty} \\frac{g(x)}{1+x^2}\\,\\mathrm{d}x$ 或 $\\int_0^{+\\infty} \\frac{\\ln x}{1+x^2}\\,\\mathrm{d}x$ 等关于倒数对称的反常积分。',
      steps: [
        '作倒代换 $x = \\frac{1}{t}$，则 $\\mathrm{d}x = -\\frac{1}{t^2}\\,\\mathrm{d}t$，区间 $(0, +\\infty)$ 映回 $(+\\infty, 0)$，交换上下限消去负号！',
        '观察新被积函数与原被积函数的对称关系（如 $\\ln\\frac{1}{t} = -\\ln t$）。',
        '若出现 $I = -I$ 则直接得 $I = 0$；若分母一致则两式相加消去复杂项！',
      ],
      keyFormula:
        '\\int_0^{+\\infty} f(x)\\,\\mathrm{d}x = \\int_0^{+\\infty} \\frac{1}{t^2} f\\left(\\frac{1}{t}\\right)\\,\\mathrm{d}t',
      exampleTitle: '计算反常积分 $I = \\int_0^{+\\infty} \\frac{\\ln x}{1 + x^2}\\,\\mathrm{d}x$',
      exampleSteps: [
        '先检验收敛性：$x\\to 0^+$ 时 $|\\ln x|$ 比 $x^{-\\frac{1}{2}}$ 弱故收敛；$x\\to+\\infty$ 时 $\\frac{\\ln x}{1+x^2} \\ll x^{-\\frac{3}{2}}$ 故收敛。',
        '作倒代换 $x = \\frac{1}{t}$：$I = \\int_{+\\infty}^0 \\frac{-\\ln t}{1 + t^{-2}}\\left(-\\frac{\\mathrm{d}t}{t^2}\\right) = -\\int_0^{+\\infty} \\frac{\\ln t}{t^2 + 1}\\,\\mathrm{d}t = -I$。',
        '由 $I = -I$ 且 $I$ 收敛，立得 $I = 0$！',
      ],
      warning: '使用 $I = -I \\implies I = 0$ 之前，**必须先验证反常积分 $I$ 收敛**！发散积分（如 $\\int_0^{+\\infty}\\frac{\\ln x}{x}\\,\\mathrm{d}x$）不能移项相减！',
    },
  ],
  flashcards: [
    {
      id: 'fc-6-1',
      category: '高频考点',
      frontTitle: '无穷限与瑕积分 $p$-判别法口诀',
      frontBody: '分别说出 $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^p}$ 与 $\\int_0^1\\frac{\\mathrm{d}x}{x^p}$ 收敛的充要条件。',
      backTitle: '无穷大收（$p > 1$），瑕点小收（$p < 1$）',
      backBody: '① 无穷区间 $\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^p}$：$p > 1$ 收敛，$p \\le 1$ 发散；② 有限瑕点 $\\int_0^1\\frac{\\mathrm{d}x}{x^p}$：$p < 1$ 收敛，$p \\ge 1$ 发散。',
      mnemonic: '口诀：远大近小，等于 $1$ 永远跑掉（发散）！',
    },
    {
      id: 'fc-6-2',
      category: '易错反例',
      frontTitle: '$\\int_{-1}^{1} \\frac{\\mathrm{d}x}{x^2}$ 与 $\\int_{-1}^{1} \\frac{\\mathrm{d}x}{x}$ 的结果是？',
      frontBody: '用奇偶性说 $\\int_{-1}^1 \\frac{\\mathrm{d}x}{x} = 0$，或者用牛顿–莱布尼茨公式算 $\\int_{-1}^1\\frac{\\mathrm{d}x}{x^2} = -2$，错在哪？',
      backTitle: '两者均发散！（$x = 0$ 是内部瑕点）',
      backBody: '必须从 $x=0$ 拆成 $\\int_{-1}^0 + \\int_0^1$。因 $\\int_0^1\\frac{\\mathrm{d}x}{x}$ ($p=1$) 与 $\\int_0^1\\frac{\\mathrm{d}x}{x^2}$ ($p=2$) 均发散，原积分都发散！',
      mnemonic: '看见跨零负幂次，立刻拉响瑕点警报！',
    },
    {
      id: 'fc-6-3',
      category: '核心公式',
      frontTitle: '标准无穷积分 $\\int_0^{+\\infty} \\frac{\\mathrm{d}x}{1+x^2}$ 与 $\\int_{-\\infty}^{+\\infty} \\frac{\\mathrm{d}x}{1+x^2}$',
      frontBody: '直接写出这两个经典反常积分的值。',
      backTitle: '$\\frac{\\pi}{2}$ 与 $\\pi$',
      backBody: '$$\\int_0^{+\\infty}\\frac{\\mathrm{d}x}{1+x^2} = \\Big[\\arctan x\\Big]_0^{+\\infty} = \\frac{\\pi}{2}, \\qquad \\int_{-\\infty}^{+\\infty}\\frac{\\mathrm{d}x}{1+x^2} = \\frac{\\pi}{2} - \\left(-\\frac{\\pi}{2}\\right) = \\pi$$',
      mnemonic: '记住 $\\arctan(+\\infty) = \\frac{\\pi}{2}$，$\\arctan(-\\infty) = -\\frac{\\pi}{2}$！',
    },
    {
      id: 'fc-6-4',
      category: '核心公式',
      frontTitle: '含指数衰减的常用反常积分公式',
      frontBody: '设 $a > 0$，写出 $\\int_0^{+\\infty} e^{-ax}\\,\\mathrm{d}x$ 与 $\\int_0^{+\\infty} x^n e^{-ax}\\,\\mathrm{d}x \\;(n\\in\\mathbb{N})$ 的值。',
      backTitle: '$\\frac{1}{a}$ 与 $\\frac{n!}{a^{n+1}}$',
      backBody: '$$\\int_0^{+\\infty} e^{-ax}\\,\\mathrm{d}x = \\frac{1}{a}, \\qquad \\int_0^{+\\infty} x^n e^{-ax}\\,\\mathrm{d}x = \\frac{n!}{a^{n+1}} \\quad (a > 0)$$',
      mnemonic: '拉普拉斯变换与概率指数分布的共同老祖宗！',
    },
    {
      id: 'fc-6-5',
      category: '核心公式',
      frontTitle: '无界根式瑕积分 $\\int_0^1 \\frac{\\mathrm{d}x}{\\sqrt{1-x^2}}$ 与 $\\int_0^1 \\frac{\\mathrm{d}x}{\\sqrt{x}}$',
      frontBody: '计算这两个最常见的收敛瑕积分。',
      backTitle: '$\\frac{\\pi}{2}$ 与 $2$',
      backBody: '$$\\int_0^1\\frac{\\mathrm{d}x}{\\sqrt{1-x^2}} = \\Big[\\arcsin x\\Big]_0^1 = \\frac{\\pi}{2}, \\qquad \\int_0^1\\frac{\\mathrm{d}x}{\\sqrt{x}} = \\Big[2\\sqrt{x}\\Big]_0^1 = 2$$',
      mnemonic: '两者在瑕点处均等价于 $p = \\frac{1}{2} < 1$，故收敛！',
    },
    {
      id: 'fc-6-6',
      category: '高频考点',
      frontTitle: '带对数因子的临界 $p=1$ 反常积分判别',
      frontBody: '判定 $\\int_2^{+\\infty} \\frac{\\mathrm{d}x}{x(\\ln x)^q}$ 的敛散性。',
      backTitle: '$q > 1$ 收敛，$q \\le 1$ 发散',
      backBody: '凑微分 $u = \\ln x$ 后，原积分化为 $\\int_{\\ln 2}^{+\\infty}\\frac{\\mathrm{d}u}{u^q}$，立刻回归标准无穷限 $p$-积分判别法！',
      mnemonic: '遇到 $\\frac{\\mathrm{d}x}{x(\\ln x)^q}$，凑 $\\mathrm{d}(\\ln x)$ 一秒现原形！',
    },
    {
      id: 'fc-6-7',
      category: '概念辨析',
      frontTitle: '反常积分收敛一定推出被积函数趋于 $0$ 吗？',
      frontBody: '若反常积分 $\\int_0^{+\\infty} f(x)\\,\\mathrm{d}x$ 收敛，是否一定有 $\\lim_{x\\to+\\infty} f(x) = 0$？',
      backTitle: '不一定！（区别于正项级数！）',
      backBody: '可以构造一系列高度恒为 $1$、但底座宽度呈 $\\frac{1}{2^n}$ 急剧缩窄的三角形尖峰，总面积 $\\sum \\frac{1}{2^{n+1}}$ 收敛，但 $\\lim_{x\\to+\\infty}f(x)$ 根本不存在！（不过若该极限**存在**，则必为 $0$）。',
      mnemonic: '反常积分收敛推不出极限为 $0$，因为允许“瘦高尖刺”无限变细！',
    },
    {
      id: 'fc-6-8',
      category: '核心公式',
      frontTitle: '伽马函数的三大核心性质',
      frontBody: '写出 $\\Gamma(s+1)$ 递推式、$\\Gamma(n+1)$ 与 $\\Gamma\\left(\\frac{1}{2}\\right)$。',
      backTitle: '递推降阶、整数阶乘、半整数出 $\\sqrt{\\pi}$',
      backBody: '$$\\Gamma(s+1) = s\\Gamma(s), \\qquad \\Gamma(n+1) = n!, \\qquad \\Gamma\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}$$ 推论：$\\Gamma\\left(\\frac{3}{2}\\right) = \\frac{1}{2}\\sqrt{\\pi}$。',
      mnemonic: '分部积分一次即证 $\\Gamma(s+1) = s\\Gamma(s)$！',
    },
    {
      id: 'fc-6-9',
      category: '易错反例',
      frontTitle: '全区间 $\\int_0^{+\\infty} \\frac{\\mathrm{d}x}{x^p}$ 有可能收敛吗？',
      frontBody: '是否存在某个实数 $p$，使得反常积分 $\\int_0^{+\\infty} \\frac{\\mathrm{d}x}{x^p}$ 收敛？',
      backTitle: '不存在！对任何实数 $p$ 均发散',
      backBody: '拆为 $\\int_0^1 + \\int_1^{+\\infty}$：前者收敛要求 $p < 1$，后者收敛要求 $p > 1$，交集为空集，故无论 $p$ 取何值都必然有一段发散！',
      mnemonic: '想要两头都收，必须在 $0$ 附近和 $+\\infty$ 处具有不同的幂次（如 $\\frac{1}{x^p(1+x)}$）！',
    },
    {
      id: 'fc-6-10',
      category: '高频考点',
      frontTitle: '判断 $\\int_0^1 \\ln x\\,\\mathrm{d}x$ 的敛散性与数值',
      frontBody: '瑕积分 $\\int_0^1 \\ln x\\,\\mathrm{d}x$ 收敛还是发散？若收敛，值是多少？',
      backTitle: '收敛，且值为 $-1$',
      backBody: '原函数为 $x\\ln x - x$，在 $x\\to 0^+$ 时 $x\\ln x \\to 0$，故 $\\lim_{\\varepsilon\\to 0^+}[x\\ln x - x]_\\varepsilon^1 = (0 - 1) - 0 = -1$。',
      mnemonic: '对数奇点比任何 $x^{-\\alpha} \\;(\\alpha>0)$ 都温和，故 $\\int_0^1 (\\ln x)^n\\,\\mathrm{d}x$ 全收敛！',
    },
  ],
  quests: [
    {
      id: 'quest-6-1',
      levelNumber: 1,
      title: '无穷积分起航港',
      subtitle: '基本无穷限反常积分计算与对称陷阱',
      difficulty: '入门',
      description: '掌握无穷限反常积分的标准计算流程，避开双侧发散误区。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'q6-1-1',
          prompt: '计算反常积分 $\\int_0^{+\\infty} x e^{-x}\\,\\mathrm{d}x$ 的值为：',
          options: ['$1$', '$0$', '$2$', '$\\frac{1}{2}$'],
          correctIndex: 0,
          explanation:
            '分部积分或直接套用 $\\Gamma(2) = 1! = 1$：$\\Big[-x e^{-x} - e^{-x}\\Big]_0^{+\\infty} = 0 - (-1) = 1$。',
          keyPoint: '指数幂乘积无穷积分与 Gamma 函数',
        },
        {
          id: 'q6-1-2',
          prompt: '【武大 2018-2019 期末真题改编】计算反常积分 $\\int_1^{+\\infty} \\frac{\\mathrm{d}x}{x^2 + 1}$ 的值为：',
          options: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{4}$', '$\\frac{3\\pi}{4}$', '发散'],
          correctIndex: 1,
          explanation:
            '$\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^2+1} = \\Big[\\arctan x\\Big]_1^{+\\infty} = \\frac{\\pi}{2} - \\frac{\\pi}{4} = \\frac{\\pi}{4}$。',
          keyPoint: '无穷限有理函数积分',
        },
        {
          id: 'q6-1-3',
          prompt: '关于双侧反常积分 $\\int_{-\\infty}^{+\\infty} \\frac{x}{1 + x^2}\\,\\mathrm{d}x$ 的说法，**正确**的是：',
          options: [
            '由奇函数对称性，收敛且等于 $0$',
            '收敛且等于 $\\ln 2$',
            '发散',
            '条件收敛于 $0$',
          ],
          correctIndex: 2,
          explanation:
            '必须拆为 $\\int_{-\\infty}^0 + \\int_0^{+\\infty}$。其中 $\\int_0^{+\\infty}\\frac{x}{1+x^2}\\,\\mathrm{d}x = \\left[\\frac{1}{2}\\ln(1+x^2)\\right]_0^{+\\infty} = +\\infty$ 发散，故整个双侧积分发散！',
          keyPoint: '双侧反常积分严禁乱用奇偶对称',
        },
        {
          id: 'q6-1-4',
          prompt: '计算反常积分 $\\int_e^{+\\infty} \\frac{\\mathrm{d}x}{x(\\ln x)^2}$ 的值为：',
          options: ['$e$', '$\\frac{1}{e}$', '发散', '$1$'],
          correctIndex: 3,
          explanation:
            '凑微分 $\\mathrm{d}(\\ln x) = \\frac{\\mathrm{d}x}{x}$，原式 $= \\int_1^{+\\infty} \\frac{\\mathrm{d}u}{u^2} = \\left[-\\frac{1}{u}\\right]_1^{+\\infty} = 0 - (-1) = 1$。',
          keyPoint: '凑微分计算对数型无穷积分',
        },
      ],
    },
    {
      id: 'quest-6-2',
      levelNumber: 2,
      title: '瑕点扫雷场',
      subtitle: '无界函数瑕积分计算与隐藏瑕点识别',
      difficulty: '进阶',
      description: '练就火眼金睛，第一时间识破区间端点和内部的无界瑕点！',
      badgeColor: 'blue',
      questions: [
        {
          id: 'q6-2-1',
          prompt: '【武大 2021-2022 期末真题】计算反常积分 $\\int_0^1 x\\ln x\\,\\mathrm{d}x$ 的值为：',
          options: ['$-\\frac{1}{4}$', '$-\\frac{1}{2}$', '$-1$', '发散'],
          correctIndex: 0,
          explanation:
            '分部积分得原函数 $\\frac{1}{2}x^2\\ln x - \\frac{1}{4}x^2$，在 $x\\to 0^+$ 时 $x^2\\ln x \\to 0$，代入上下限得 $\\left(0 - \\frac{1}{4}\\right) - 0 = -\\frac{1}{4}$。',
          keyPoint: '含对数瑕积分与分部积分',
        },
        {
          id: 'q6-2-2',
          prompt: '计算瑕积分 $\\int_{-1}^{1} \\frac{\\mathrm{d}x}{\\sqrt[3]{x^2}}$ 的值为：',
          options: ['发散', '$6$', '$3$', '$0$'],
          correctIndex: 1,
          explanation:
            '$x=0$ 为内部瑕点，且被积函数为偶函数、指数 $p = \\frac{2}{3} < 1$ 收敛！拆成两段由对称性得 $2\\int_0^1 x^{-\\frac{2}{3}}\\,\\mathrm{d}x = 2\\Big[3x^{\\frac{1}{3}}\\Big]_0^1 = 6$。',
          keyPoint: '内部瑕点收敛判别与计算',
        },
        {
          id: 'q6-2-3',
          prompt: '瑕积分 $\\int_0^2 \\frac{\\mathrm{d}x}{(x - 1)^2}$ 的敛散性与值为：',
          options: ['收敛于 $-2$', '收敛于 $2$', '发散', '收敛于 $0$'],
          correctIndex: 2,
          explanation:
            '$x = 1$ 是内部瑕点，且 $(x-1)^{-2}$ 的指数 $p = 2 \\ge 1$，故在 $x = 1$ 两侧均发散！绝不可盲用牛顿–莱布尼茨公式算出 $-2$。',
          keyPoint: '内部瑕点发散防伪积分陷阱',
        },
        {
          id: 'q6-2-4',
          prompt: '计算瑕积分 $\\int_0^1 \\frac{\\mathrm{d}x}{\\sqrt{x(1 - x)}}$ 的值为：',
          options: ['$\\frac{\\pi}{2}$', '$2$', '$\\frac{\\pi}{4}$', '$\\pi$'],
          correctIndex: 3,
          explanation:
            '配方 $x(1-x) = \\frac{1}{4} - \\left(x - \\frac{1}{2}\\right)^2$，故原式 $= \\int_0^1 \\frac{\\mathrm{d}(x-\\frac{1}{2})}{\\sqrt{\\frac{1}{4}-(x-\\frac{1}{2})^2}} = \\left[\\arcsin(2x-1)\\right]_0^1 = \\frac{\\pi}{2} - \\left(-\\frac{\\pi}{2}\\right) = \\pi$。',
          keyPoint: '双端点瑕积分与配方代换',
        },
      ],
    },
    {
      id: 'quest-6-3',
      levelNumber: 3,
      title: '敛散判别 Boss 殿堂',
      subtitle: '含参敛散范围、比较判别与混合反常积分',
      difficulty: 'Boss',
      description: '精通远端与瑕点双线判别，攻克反常积分含参压轴难题！',
      badgeColor: 'rose',
      questions: [
        {
          id: 'q6-3-1',
          prompt: '下列反常积分中，**收敛**的是：',
          options: [
            '$\\int_1^{+\\infty} \\frac{\\mathrm{d}x}{x\\sqrt{1 + x}}$',
            '$\\int_1^{+\\infty} \\frac{\\mathrm{d}x}{\\sqrt{1 + x^2}}$',
            '$\\int_0^1 \\frac{\\mathrm{d}x}{x\\sqrt{1 + x}}$',
            '$\\int_2^{+\\infty} \\frac{\\mathrm{d}x}{x\\ln x}$',
          ],
          correctIndex: 0,
          explanation:
            'A 项当 $x\\to+\\infty$ 时 $\\frac{1}{x\\sqrt{1+x}} \\sim \\frac{1}{x^{\\frac{3}{2}}}$，$p=\\frac{3}{2} > 1$ 收敛！B 项 $\\sim \\frac{1}{x}$ 发散；C 项在 $0^+$ 处 $\\sim \\frac{1}{x}$ 发散；D 项原函数 $\\ln(\\ln x) \\to +\\infty$ 发散。',
          keyPoint: '极限比较法快速判别敛散',
        },
        {
          id: 'q6-3-2',
          prompt: '使反常积分 $\\int_0^{+\\infty} \\frac{\\mathrm{d}x}{x^p(1 + x^2)}$ 收敛的实数 $p$ 的取值范围是：',
          options: ['$p > 0$', '$-1 < p < 1$', '$0 < p < 1$', '$p < 1$'],
          correctIndex: 1,
          explanation:
            '拆为 $\\int_0^1 + \\int_1^{+\\infty}$：① $x\\to 0^+$ 时被积函数 $\\sim \\frac{1}{x^p}$，收敛需 $p < 1$；② $x\\to+\\infty$ 时被积函数 $\\sim \\frac{1}{x^{p+2}}$，收敛需 $p + 2 > 1 \\implies p > -1$。综合得 $-1 < p < 1$！',
          keyPoint: '双反常点含参敛散区间',
        },
        {
          id: 'q6-3-3',
          prompt: '使瑕积分 $\\int_0^1 \\frac{\\ln(1 + x)}{x^p}\\,\\mathrm{d}x$ 收敛的 $p$ 的取值范围是：',
          options: ['$p < 1$', '$p > 2$', '$p < 2$', '$1 < p < 2$'],
          correctIndex: 2,
          explanation:
            '仅在 $x = 0^+$ 可能出现瑕点。当 $x \\to 0^+$ 时，$\\ln(1+x) \\sim x$，故被积函数 $\\sim \\frac{x}{x^p} = \\frac{1}{x^{p-1}}$。由瑕积分 $p$-判别法需 $p - 1 < 1 \\implies p < 2$！',
          keyPoint: '等价无穷小与瑕积分收敛参数',
        },
        {
          id: 'q6-3-4',
          prompt: '【武大 2018-2019 期末真题】计算反常积分 $\\int_1^{+\\infty} \\frac{\\mathrm{d}x}{x^2\\sqrt{1 + x^2}}$ 的值为：',
          options: ['$\\sqrt{2}$', '$1$', '$\\frac{\\sqrt{2}}{2}$', '$\\sqrt{2} - 1$'],
          correctIndex: 3,
          explanation:
            '作倒代换 $x = \\frac{1}{t} \\;(t \\in (0, 1])$：$\\mathrm{d}x = -\\frac{\\mathrm{d}t}{t^2}$，原式 $= \\int_0^1 \\frac{t\\,\\mathrm{d}t}{\\sqrt{1 + t^2}} = \\Big[\\sqrt{1+t^2}\\Big]_0^1 = \\sqrt{2} - 1$！',
          keyPoint: '倒代换巧算无穷根式反常积分',
        },
      ],
    },
  ],
}

// ============================================================
// 第 7 章：微分方程
// ============================================================
export const CH7_CONTENT: ChapterContentData = {
  id: 7,
  code: '第 7 章',
  title: '微分方程',
  subtitle: '一阶经典解法、可降阶方程与高阶常系数线性方程',
  keyFormula: "y'' + py' + qy = f(x)",
  sections: [
    { code: '全部', title: '全部 6 节' },
    { code: '7.1', title: '微分方程的基本概念' },
    { code: '7.2', title: '可分离变量与齐次方程' },
    { code: '7.3', title: '一阶线性与伯努利方程' },
    { code: '7.4', title: '可降阶的高阶微分方程' },
    { code: '7.5', title: '线性微分方程解的结构' },
    { code: '7.6', title: '常系数线性微分方程' },
  ],
  knowledge: [
    {
      id: 'k-7-1-concept',
      section: '7.1',
      sectionTitle: '第1节 微分方程的基本概念',
      title: '微分方程的阶、通解、特解与初值问题',
      tag: '核心定义',
      summary:
        '方程中未知函数导数的最高阶数称为方程的**阶**。$n$ 阶微分方程的通解中必须含有 **$n$ 个相互独立的任意常数** $C_1, C_2, \\dots, C_n$；代入初始条件确定全部任意常数后得到的解称为**特解**。',
      formula:
        'F\\left(x, y, y\', \\dots, y^{(n)}\\right) = 0, \\qquad y|_{x=x_0} = y_0,\\; y\'|_{x=x_0} = y\'_0',
      intuition:
        '微分方程告诉你“物体在每个位置的运动规律（斜率/加速度）”，通解是满足该规律的整族轨迹，而初始条件决定了你究竟从哪一点出发、从而锁定唯一轨迹！',
      pitfall:
        '任意常数个数虽然等于 $n$，但如果它们能合并成一个（如 $C_1 e^{x+C_2} = C e^x$），就不算独立任意常数！',
    },
    {
      id: 'k-7-2-sep-hom',
      section: '7.2',
      sectionTitle: '第2节 可分离变量与齐次方程',
      title: '可分离变量方程与一阶齐次微分方程',
      tag: '高频考点',
      summary:
        '可分离变量方程 $g(y)\\,\\mathrm{d}y = f(x)\\,\\mathrm{d}x$ 两边直接积分即得通解。形如 $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\varphi\\left(\\frac{y}{x}\\right)$ 的**齐次方程**，令 $u = \\frac{y}{x}$（即 $y = ux,\\; y\' = u + xu\'$），立刻化为关于 $u$ 与 $x$ 的可分离变量方程！',
      formula:
        'y = ux \\implies \\frac{\\mathrm{d}y}{\\mathrm{d}x} = u + x\\frac{\\mathrm{d}u}{\\mathrm{d}x} = \\varphi(u) \\implies \\frac{\\mathrm{d}u}{\\varphi(u) - u} = \\frac{\\mathrm{d}x}{x}',
      intuition:
        '齐次方程中分子分母每一项的 $(x, y)$ 次数完全一致，除以 $x$ 的最高次幂后只剩比值 $\\frac{y}{x}$，换元 $u = \\frac{y}{x}$ 就能瞬间拆散 $x$ 和 $u$！',
      pitfall:
        '分离变量除以 $h(y)$ 或 $\\varphi(u)-u$ 时，别忘了顺手检验分母为零的**常数解**（如 $y = 0$ 或 $u = c$）是否已被通解包含！',
    },
    {
      id: 'k-7-3-linear-bern',
      section: '7.3',
      sectionTitle: '第3节 一阶线性与伯努利方程',
      title: '一阶线性微分方程通解公式与伯努利方程',
      tag: '高频考点',
      summary:
        '一阶线性方程 $y\' + P(x)y = Q(x)$ 可用常数变易法或积分因子 $\\mu(x) = e^{\\int P(x)\\,\\mathrm{d}x}$ 导出必背通解公式。伯努利方程 $y\' + P(x)y = Q(x)y^n \\;(n \\ne 0, 1)$ 两边同除以 $y^n$ 并令 $z = y^{1-n}$ 即化为一阶线性方程！',
      formula:
        'y = e^{-\\int P(x)\\,\\mathrm{d}x}\\left(\\int Q(x)e^{\\int P(x)\\,\\mathrm{d}x}\\,\\mathrm{d}x + C\\right)',
      intuition:
        '通解公式本质是乘上积分因子 $e^{\\int P(x)\\,\\mathrm{d}x}$ 后，方程左边恰好完美凑成一个导数 $\\left(y\\cdot e^{\\int P(x)\\,\\mathrm{d}x}\\right)\'$！',
      pitfall:
        '套公式前务必把 $y\'$ 的系数**化为 $1$**，且把 $P(x)y$ 移到等号左边看清正负号！此外，有时把 $x$ 看作 $y$ 的函数（改写 $\\frac{\\mathrm{d}x}{\\mathrm{d}y} + P(y)x = Q(y)$）瞬间变成一阶线性方程！',
    },
    {
      id: 'k-7-4-reducible',
      section: '7.4',
      sectionTitle: '第4节 可降阶的高阶微分方程',
      title: '三类可降阶高阶微分方程（缺 $y$ 型与缺 $x$ 型）',
      tag: '高频考点',
      summary:
        '① $y^{(n)} = f(x)$：直接连续积分 $n$ 次；② **缺 $y$ 型** $y\'\' = f(x, y\')$：令 $p = y\'$，则 $y\'\' = p\'(x)$，降为一阶；③ **缺 $x$ 型** $y\'\' = f(y, y\')$：令 $p = y\'$，把 $p$ 看作 $y$ 的函数，则 $y\'\' = \\frac{\\mathrm{d}p}{\\mathrm{d}x} = p\\frac{\\mathrm{d}p}{\\mathrm{d}y}$，降为一阶！',
      formula:
        "\\text{缺 } y \\text{ 型：} p = y',\\; y'' = \\frac{\\mathrm{d}p}{\\mathrm{d}x}; \\qquad \\text{缺 } x \\text{ 型：} p = y',\\; y'' = p\\frac{\\mathrm{d}p}{\\mathrm{d}y}",
      intuition:
        '缺 $y$ 型眼里只有 $x$ 和斜率 $p$，所以把 $p$ 当 $x$ 的函数；缺 $x$ 型眼里只有 $y$ 和斜率 $p$，所以把 $p$ 当 $y$ 的函数，链式法则自然导出 $p\\frac{\\mathrm{d}p}{\\mathrm{d}y}$！',
      pitfall:
        '可降阶方程做完第一次积分求出 $p = y\'$ 时，**千万别忘了补上第一个任意常数 $C_1$**，再做第二次积分得出 $C_2$（二阶方程必须有两个常数！）。',
    },
    {
      id: 'k-7-5-structure',
      section: '7.5',
      sectionTitle: '第5节 线性微分方程解的结构',
      title: '二阶及高阶线性微分方程解的叠加原理',
      tag: '核心定理',
      summary:
        '① 齐次方程通解为 $n$ 个线性无关特解的线性组合 $Y = C_1 y_1 + \\cdots + C_n y_n$；② **非齐次通解 $=$ 对应齐次通解 $+$ 非齐次一个特解**（$y = Y + y^*$）；③ 两个非齐次特解之差必是齐次方程的解；④ 右端项之和的特解等于各自特解之和（叠加原理）。',
      formula:
        'y_{\\text{非齐通}} = Y_{\\text{齐通}} + y^*_{\\text{非齐特}}, \\qquad y_1^* - y_2^* \\text{ 是对应齐次方程的解}',
      intuition:
        '线性微分方程就像声音在空气中传播：任意两个声波（齐次解）可以自由叠加，而外来强迫振动（非齐次特解）则直接叠加在自由振动之上！',
      pitfall:
        '考题常给你二阶非齐次方程的 **3 个特解** $y_1, y_2, y_3$ 让你写通解：立即取两个差 $y_2 - y_1$ 和 $y_3 - y_1$（若线性无关）作为齐次通解基，通解即为 $C_1(y_2-y_1) + C_2(y_3-y_1) + y_1$！',
    },
    {
      id: 'k-7-6-hom-const',
      section: '7.6',
      sectionTitle: '第6节 常系数线性微分方程',
      title: '二阶及高阶常系数齐次线性方程的特征根法',
      tag: '高频考点',
      summary:
        '写出特征方程 $r^n + a_1 r^{n-1} + \\cdots + a_n = 0$，按根的类型直接对应通解项：① 单实根 $r$ 对应 $C e^{rx}$；② $k$ 重实根 $r$ 对应 $(C_1 + C_2 x + \\cdots + C_k x^{k-1})e^{rx}$；③ 一对共轭单复根 $\\alpha \\pm i\\beta$ 对应 $e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$。',
      formula:
        'r = \\alpha \\pm i\\beta \\implies y = e^{\\alpha x}\\left(C_1\\cos\\beta x + C_2\\sin\\beta x\\right)',
      intuition:
        '因为指数函数 $e^{rx}$ 求导只是乘上常数 $r$，把 $y = e^{rx}$ 代入常系数微分方程就直接把微积分问题降维成了初中一元多项式求根！',
      pitfall:
        '武大期末高频高阶题（如 $y^{(4)} - 6y\'\'\' + 13y\'\' = 0$）：特征方程 $r^4 - 6r^3 + 13r^2 = r^2(r^2-6r+13) = 0$，**千万别漏掉重根 $r = 0$（二重）对应的 $C_1 + C_2 x$**！',
    },
    {
      id: 'k-7-6-nonhom-const',
      section: '7.6',
      sectionTitle: '第6节 常系数线性微分方程',
      title: '常系数非齐次线性方程特解待定系数法',
      tag: '高频考点',
      summary:
        '针对两类标准自由项：① $f(x) = P_m(x)e^{\\lambda x}$：设 $y^* = x^k Q_m(x)e^{\\lambda x}$，其中 $k$ 为 $\\lambda$ 是特征方程根的**重数**（不是根则 $k=0$）；② $f(x) = e^{\\alpha x}[P_l(x)\\cos\\beta x + P_n(x)\\sin\\beta x]$：设 $y^* = x^k e^{\\alpha x}[R_m(x)\\cos\\beta x + S_m(x)\\sin\\beta x]$，$m=\\max\\{l,n\\}$，$k$ 为 $\\alpha \\pm i\\beta$ 作为特征根的重数！',
      formula:
        'y^* = x^k Q_m(x) e^{\\lambda x} \\quad \\text{或} \\quad y^* = x^k e^{\\alpha x}\\left[R_m(x)\\cos\\beta x + S_m(x)\\sin\\beta x\\right]',
      intuition:
        '当外界驱动频率 $\\lambda$（或 $\\alpha\\pm i\\beta$）恰好撞上系统的固有特征根时，会发生“共振”，振幅不再是纯指数，而要乘上 $x^k$ 才能避开被齐次通解吸收！',
      pitfall:
        '三大必防细节：① 即使右端只有 $\\cos\\beta x$ 没有 $\\sin\\beta x$，设特解时 **$\\cos\\beta x$ 和 $\\sin\\beta x$ 必须成对出现**；② 多项式 $Q_m(x)$ 必须设满从 $x^m$ 到常数项的**完整 $m$ 次多项式**；③ 若右端是两类自由项之和（如 $e^{3x} + \\cos 2x$），按叠加原理**分别设特解再相加**！',
    },
  ],
  techniques: [
    {
      id: 'tech-7-first-order-tree',
      badge: '必杀技 01',
      title: '一阶微分方程“四步识别决策树”',
      scenario: '拿到任意一道陌生一阶微分方程，5 秒内精准归类选对解法，绝不瞎凑。',
      steps: [
        '第一看【可分离变量】：能否直接拆成 $f(x)\\,\\mathrm{d}x = g(y)\\,\\mathrm{d}y$？能则直接积分。',
        '第二看【齐次型】：每一项的 $x, y$ 总次数是否完全相同（如 $xy\' = y + \\sqrt{x^2-y^2}$）？是则令 $y = ux$。',
        '第三看【一阶线性/伯努利】：关于 $y, y\'$ 是否一次线性？若是 $y\'+Py=Qy^n$ 用伯努利；若关于 $y$ 非线性但关于 $x, x\'$ 是一次线性，立刻翻转求 $\\frac{\\mathrm{d}x}{\\mathrm{d}y}$！',
        '第四看【凑全微分】：如 $y\\,\\mathrm{d}x + x\\,\\mathrm{d}y = \\mathrm{d}(xy)$、$\\frac{x\\,\\mathrm{d}y - y\\,\\mathrm{d}x}{x^2} = \\mathrm{d}\\left(\\frac{y}{x}\\right)$。',
      ],
      keyFormula:
        '\\mathrm{d}(xy) = y\\,\\mathrm{d}x + x\\,\\mathrm{d}y, \\qquad \\mathrm{d}\\left(\\frac{y}{x}\\right) = \\frac{x\\,\\mathrm{d}y - y\\,\\mathrm{d}x}{x^2}, \\qquad \\mathrm{d}\\left(\\arctan\\frac{y}{x}\\right) = \\frac{x\\,\\mathrm{d}y - y\\,\\mathrm{d}x}{x^2 + y^2}',
      exampleTitle: '【武大 2021-2022 期末真题】求微分方程 $xy\' = y + \\sqrt{x^2 - y^2} \\;(x > 0)$ 的通解',
      exampleSteps: [
        '观察次数：$xy\'$、$y$、$\\sqrt{x^2-y^2}$ 全是 $1$ 次齐次！两端除以 $x > 0$ 得 $y\' = \\frac{y}{x} + \\sqrt{1 - \\left(\\frac{y}{x}\\right)^2}$。',
        '令 $u = \\frac{y}{x}$，则 $u + xu\' = u + \\sqrt{1 - u^2} \\implies \\frac{\\mathrm{d}u}{\\sqrt{1-u^2}} = \\frac{\\mathrm{d}x}{x}$。',
        '两端积分得 $\\arcsin u = \\ln x + C$，回代 $u = \\frac{y}{x}$ 得通解 $y = x\\sin(\\ln x + C)$（或 $\\arcsin\\frac{y}{x} = \\ln x + C$）。',
      ],
      warning: '除 $x$ 进平方根时注意题目给的 $x > 0$ 条件；若未给符号，$\\sqrt{x^2} = |x|$ 需分正负讨论！',
    },
    {
      id: 'tech-7-nonhom-template',
      badge: '必杀技 02',
      title: '高阶常系数非齐次特解“三核对”满分模板',
      scenario: '武大期末几乎年年必考 10 分大题：（1）求高阶齐次通解；（2）写出非齐次特解的待定形式！',
      steps: [
        '第一步【分解特征方程】：彻底求出所有特征根及各自重数（特别注意提取公因式 $r^k$ 得到的 $0$ 根！）。',
        '第二步【按叠加原理拆自由项】：把右端 $f(x)$ 拆成若干独立标准项 $f_1(x) + f_2(x)$，逐项配对！',
        '第三步【核对共振重数 $k$】：对每一项提取 $\\lambda$（或 $\\alpha \\pm i\\beta$），对照特征根列表数出重数 $k$，乘上 $x^k$ 再乘满次多项式，最后相加即得总特解形式！',
      ],
      keyFormula:
        'y^{(4)} - 6y\'\'\' + 13y\'\' = e^{3x} + \\cos 2x \\implies r = 0, 0, 3 \\pm 2i',
      exampleTitle: '【武大 2021-2022 期末真题】写出 $y^{(4)} - 6y\'\'\' + 13y\'\' = e^{3x} + \\cos 2x$ 的特解形式',
      exampleSteps: [
        '特征方程 $r^4 - 6r^3 + 13r^2 = r^2(r^2 - 6r + 13) = 0$，根为 $r_1 = r_2 = 0$，$r_{3,4} = 3 \\pm 2i$。',
        '对自由项 $f_1(x) = e^{3x}$：$\\lambda = 3$ 不是特征根（注意特征根是 $3\\pm 2i$ 不是纯实数 $3$！），故 $k=0$，设 $y_1^* = A e^{3x}$。',
        '对自由项 $f_2(x) = \\cos 2x$：$\\alpha \\pm i\\beta = \\pm 2i$ 不是特征根，故 $k=0$，设 $y_2^* = B\\cos 2x + C\\sin 2x$。总特解形式为 $y^* = A e^{3x} + B\\cos 2x + C\\sin 2x$！',
      ],
      warning: '最容易掉坑的题眼：$3$ 与 $3 \\pm 2i$ 不同，$\\pm 2i$ 与 $3 \\pm 2i$ 也不同！只有复数实部和虚部**完全一致**才算撞上特征根！',
    },
    {
      id: 'tech-7-integral-eq',
      badge: '必杀技 03',
      title: '积分方程转微分方程“求导造方程 + 归零找初值”',
      scenario: '题目给出含未知函数 $f(x)$ 与变限积分 $\\int_a^x g(t, f(t))\\,\\mathrm{d}t$ 的等式，要求解出 $f(x)$（武大期末经典压轴）。',
      steps: [
        '第一步【代下限求初值】：立即令 $x = a$（使积分上下限重合归零），直接读出初始条件 $f(a) = c$！',
        '第二步【两边求导造方程】：等式两边对 $x$ 求导脱掉积分号（若有 $(x-t)$ 需先拆开，求导两次），得到微分方程！',
        '第三步【解初值问题】：解出微分方程通解，代入第一步的初值确定常数 $C$，得出唯一的 $f(x)$！',
      ],
      keyFormula:
        'f(x) - 2\\int_0^x t f(t)\\,\\mathrm{d}t = e^{x^2} \\implies \\begin{cases} f\'(x) - 2x f(x) = 2x e^{x^2} \\\\ f(0) = 1 \\end{cases}',
      exampleTitle: '【武大 2019-2020 期末真题】设可微函数 $f(x)$ 满足 $f(x) - 2\\int_0^x t f(t)\\,\\mathrm{d}t = e^{x^2}$，求 $f(x)$',
      exampleSteps: [
        '令 $x = 0$ 得初值：$f(0) - 0 = e^0 = 1 \\implies f(0) = 1$。',
        '两边对 $x$ 求导得一阶线性微分方程：$f\'(x) - 2x f(x) = 2x e^{x^2}$。',
        '乘积分因子 $e^{-x^2}$ 得 $\\left(e^{-x^2}f(x)\\right)\' = 2x \\implies e^{-x^2}f(x) = x^2 + C$。代入 $f(0) = 1$ 得 $C = 1$，故 $f(x) = (x^2 + 1)e^{x^2}$！',
      ],
      warning: '千万别忘了第一步令 $x = a$ 找隐含初值！否则求出的结果会多出一个多余的任意常数 $C$ 被扣分！',
    },
    {
      id: 'tech-7-reverse-ode',
      badge: '必杀技 04',
      title: '已知特解反推通解与原微分方程',
      scenario: '如武大 2019-2020 真题：已知非齐次方程 $y\'\' - 4y\' + 5y = f(x)$ 有一个特解 $y^* = e^x$，求通解（根本没告诉你 $f(x)$！）。',
      steps: [
        '不要试图先算 $f(x)$ 再重新解一遍非齐次特解——题目已经把最难的 $y^*$ 白送给你了！',
        '直接忽略右端 $f(x)$，解对应的齐次方程特征方程求出齐次通解 $Y$。',
        '立刻利用结构定理写出总通解 $y = Y + y^*$，30 秒拿满分！',
      ],
      keyFormula:
        'y_{\\text{通解}} = Y_{\\text{齐次通解}} + y^*_{\\text{已知特解}}',
      exampleTitle: '【武大 2019-2020 期末真题】已知 $y\'\' - 4y\' + 5y = f(x)$ 有特解 $y^* = e^x$，求该方程的通解',
      exampleSteps: [
        '对应齐次方程 $y\'\' - 4y\' + 5y = 0$ 的特征方程为 $r^2 - 4r + 5 = 0$。',
        '解得一对共轭复根 $r = 2 \\pm i$，故齐次通解 $Y = e^{2x}(C_1\\cos x + C_2\\sin x)$。',
        '由线性方程解的结构，原方程通解为 $y = e^{2x}(C_1\\cos x + C_2\\sin x) + e^x$。',
      ],
      warning: '如果题目反过来给你几个特解让你求微分方程，先由线性无关的齐次解读出全部特征根，反乘出特征多项式即得方程左边，再代入一个特解即得右端 $f(x)$！',
    },
  ],
  flashcards: [
    {
      id: 'fc-7-1',
      category: '核心公式',
      frontTitle: '一阶线性微分方程通解公式',
      frontBody: '写出标准一阶线性微分方程 $y\' + P(x)y = Q(x)$ 的通解公式。',
      backTitle: '背熟公式或现场乘积分因子 $e^{\\int P(x)\\,\\mathrm{d}x}$',
      backBody: '$$y = e^{-\\int P(x)\\,\\mathrm{d}x}\\left(\\int Q(x)e^{\\int P(x)\\,\\mathrm{d}x}\\,\\mathrm{d}x + C\\right)$$ 注意公式中内外两个 $\\int P(x)\\,\\mathrm{d}x$ 均不需加常数 $C$，只在括号里保留一个 $+C$！',
      mnemonic: '外负内正加个 $C$，先要把 $y\'$ 系数化为 $1$！',
    },
    {
      id: 'fc-7-2',
      category: '高频考点',
      frontTitle: '伯努利（Bernoulli）方程的标准变形',
      frontBody: '方程 $y\' + P(x)y = Q(x)y^n \\;(n \\ne 0, 1)$ 应该做什么变量代换化为线性方程？',
      backTitle: '两边同除以 $y^n$，再令 $z = y^{1-n}$',
      backBody: '因 $z\' = (1-n)y^{-n}y\'$，方程瞬间化为标准一阶线性方程：$$\\frac{\\mathrm{d}z}{\\mathrm{d}x} + (1 - n)P(x)z = (1 - n)Q(x)$$',
      mnemonic: '除 $y^n$，设 $z = y^{1-n}$，切记 $P, Q$ 都要乘上 $(1-n)$！',
    },
    {
      id: 'fc-7-3',
      category: '高频考点',
      frontTitle: '可降阶方程：缺 $y$ 型 vs 缺 $x$ 型',
      frontBody: '遇到 $y\'\' = f(x, y\')$ 和 $y\'\' = f(y, y\')$ 时，令 $p = y\'$ 后 $y\'\'$ 分别怎么替换？',
      backTitle: '缺 $y$ 换 $\\frac{\\mathrm{d}p}{\\mathrm{d}x}$，缺 $x$ 换 $p\\frac{\\mathrm{d}p}{\\mathrm{d}y}$',
      backBody: '① 缺 $y$ 型：$y\'\' = p\'(x) = \\frac{\\mathrm{d}p}{\\mathrm{d}x}$；② 缺 $x$ 型：$y\'\' = \\frac{\\mathrm{d}p}{\\mathrm{d}y}\\cdot\\frac{\\mathrm{d}y}{\\mathrm{d}x} = p\\frac{\\mathrm{d}p}{\\mathrm{d}y}$。',
      mnemonic: '谁不在就不用谁作自变量：缺 $x$ 时 $y$ 当自变量，链式多乘个 $p$！',
    },
    {
      id: 'fc-7-4',
      category: '核心公式',
      frontTitle: '二阶常系数齐次方程通解三种情况',
      frontBody: '对 $y\'\' + py\' + qy = 0$，根据特征方程 $r^2 + pr + q = 0$ 的三种根写出通解。',
      backTitle: '两异实、二重实、共轭复',
      backBody: '① $r_1 \\ne r_2$：$y = C_1 e^{r_1 x} + C_2 e^{r_2 x}$；② $r_1 = r_2 = r$：$y = (C_1 + C_2 x)e^{rx}$；③ $r = \\alpha \\pm i\\beta$：$y = e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$。',
      mnemonic: '重根乘 $x$，复根实部上指数、虚部进正余弦！',
    },
    {
      id: 'fc-7-5',
      category: '高频考点',
      frontTitle: '待定特解中 $x^k$ 的指数 $k$ 如何确定？',
      frontBody: '求 $y\'\' + py\' + qy = P_m(x)e^{\\lambda x}$ 的特解 $y^* = x^k Q_m(x)e^{\\lambda x}$ 时，$k$ 取 $0, 1, 2$ 的条件是什么？',
      backTitle: '$k$ 等于 $\\lambda$ 作为特征方程根的重数',
      backBody: '$\\lambda$ 不是特征根 $\\implies k = 0$；$\\lambda$ 是特征单根 $\\implies k = 1$；$\\lambda$ 是特征二重根 $\\implies k = 2$。高阶方程完全推广为 $\\lambda$ 的重数 $k$！',
      mnemonic: '撞几次根，乘几次 $x$，绝不重样！',
    },
    {
      id: 'fc-7-6',
      category: '易错反例',
      frontTitle: '右端为常数或纯多项式时 $\\lambda$ 是多少？',
      frontBody: '求 $y\'\'\' - y\'\' - 2y\' = x + 1$ 的特解形式时，为什么要把特解设成 $x(Ax + B)$ 而不是 $Ax + B$？',
      backTitle: '因为 $x + 1 = (x+1)e^{0\\cdot x}$，而 $\\lambda = 0$ 是特征单根！',
      backBody: '特征方程 $r(r^2 - r - 2) = 0$ 有单根 $r = 0$，恰与自由项的 $\\lambda = 0$ 重合（$k = 1$），所以必须乘上 $x^1$ 设为 $y^* = x(Ax + B)$！',
      mnemonic: '看到多项式右端，立刻把 $e^{0\\cdot x}$ 补在脑中，检查 $0$ 是不是特征根！',
    },
    {
      id: 'fc-7-7',
      category: '概念辨析',
      frontTitle: '已知三个非齐次特解如何拼出二阶通解？',
      frontBody: '设 $y_1, y_2, y_3$ 是某二阶非齐次线性方程的三个特解（且 $y_2-y_1$ 与 $y_3-y_1$ 线性无关），通解是什么？',
      backTitle: '$y = C_1(y_2 - y_1) + C_2(y_3 - y_1) + y_1$',
      backBody: '非齐次特解之差必是齐次解，故 $y_2-y_1$ 与 $y_3-y_1$ 构成齐次解空间的一组基，再加上任一非齐次特解 $y_1$ 即为通解！',
      mnemonic: '注意检查组合式 $a y_1 + b y_2 + c y_3$ 是非齐次解的充要条件：$a + b + c = 1$！',
    },
    {
      id: 'fc-7-8',
      category: '核心公式',
      frontTitle: '欧拉方程（拓展了解）的换元密码',
      frontBody: '形如 $x^2 y\'\' + px y\' + qy = f(x) \\;(x > 0)$ 的欧拉方程如何化为常系数线性方程？',
      backTitle: '令 $x = e^t$（即 $t = \\ln x$）',
      backBody: '记 $D = \\frac{\\mathrm{d}}{\\mathrm{d}t}$，则 $x y\' = D y$，$x^2 y\'\' = D(D - 1)y$，代入后立刻化为关于 $t$ 的常系数线性微分方程！',
      mnemonic: '$x^k y^{(k)}$ 配 $x = e^t$，瞬间变常系数！',
    },
    {
      id: 'fc-7-9',
      category: '易错反例',
      frontTitle: '翻转自变量破解“伪非线性”一阶方程',
      frontBody: '面对方程 $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{1}{x + y^2}$，关于 $y$ 既不可分离也不线性，怎么办？',
      backTitle: '两边取倒数，改看 $x$ 为 $y$ 的函数！',
      backBody: '翻转得 $\\frac{\\mathrm{d}x}{\\mathrm{d}y} = x + y^2 \\implies \\frac{\\mathrm{d}x}{\\mathrm{d}y} - x = y^2$，瞬间化为关于 $x(y)$ 的标准一阶线性微分方程！',
      mnemonic: '对 $y$ 非线性别死磕，倒过来看看 $x$ 是不是一次的！',
    },
    {
      id: 'fc-7-10',
      category: '高频考点',
      frontTitle: '如何判断 $y_1(x)$ 与 $y_2(x)$ 线性无关？',
      frontBody: '对于两个非零函数 $y_1(x)$ 与 $y_2(x)$，构成二阶齐次方程通解 $C_1 y_1 + C_2 y_2$ 需满足什么条件？',
      backTitle: '比值 $\\frac{y_1(x)}{y_2(x)} \\not\\equiv \\text{常数}$',
      backBody: '两个函数线性无关当且仅当它们不成常数倍比例（如 $e^x$ 与 $x e^x$ 之比为 $\\frac{1}{x}$ 非常数，故线性无关）。',
      mnemonic: '两个函数判无关，直接相除看是不是常数！',
    },
  ],
  quests: [
    {
      id: 'quest-7-1',
      levelNumber: 1,
      title: '一阶方程解锁站',
      subtitle: '分离变量、齐次方程与一阶线性方程',
      difficulty: '入门',
      description: '识别一阶方程类型，稳准快求出通解与初值特解。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'q7-1-1',
          prompt: '微分方程 $y\' = 2xy$ 满足初始条件 $y(0) = 3$ 的特解为：',
          options: ['$y = 3e^{x^2}$', '$y = 3e^{2x}$', '$y = e^{x^2} + 2$', '$y = 3e^{\\frac{1}{2}x^2}$'],
          correctIndex: 0,
          explanation:
            '分离变量 $\\frac{\\mathrm{d}y}{y} = 2x\\,\\mathrm{d}x$，积分得 $\\ln|y| = x^2 + C_1 \\implies y = C e^{x^2}$。代入 $y(0)=3$ 得 $C=3$，即 $y = 3e^{x^2}$。',
          keyPoint: '可分离变量方程初值问题',
        },
        {
          id: 'q7-1-2',
          prompt: '一阶线性微分方程 $y\' + \\frac{1}{x}y = \\frac{\\sin x}{x} \\;(x > 0)$ 的通解为：',
          options: [
            '$y = \\frac{\\cos x + C}{x}$',
            '$y = \\frac{-\\cos x + C}{x}$',
            '$y = -x\\cos x + Cx$',
            '$y = \\frac{\\sin x + C}{x}$',
          ],
          correctIndex: 1,
          explanation:
            '两边同乘 $x$ 瞬间凑全微分：$(xy)\' = \\sin x$，积分得 $xy = -\\cos x + C \\implies y = \\frac{-\\cos x + C}{x}$。',
          keyPoint: '一阶线性方程与凑乘积导数',
        },
        {
          id: 'q7-1-3',
          prompt: '微分方程 $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{y}{x} + \\tan\\frac{y}{x}$ 的通解为：',
          options: [
            '$\\cos\\frac{y}{x} = Cx$',
            '$\\tan\\frac{y}{x} = Cx$',
            '$\\sin\\frac{y}{x} = Cx$',
            '$\\frac{y}{x} = \\sin(Cx)$',
          ],
          correctIndex: 2,
          explanation:
            '标准齐次方程，令 $u = \\frac{y}{x}$ 得 $xu\' = \\tan u \\implies \\frac{\\cos u}{\\sin u}\\,\\mathrm{d}u = \\frac{\\mathrm{d}x}{x}$，积分得 $\\ln|\\sin u| = \\ln|x| + C_1 \\implies \\sin\\frac{y}{x} = Cx$。',
          keyPoint: '一阶齐次方程换元法',
        },
        {
          id: 'q7-1-4',
          prompt: '解伯努利方程 $y\' + y = x y^2$ 时，应作的变量代换是：',
          options: ['$z = y^2$', '$z = \\frac{y}{x}$', '$z = \\ln y$', '$z = y^{-1}$'],
          correctIndex: 3,
          explanation:
            '这里 $n = 2$，由伯努利方程标准变换 $z = y^{1-n} = y^{-1}$，方程化为 $-z\' + z = x \\implies z\' - z = -x$。',
          keyPoint: '伯努利方程代换',
        },
      ],
    },
    {
      id: 'quest-7-2',
      levelNumber: 2,
      title: '常系数特征根演武场',
      subtitle: '可降阶方程、高阶特征根与通解结构',
      difficulty: '进阶',
      description: '秒解二阶及高阶常系数齐次线性方程，掌握解的叠加结构。',
      badgeColor: 'blue',
      questions: [
        {
          id: 'q7-2-1',
          prompt: '【武大 2020-2021 期末真题】三阶齐次线性微分方程 $y\'\'\' - y\'\' - 2y\' = 0$ 的通解为：',
          options: [
            '$y = C_1 + C_2 e^{-x} + C_3 e^{2x}$',
            '$y = C_1 e^{-x} + C_2 e^{2x}$',
            '$y = C_1 + C_2 e^{x} + C_3 e^{-2x}$',
            '$y = (C_1 + C_2 x)e^{2x} + C_3$',
          ],
          correctIndex: 0,
          explanation:
            '特征方程 $r^3 - r^2 - 2r = r(r+1)(r-2) = 0$，三个互异实根 $r_1=0,\\; r_2=-1,\\; r_3=2$，故通解为 $y = C_1 + C_2 e^{-x} + C_3 e^{2x}$。',
          keyPoint: '高阶常系数齐次方程通解',
        },
        {
          id: 'q7-2-2',
          prompt: '【武大 2018-2019 期末真题】微分方程 $y\'\'\' - y\' = 0$ 的通解为：',
          options: [
            '$y = C_1\\cos x + C_2\\sin x + C_3$',
            '$y = C_1 + C_2 e^x + C_3 e^{-x}$',
            '$y = (C_1 + C_2 x)e^x + C_3$',
            '$y = C_1 e^x + C_2 e^{-x}$',
          ],
          correctIndex: 1,
          explanation:
            '特征方程 $r^3 - r = r(r-1)(r+1) = 0$，根为 $0, 1, -1$，故通解为 $y = C_1 + C_2 e^x + C_3 e^{-x}$。',
          keyPoint: '三阶齐次特征根',
        },
        {
          id: 'q7-2-3',
          prompt: '二阶微分方程 $y\'\' - 4y\' + 4y = 0$ 的通解为：',
          options: [
            '$y = C_1 e^{2x} + C_2 e^{-2x}$',
            '$y = e^{2x}(C_1\\cos x + C_2\\sin x)$',
            '$y = (C_1 + C_2 x)e^{2x}$',
            '$y = C_1 e^{2x} + C_2 x^2 e^{2x}$',
          ],
          correctIndex: 2,
          explanation:
            '特征方程 $(r-2)^2 = 0$ 有二重实根 $r_1 = r_2 = 2$，故通解为 $y = (C_1 + C_2 x)e^{2x}$。',
          keyPoint: '二重实根通解形式',
        },
        {
          id: 'q7-2-4',
          prompt: '【武大 2021-2022 期末真题】四阶微分方程 $y^{(4)} - 6y\'\'\' + 13y\'\' = 0$ 的通解为：',
          options: [
            '$y = C_1 + e^{3x}(C_2\\cos 2x + C_3\\sin 2x)$',
            '$y = C_1 e^{2x} + C_2 e^{3x} + C_3 + C_4 x$',
            '$y = e^{3x}(C_1\\cos 2x + C_2\\sin 2x)$',
            '$y = C_1 + C_2 x + e^{3x}(C_3\\cos 2x + C_4\\sin 2x)$',
          ],
          correctIndex: 3,
          explanation:
            '特征方程 $r^2(r^2 - 6r + 13) = 0$，根为二重实根 $r_{1,2} = 0$ 和共轭复根 $r_{3,4} = 3 \\pm 2i$，故通解为 $C_1 + C_2 x + e^{3x}(C_3\\cos 2x + C_4\\sin 2x)$。',
          keyPoint: '重零根与共轭复根组合',
        },
      ],
    },
    {
      id: 'quest-7-3',
      levelNumber: 3,
      title: '非齐次特解 Boss 殿堂',
      subtitle: '待定系数重根法则、积分方程与反推通解',
      difficulty: 'Boss',
      description: '直击武大期末常系数非齐次特解形式与变限积分综合压轴题！',
      badgeColor: 'rose',
      questions: [
        {
          id: 'q7-3-1',
          prompt: '【武大 2020-2021 期末真题】对于非齐次方程 $y\'\'\' - y\'\' - 2y\' = x + 1 + e^{2x}$，特解 $y^*$ 的正确待定形式为：',
          options: [
            '$y^* = x(Ax + B) + C x e^{2x}$',
            '$y^* = Ax + B + C e^{2x}$',
            '$y^* = x(Ax + B) + C e^{2x}$',
            '$y^* = Ax + B + C x e^{2x}$',
          ],
          correctIndex: 0,
          explanation:
            '特征根为 $0, -1, 2$。对 $x+1 = (x+1)e^{0\\cdot x}$，$\\lambda=0$ 是单根故乘 $x$ 得 $x(Ax+B)$；对 $e^{2x}$，$\\lambda=2$ 是单根故乘 $x$ 得 $Cx e^{2x}$！叠加得 A。',
          keyPoint: '叠加原理 + 双共振重根待定特解',
        },
        {
          id: 'q7-3-2',
          prompt: '【武大 2018-2019 期末真题】对于非齐次方程 $y\'\'\' - y\' = e^x + \\sin x$，特解 $y^*$ 的正确待定形式为：',
          options: [
            '$y^* = A e^x + B\\cos x + C\\sin x$',
            '$y^* = A x e^x + B\\cos x + C\\sin x$',
            '$y^* = A x e^x + x(B\\cos x + C\\sin x)$',
            '$y^* = A x e^x + B\\sin x$',
          ],
          correctIndex: 1,
          explanation:
            '特征根为 $0, 1, -1$。对 $e^x$，$\\lambda=1$ 是单根故设为 $Ax e^x$；对 $\\sin x$，$\\pm i$ 不是特征根，但必须成对设 $B\\cos x + C\\sin x$！',
          keyPoint: '三角自由项成对设特解',
        },
        {
          id: 'q7-3-3',
          prompt: '【武大 2019-2020 期末真题】已知方程 $y\'\' - 4y\' + 5y = f(x)$ 有特解 $y^* = e^x$，则此方程的通解为：',
          options: [
            '$y = e^{2x}(C_1\\cos x + C_2\\sin x)$',
            '$y = e^{-2x}(C_1\\cos x + C_2\\sin x) + e^x$',
            '$y = e^{2x}(C_1\\cos x + C_2\\sin x) + e^x$',
            '$y = C_1 e^{2x} + C_2 e^x$',
          ],
          correctIndex: 2,
          explanation:
            '齐次特征方程 $r^2 - 4r + 5 = 0 \\implies r = 2 \\pm i$，齐次通解 $Y = e^{2x}(C_1\\cos x + C_2\\sin x)$，加上已知特解 $e^x$ 即得总通解。',
          keyPoint: '非齐次通解结构定理',
        },
        {
          id: 'q7-3-4',
          prompt: '若可微函数 $f(x)$ 满足 $f(x) = 1 + \\int_0^x f(t)\\,\\mathrm{d}t$，则 $f(x)$ 等于：',
          options: ['$e^{-x}$', '$e^x - 1$', '$1 + x$', '$e^x$'],
          correctIndex: 3,
          explanation:
            "令 $x=0$ 得 $f(0) = 1$；两边求导得 $f'(x) = f(x)$，通解 $f(x) = C e^x$，代入 $f(0)=1$ 得 $C=1$，故 $f(x) = e^x$。",
          keyPoint: '变限积分方程化微分方程初值问题',
        },
      ],
    },
  ],
}
