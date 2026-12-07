export interface KnowledgeItem {
  id: string
  section: string
  sectionTitle: string
  title: string
  tag: '核心定义' | '核心定理' | '重要公式' | '高频考点' | '选学拔高'
  summary: string
  formula?: string
  intuition: string
  pitfall?: string
}

export interface EquivInfinitesimal {
  expr: string
  equiv: string
  higherOrder?: string
  note: string
}

export const CH1_SECTIONS = [
  { code: '全部', title: '全部 9 节' },
  { code: '1.1', title: '预备知识' },
  { code: '1.2', title: '数列极限' },
  { code: '1.3', title: '函数极限' },
  { code: '1.4', title: '性质与运算法则' },
  { code: '1.5', title: '存在准则与重要极限' },
  { code: '1.6', title: '无穷小与无穷大' },
  { code: '1.7', title: '连续性与间断点' },
  { code: '1.8', title: '闭区间连续性质' },
  { code: '1.9', title: '一致连续性*' },
]

export const CH1_KNOWLEDGE: KnowledgeItem[] = [
  {
    id: 'k-1-1-bound',
    section: '1.1',
    sectionTitle: '第1节 预备知识',
    title: '邻域、确界存在定理与基本初等函数',
    tag: '核心定义',
    summary:
      '去心邻域 $\\mathring{U}(x_0, \\delta) = \\{x \\mid 0 < |x - x_0| < \\delta\\}$ 是研究极限的核心舞台；若非空数集 $D \\subset \\mathbb{R}$ 有上（下）界，则 $D$ 必存在上确界 $\\sup D$（下确界 $\\inf D$）。此外，齐民友教材特别引入了双曲函数 $\\sinh x = \\frac{e^x - e^{-x}}{2}$、$\\cosh x = \\frac{e^x + e^{-x}}{2}$ 及反双曲正弦 $\\operatorname{arsinh} x = \\ln\\left(x + \\sqrt{x^2+1}\\right)$。',
    formula:
      '\\mathring{U}(x_0, \\delta) = (x_0 - \\delta,\\, x_0) \\cup (x_0,\\, x_0 + \\delta), \\qquad \\cosh^2 x - \\sinh^2 x = 1',
    intuition:
      '去心邻域像把中心点 $x_0$ 挖掉的“靶环”：研究 $x \\to x_0$ 时的极限，只关心 $x_0$ 周围发生什么，完全不管 $x_0$ 本身有没有定义。',
    pitfall:
      '有界函数不一定有最大最小值（如 $f(x)=x$ 在 $(0,1)$ 上有界，但无最值），但非空有界数集一定存在上、下确界。',
  },
  {
    id: 'k-1-2-seq',
    section: '1.2',
    sectionTitle: '第2节 数列极限',
    title: '数列极限的 $\\varepsilon - N$ 定义与四大性质',
    tag: '核心定义',
    summary:
      '若 $\\forall \\varepsilon > 0$，$\\exists N \\in \\mathbb{N}^+$，当 $n > N$ 时恒有 $|x_n - A| < \\varepsilon$，则称 $\\lim_{n \\to \\infty} x_n = A$。收敛数列具有：唯一性、有界性、保号性，以及任意子列均收敛于同一极限 $A$。',
    formula:
      '\\lim_{n \\to \\infty} x_n = A \\iff \\forall \\varepsilon > 0,\\; \\exists N \\in \\mathbb{N}^+,\\; \\forall n > N:\\; |x_n - A| < \\varepsilon',
    intuition:
      '无论你把“误差走廊” $(A-\\varepsilon, A+\\varepsilon)$ 压得多窄，数列从某一项 $N$ 之后的所有点都会乖乖钻进走廊里再也不出来。',
    pitfall:
      '收敛 $\\Rightarrow$ 有界，但有界 $\\not\\Rightarrow$ 收敛（经典反例：$x_n = (-1)^n$ 有界但发散）。证明数列发散最常用“找两个收敛到不同值的子列”（如奇偶子列）。',
  },
  {
    id: 'k-1-2-monotone',
    section: '1.2',
    sectionTitle: '第2节 数列极限',
    title: '单调有界准则与夹逼准则（数列）',
    tag: '高频考点',
    summary:
      '单调递增且有上界（或单调递减且有下界）的数列必有极限；若从某项起满足 $y_n \\le x_n \\le z_n$ 且 $\\lim_{n\\to\\infty} y_n = \\lim_{n\\to\\infty} z_n = A$，则 $\\lim_{n\\to\\infty} x_n = A$。',
    formula:
      '\\begin{cases} x_1 \\le x_2 \\le \\cdots \\le x_n \\le \\cdots \\\\ x_n \\le M \\end{cases} \\implies \\lim_{n \\to \\infty} x_n \\text{ 存在}',
    intuition:
      '单调有界就像一个只能往前走但前面有一堵天花板挡着的旅人，最终必然停靠在某个确切位置；夹逼准则就像左右护法同时把中间人押送到同一个终点。',
    pitfall:
      '解递推数列极限 $x_{n+1} = f(x_n)$ 时，绝不能直接两边取极限求 $A$！必须先严格证明单调性与有界性，确保极限存在后才能令 $n \\to \\infty$ 解方程。',
  },
  {
    id: 'k-1-3-func',
    section: '1.3',
    sectionTitle: '第3节 函数极限',
    title: '函数极限的 $\\varepsilon - \\delta$ 定义与单侧极限',
    tag: '核心定义',
    summary:
      '当 $x \\to x_0$ 时，$\\lim_{x \\to x_0} f(x) = A$ 的充要条件是左极限与右极限均存在且相等，即 $f(x_0^-) = f(x_0^+) = A$。自变量趋于无穷时需特别区分 $x \\to +\\infty$ 与 $x \\to -\\infty$。',
    formula:
      '\\lim_{x \\to x_0} f(x) = A \\iff \\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = A',
    intuition:
      '从左侧沿曲线走过来和从右侧沿曲线走过来，必须在同一个高度碰头；只要碰不上头，或者其中一边跑飞/剧烈震荡，该点极限就不存在。',
    pitfall:
      '遇到分段函数分界点、绝对值 $|x-a|$、$e^{\\frac{1}{x}}$、$\\arctan\\frac{1}{x}$、取整函数 $\\lfloor x \\rfloor$ 时，务必分别计算左右极限！',
  },
  {
    id: 'k-1-4-prop',
    section: '1.4',
    sectionTitle: '第4节 函数极限的性质与运算法则',
    title: '局部有界性、局部保号性与四则运算前提',
    tag: '核心定理',
    summary:
      '若 $\\lim_{x \\to x_0} f(x) = A$，则 $f(x)$ 在 $x_0$ 的某去心邻域内有界；若 $A > 0$，则存在去心邻域使 $f(x) > 0$。反之，若在去心邻域内 $f(x) \\ge 0$ 且极限存在，则 $A \\ge 0$（注意严格不等号取极限后可能变成等号！）。',
    formula:
      '\\lim_{x \\to x_0} \\left[ f(x) \\pm g(x) \\right] = A \\pm B, \\quad \\lim_{x \\to x_0} \\frac{f(x)}{g(x)} = \\frac{A}{B} \\;(B \\ne 0)',
    intuition:
      '极限是“局部基因”：它在 $x_0$ 附近保证了函数不会突然爆掉（局部有界）且符号与极限值保持一致（局部保号）。',
    pitfall:
      '四则运算法则只有在“拆开的每一项极限都存在”时才能拆！遇到 $\\infty - \\infty$ 或 $0 \\cdot \\infty$ 强行拆极限是期末头号失分坑。',
  },
  {
    id: 'k-1-5-heine',
    section: '1.5',
    sectionTitle: '第5节 函数极限存在的条件',
    title: '归结原理（Heine 定理）与两个重要极限',
    tag: '重要公式',
    summary:
      '归结原理架起了函数极限与数列极限的桥梁：$\\lim_{x\\to x_0} f(x) = A$ 当且仅当对任意收敛于 $x_0$（且 $x_n \\ne x_0$）的数列 $\\{x_n\\}$ 都有 $\\lim_{n\\to\\infty} f(x_n) = A$。结合夹逼准则导出微积分中最著名的两个重要极限。',
    formula:
      '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\qquad \\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e, \\qquad \\lim_{u \\to 0} (1 + u)^{\\frac{1}{u}} = e',
    intuition:
      '第一重要极限说的是“小角度下正弦弧长几乎等于弦长”；第二重要极限揭示了连续复利的增长上限正是自然常数 $e \\approx 2.71828$。',
    pitfall:
      '切勿混淆 $\\lim_{x \\to \\infty} \\frac{\\sin x}{x} = 0$ 与 $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$！前者是“无穷小 $\\times$ 有界函数 $= 0$”，后者才是第一重要极限。',
  },
  {
    id: 'k-1-6-infinitesimal',
    section: '1.6',
    sectionTitle: '第6节 无穷小与无穷大',
    title: '无穷小阶的比较与等价无穷小替换定理',
    tag: '高频考点',
    summary:
      '设 $\\alpha, \\beta$ 为同一过程中的无穷小（$\\beta \\ne 0$）：若 $\\lim \\frac{\\alpha}{\\beta} = 0$ 记为 $\\alpha = o(\\beta)$（高阶）；若 $\\lim \\frac{\\alpha}{\\beta} = c \\ne 0$ 为同阶；若 $\\lim \\frac{\\alpha}{\\beta} = 1$ 记为 $\\alpha \\sim \\beta$（等价）。在乘除因子中可用等价无穷小直接替换。',
    formula:
      '\\alpha \\sim \\alpha\',\\; \\beta \\sim \\beta\' \\implies \\lim \\frac{\\alpha}{\\beta} = \\lim \\frac{\\alpha\'}{\\beta\'}, \\qquad \\text{无穷小} \\times \\text{有界函数} = \\text{无穷小}',
    intuition:
      '等价无穷小意味着在放大镜下看 $0$ 点附近，两条曲线几乎完全贴合在一起，比值无限接近 $1$。',
    pitfall:
      '加减法中一般不能随意替换等价无穷小！例如 $\\lim_{x\\to 0}\\frac{\\tan x - \\sin x}{x^3}$，若把分子写成 $x - x = 0$ 会彻底算错（正确答案应为 $\\frac{1}{2}$）。',
  },
  {
    id: 'k-1-7-continuity',
    section: '1.7',
    sectionTitle: '第7节 函数的连续性与间断点',
    title: '连续的三要素与间断点完整分类',
    tag: '高频考点',
    summary:
      '函数在 $x_0$ 连续 $\\iff$ (1) $f(x_0)$ 有定义；(2) $\\lim_{x\\to x_0} f(x)$ 存在；(3) $\\lim_{x\\to x_0} f(x) = f(x_0)$。一切初等函数在其定义区间内都是连续的。间断点按左右极限存在性分为第一类与第二类。',
    formula:
      '\\text{第一类（左右极限均存在）}\\begin{cases}\\text{可去间断点：} f(x_0^-) = f(x_0^+) \\ne f(x_0) \\text{ 或无定义}\\\\ \\text{跳跃间断点：} f(x_0^-) \\ne f(x_0^+)\\end{cases} \\quad \\text{第二类（至少一侧不存在）}\\begin{cases}\\text{无穷间断点}\\\\ \\text{振荡间断点}\\end{cases}',
    intuition:
      '可去间断点只是曲线上漏掉了一个小针孔（补一个点就光滑相连）；跳跃间断点是台阶断层；无穷间断点冲向云霄；振荡间断点像疯了一样剧烈抖动。',
    pitfall:
      '判断间断点不能只看分母为零！分段函数的分界点也是重点排查对象；且 $f(x_0^-) = f(x_0^+)$ 即使某点有定义但值不等于极限，仍是可去间断点。',
  },
  {
    id: 'k-1-8-closed',
    section: '1.8',
    sectionTitle: '第8节 闭区间上连续函数的性质',
    title: '四大整体性质：最值、有界、零点与介值定理',
    tag: '高频考点',
    summary:
      '若 $f(x) \\in C[a, b]$（在闭区间 $[a, b]$ 上连续），则：(1) 必取到最大值 $M$ 与最小值 $m$；(2) 在 $[a, b]$ 上必有界；(3) 若 $f(a)\\cdot f(b) < 0$，则 $\\exists \\xi \\in (a, b)$ 使 $f(\\xi) = 0$（零点定理）；(4) 对任意介于 $m$ 与 $M$ 之间的数 $C$，$\\exists \\xi \\in [a, b]$ 使 $f(\\xi) = C$（介值定理）。',
    formula:
      'f \\in C[a, b],\\; f(a)\\cdot f(b) < 0 \\implies \\exists \\xi \\in (a, b),\\; f(\\xi) = 0',
    intuition:
      '一笔不抬笔地从河的南岸画到北岸，画笔必然至少穿过河面（$x$ 轴）一次；且沿途一定会经过南岸和北岸之间的每一个海拔高度。',
    pitfall:
      '两大条件“闭区间”和“连续”缺一不可！开区间 $(0,1)$ 上的连续函数 $f(x)=\\frac{1}{x}$ 既无界也无最值；有跳跃断点的函数可以直接“飞跃” $x$ 轴而无零点。',
  },
  {
    id: 'k-1-9-uniform',
    section: '1.9',
    sectionTitle: '第9节* 一致连续性',
    title: '一致连续性与康托尔（Cantor）定理',
    tag: '选学拔高',
    summary:
      '若 $\\forall \\varepsilon > 0$，$\\exists \\delta > 0$（$\\delta$ 仅依赖于 $\\varepsilon$，与点 $x_1, x_2$ 位置无关），使 $\\forall x_1, x_2 \\in I$，当 $|x_1 - x_2| < \\delta$ 时恒有 $|f(x_1) - f(x_2)| < \\varepsilon$，则称 $f$ 在 $I$ 上一致连续。康托尔定理：闭区间 $[a, b]$ 上的连续函数必一致连续。',
    formula:
      'f \\in C[a, b] \\implies f \\text{ 在 } [a, b] \\text{ 上一致连续}',
    intuition:
      '普通连续是“每个地方各自配一把尺子 $\\delta(x_0, \\varepsilon)$”，一致连续是“全区间只用一把统一的尺子 $\\delta(\\varepsilon)$ 就能控制住所有地方的起伏”。',
    pitfall:
      '【武大 2023-2024 期中真题】函数在某区间上每一点都连续，在该区间上“不一定”一致连续！典型反例：$f(x)=\\frac{1}{x}$ 在 $(0,1)$ 上连续但非一致连续；$f(x)=x^2$ 在 $(-\\infty,+\\infty)$ 上连续但非一致连续。',
  },
]

export const EQUIV_INFINITESIMALS: EquivInfinitesimal[] = [
  { expr: '\\sin x', equiv: 'x', higherOrder: 'x - \\frac{1}{6}x^3 + o(x^3)', note: '第一重要极限直接推论' },
  { expr: '\\tan x', equiv: 'x', higherOrder: 'x + \\frac{1}{3}x^3 + o(x^3)', note: '与 $\\sin x$ 差为 $\\frac{1}{2}x^3$' },
  { expr: '\\arcsin x', equiv: 'x', higherOrder: 'x + \\frac{1}{6}x^3 + o(x^3)', note: '反三角高频替换' },
  { expr: '\\arctan x', equiv: 'x', higherOrder: 'x - \\frac{1}{3}x^3 + o(x^3)', note: '注意与 $\\tan x$ 符号相反' },
  { expr: '1 - \\cos x', equiv: '\\frac{1}{2}x^2', higherOrder: '\\frac{1}{2}x^2 - \\frac{1}{24}x^4 + o(x^4)', note: '考频最高的二阶无穷小' },
  { expr: '\\ln(1 + x)', equiv: 'x', higherOrder: 'x - \\frac{1}{2}x^2 + o(x^2)', note: '故 $\\ln(1+x)-x \\sim -\\frac{1}{2}x^2$' },
  { expr: 'e^x - 1', equiv: 'x', higherOrder: 'x + \\frac{1}{2}x^2 + o(x^2)', note: '故 $e^x - 1 - x \\sim \\frac{1}{2}x^2$' },
  { expr: 'a^x - 1 \\;(a>0)', equiv: 'x \\ln a', higherOrder: 'x\\ln a + \\frac{(\\ln a)^2}{2}x^2 + o(x^2)', note: '含参指数极限必背' },
  { expr: '(1 + x)^\\alpha - 1', equiv: '\\alpha x', higherOrder: '\\alpha x + \\frac{\\alpha(\\alpha-1)}{2}x^2 + o(x^2)', note: '根式如 $\\sqrt[n]{1+x}-1 \\sim \\frac{1}{n}x$' },
  { expr: '\\tan x - \\sin x', equiv: '\\frac{1}{2}x^3', higherOrder: '\\frac{1}{2}x^3 + o(x^3)', note: '拆成 $\\tan x(1-\\cos x)$ 即可秒出' },
  { expr: 'x - \\sin x', equiv: '\\frac{1}{6}x^3', higherOrder: '\\frac{1}{6}x^3 + o(x^3)', note: '期末三阶无穷小压轴常客' },
  { expr: 'x - \\ln(1 + x)', equiv: '\\frac{1}{2}x^2', higherOrder: '\\frac{1}{2}x^2 + o(x^2)', note: '加减消元时直接秒杀' },
]
