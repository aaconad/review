export interface TechniqueItem {
  id: string
  badge: string
  title: string
  scenario: string
  steps: string[]
  keyFormula: string
  exampleTitle: string
  exampleSteps: string[]
  warning: string
}

export const CH1_TECHNIQUES: TechniqueItem[] = [
  {
    id: 'tech-1-inf',
    badge: '必杀技 01',
    title: '$1^\\infty$ 型未定式“三步秒杀法”',
    scenario: '形如 $\\lim u(x)^{v(x)}$，且 $\\lim u(x) = 1$、$\\lim v(x) = \\infty$（武大期中/期末几乎必考 1 题）。',
    steps: [
      '先验型：确认底数趋于 $1$ 且指数趋于 $\\infty$，记 $\\alpha = u(x) - 1 \\to 0$。',
      '一步转指数：直接套用核心结论 $\\lim u(x)^{v(x)} = \\exp\\left(\\lim v(x)\\cdot [u(x) - 1]\\right)$（本质是 $u^v = e^{v\\ln(1+\\alpha)}$ 且 $\\ln(1+\\alpha) \\sim \\alpha$）。',
      '专注计算指数部分的 $0 \\cdot \\infty$ 极限，得出结果 $A$ 后写回 $e^A$。',
    ],
    keyFormula:
      '\\lim u(x)^{v(x)} = \\exp\\left(\\lim v(x)\\left[u(x) - 1\\right]\\right) \\qquad (u \\to 1,\\; v \\to \\infty)',
    exampleTitle: '【2021-2022 期末真题】计算 $\\lim_{n \\to \\infty} \\left(\\sin\\frac{x}{n} + \\cos\\frac{x}{n}\\right)^n$',
    exampleSteps: [
      '检验题型：$n \\to \\infty$ 时底数 $\\sin\\frac{x}{n}+\\cos\\frac{x}{n} \\to 0 + 1 = 1$，指数 $n \\to \\infty$，标准 $1^\\infty$ 型。',
      '求指数极限：$\\lim_{n\\to\\infty} n\\left(\\sin\\frac{x}{n} + \\cos\\frac{x}{n} - 1\\right) = \\lim_{n\\to\\infty}\\left[n\\sin\\frac{x}{n} - n\\left(1 - \\cos\\frac{x}{n}\\right)\\right]$。',
      '分别计算：$n\\sin\\frac{x}{n} \\to x$，$n\\left(1-\\cos\\frac{x}{n}\\right) \\sim n\\cdot \\frac{x^2}{2n^2} = \\frac{x^2}{2n} \\to 0$，故指数为 $x$，原式 $= e^x$。',
    ],
    warning: '切忌把底数拆开先算局部极限！必须是整体“底数减 $1$ 再乘指数”一气呵成。',
  },
  {
    id: 'tech-equiv-traffic',
    badge: '必杀技 02',
    title: '等价无穷小替换“红绿灯法则”',
    scenario: '求 $\\frac{0}{0}$ 型极限时，何时能放心用等价无穷小替换，何时绝对会踩雷？',
    steps: [
      '🟢 绿灯（放心换）：整个分子或分母的**乘除因子**可直接替换为等价无穷小。',
      '🟡 黄灯（核验后可换）：加减法 $\\alpha \\pm \\beta$ 中，若替换后两项的**主要部分不互相抵消**（即 $\\lim\\frac{\\alpha\'}{\\beta\'} \\ne \\mp 1$），仍可替换！',
      '🔴 红灯（禁止直接换）：加减法中若低阶主部刚好抵消（如 $\\tan x - \\sin x$ 换为 $x - x = 0$），必须提取公因式或保留高阶项（如 $\\frac{1}{2}x^3$）！',
    ],
    keyFormula:
      '\\text{如 } \\lim_{x\\to 0}\\frac{\\tan x - \\sin x}{x^3} = \\lim_{x\\to 0}\\frac{\\tan x(1-\\cos x)}{x^3} = \\lim_{x\\to 0}\\frac{x \\cdot \\frac{1}{2}x^2}{x^3} = \\frac{1}{2}',
    exampleTitle: '【2022-2023 期中真题】求 $\\lim_{x \\to 0} \\frac{\\sqrt{1+\\tan x} - \\sqrt{1+\\sin x}}{x\\ln(1+x) - x^2}$',
    exampleSteps: [
      '分子有理化并提出非零因子：$\\frac{\\tan x - \\sin x}{\\sqrt{1+\\tan x}+\\sqrt{1+\\sin x}} \\sim \\frac{\\frac{1}{2}x^3}{2} = \\frac{1}{4}x^3$。',
      '分母遇到红灯：$x\\left[\\ln(1+x) - x\\right]$ 中若把 $\\ln(1+x)$ 换成 $x$ 会归零！改用高阶等价 $\\ln(1+x) - x \\sim -\\frac{1}{2}x^2$，得分母 $\\sim -\\frac{1}{2}x^3$。',
      '相除即得原式 $= \\frac{\\frac{1}{4}}{-\\frac{1}{2}} = -\\frac{1}{2}$。',
    ],
    warning: '记住两条万能黄金律：① 非零加减因子先拆，非零乘除因子先算出常数提出来；② 只要替换后变成 $0$，立刻亮红灯回退升阶！',
  },
  {
    id: 'tech-rationalize',
    badge: '必杀技 03',
    title: '根式差 $\\infty - \\infty$ 的有理化与“抓大头”',
    scenario: '含 $\\sqrt{A} - \\sqrt{B}$ 或 $\\sqrt[3]{A} - \\sqrt[3]{B}$ 的数列/函数极限。',
    steps: [
      '平方根差乘共轭因子 $\\sqrt{A} + \\sqrt{B}$，立方根差乘 $\\sqrt[3]{A^2}+\\sqrt[3]{AB}+\\sqrt[3]{B^2}$，瞬间把 $\\infty - \\infty$ 变为 $\\frac{\\infty}{\\infty}$。',
      '在 $\\frac{\\infty}{\\infty}$ 中上下同除以最高次幂（即“抓大头”）。',
      '特别注意 $x \\to -\\infty$ 时的符号陷阱：$\\sqrt{x^2} = |x| = -x$，千万别直接脱根号写成 $x$！',
    ],
    keyFormula:
      '\\sqrt{A} - \\sqrt{B} = \\frac{A - B}{\\sqrt{A} + \\sqrt{B}}, \\qquad \\sqrt{x^2} = |x| = \\begin{cases} x, & x > 0 \\\\ -x, & x < 0 \\end{cases}',
    exampleTitle: '【2023-2024 期末真题】求 $\\lim_{n \\to \\infty} \\left(n(\\sqrt{n^2+1}-n) + \\frac{1}{n}\\sin n\\right)$',
    exampleSteps: [
      '先看第二项：$|\\sin n| \\le 1$ 有界，$\\frac{1}{n} \\to 0$，故 $\\frac{1}{n}\\sin n \\to 0$，极限存在可先安全拆开。',
      '第一项分子有理化：$n(\\sqrt{n^2+1}-n) = \\frac{n}{\\sqrt{n^2+1}+n} = \\frac{1}{\\sqrt{1+\\frac{1}{n^2}}+1} \\to \\frac{1}{2}$。',
      '合并得原式 $= \\frac{1}{2} + 0 = \\frac{1}{2}$。',
    ],
    warning: '根式与三角函数混合（如 $\\sin(\\pi\\sqrt{n^2+1})$）时，先减掉整数倍周期 $n\\pi$ 再有理化，化大为小！',
  },
  {
    id: 'tech-squeeze-monotone',
    badge: '必杀技 04',
    title: '数列极限“双核驱动”：夹逼 vs 单调有界',
    scenario: '看到 $n$ 项求和 $\\sum_{k=1}^n u_k$、$n$ 次开方 $\\sqrt[n]{a^n+b^n+c^n}$ 或递推关系 $x_{n+1}=f(x_n)$。',
    steps: [
      '看到 $n$ 项和（且每项分母有微小变化）或多项高次幂开 $n$ 次方 $\\implies$ 首选**夹逼准则**：把所有项放缩成最大项与最小项。',
      '看到递推数列 $x_{n+1} = f(x_n)$（如多重根号、分式迭代） $\\implies$ 首选**单调有界准则**。',
      '单调有界三步模板：① 数学归纳法证有界；② 作差 $x_{n+1}-x_n$ 或作商 $\\frac{x_{n+1}}{x_n}$ 证单调；③ 令 $n\\to\\infty$ 解方程 $A=f(A)$ 并结合有界性舍去增根。',
    ],
    keyFormula:
      '\\lim_{n \\to \\infty} \\sqrt[n]{a_1^n + a_2^n + \\cdots + a_m^n} = \\max\\{a_1, a_2, \\dots, a_m\\} \\quad (a_i > 0)',
    exampleTitle: '【2023-2024 期中真题】求 $a_n = \\sqrt[3]{6 + \\sqrt[3]{6 + \\cdots + \\sqrt[3]{6}}}$ 的极限',
    exampleSteps: [
      '写出递推关系：$a_1 = \\sqrt[3]{6} < 2$，$a_{n+1} = \\sqrt[3]{6 + a_n}$。',
      '归纳证有界：$0 < a_n < 2$；作立方差 $a_{n+1}^3 - a_n^3 = 6 + a_n - a_n^3 = (2-a_n)(a_n^2+2a_n+3) > 0$，故严格递增。',
      '由单调有界准则极限 $A$ 存在，满足 $A^3 - A - 6 = 0$，唯一实根 $A = 2$。',
    ],
    warning: '若 $n$ 项和放缩后左右两端极限不相等（如 $\\sum_{k=1}^n \\frac{1}{n+k}$ 夹在 $\\frac{1}{2}$ 和 $1$ 之间），说明那是定积分定义题（第5章知识）而非直接夹逼！',
  },
  {
    id: 'tech-discontinuity',
    badge: '必杀技 05',
    title: '间断点诊断“找疑点 $\\to$ 算左右 $\\to$ 定类型”',
    scenario: '求分段函数、含 $e^{\\frac{1}{x}}$、绝对值或含参极限函数的间断点及类型。',
    steps: [
      '第一步「找疑点」：锁定全部无定义点（分母为 $0$、对数真数为 $0$）及分段函数的分界点（含极限定义函数的分类点）。',
      '第二步「算左右」：对每个疑点 $x_0$，分别严格求出 $\\lim_{x\\to x_0^-} f(x)$ 与 $\\lim_{x\\to x_0^+} f(x)$。',
      '第三步「定类型」：左右均存在且相等（但不等于 $f(x_0)$ 或无定义）$\\to$ 可去；均存在但不相等 $\\to$ 跳跃；任一为 $\\infty$ $\\to$ 无穷；任一振荡不存在 $\\to$ 振荡。',
    ],
    keyFormula:
      '\\lim_{x \\to 0^+} e^{\\frac{1}{x}} = +\\infty, \\quad \\lim_{x \\to 0^-} e^{\\frac{1}{x}} = 0, \\quad \\lim_{x \\to 0^+} \\arctan\\frac{1}{x} = \\frac{\\pi}{2}, \\quad \\lim_{x \\to 0^-} \\arctan\\frac{1}{x} = -\\frac{\\pi}{2}',
    exampleTitle: '【2022-2023 期末真题】判定 $f(x) = \\frac{\\ln|x|}{|x-1|}\\sin x$ 的间断点类型',
    exampleSteps: [
      '找疑点：对数真数 $|x|=0 \\implies x=0$；分母 $|x-1|=0 \\implies x=1$。',
      '看 $x=0$：$|x-1|\\to 1$，$\\lim_{x\\to 0}\\sin x\\ln|x| = \\lim_{x\\to 0}\\frac{\\sin x}{x}\\cdot(x\\ln|x|) = 0$，左右极限均存在且等于 $0$ $\\implies$ 第一类可去间断点。',
      '看 $x=1$：右极限 $\\lim_{x\\to 1^+}\\frac{\\ln x}{x-1}\\sin x = \\sin 1$，左极限 $\\lim_{x\\to 1^-}\\frac{\\ln x}{-(x-1)}\\sin x = -\\sin 1$ $\\implies$ 第一类跳跃间断点。',
    ],
    warning: '只要有一侧极限是 $\\infty$（即便另一侧存在有限值，如 $e^{\\frac{1}{x}}$ 在 $x=0$ 处左极限为 $0$、右极限为 $+\\infty$），它依然属于第二类无穷间断点！',
  },
  {
    id: 'tech-ivt-aux',
    badge: '必杀技 06',
    title: '闭区间连续证明题“辅助函数构造法”',
    scenario: '证明存在 $\\xi \\in (a,b)$ 或 $[a,b]$ 使得方程 $g(\\xi) = h(\\xi)$ 成立，或证 $f(\\xi)$ 等于若干函数值的平均数。',
    steps: [
      '移项造零：把要证的等式全部移到左边，把 $\\xi$ 换成 $x$，直接构造辅助函数 $F(x) = g(x) - h(x)$。',
      '验证条件：说明 $F(x)$ 在目标闭区间上连续，再检查区间端点值 $F(a)$ 与 $F(b)$。',
      '分类收尾：若某端点已经为 $0$ 则直接取该端点；否则若 $F(a)\\cdot F(b) < 0$，由零点定理立得存在 $\\xi$。若遇平均数/几何平均数，直接用“最值定理 $+$ 介值定理”夹在 $[m, M]$ 之间！',
    ],
    keyFormula:
      'm \\le f(x_i) \\le M \\implies m \\le \\frac{1}{n}\\sum_{i=1}^n f(x_i) \\le M \\quad \\text{且} \\quad m \\le \\sqrt[n]{\\prod_{i=1}^n f(x_i)} \\le M',
    exampleTitle: '【总习题一 第6题】$f \\in C[0, 2a]$ 且 $f(0)=f(2a)$，证 $\\exists \\xi \\in [0, a]$ 使 $f(\\xi)=f(\\xi+a)$',
    exampleSteps: [
      '移项构造辅助函数：$F(x) = f(x) - f(x + a)$，显然 $F(x)$ 在 $[0, a]$ 上连续。',
      '计算两端点值：$F(0) = f(0) - f(a)$，$F(a) = f(a) - f(2a) = f(a) - f(0) = -F(0)$。',
      '若 $F(0) = 0$ 则取 $\\xi = 0$；若 $F(0) \\ne 0$ 则 $F(0)\\cdot F(a) = -F(0)^2 < 0$，由零点定理存在 $\\xi \\in (0, a)$ 使 $F(\\xi) = 0$。',
    ],
    warning: '写证明题时千万别漏掉“端点刚好等于 $0$”的退化情况，加上一句“若 $F(0)=0$ 则取 $\\xi=0$ 即满足”可拿满分！',
  },
]
