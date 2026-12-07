export type DifficultyTier = '基础夯实' | '进阶强化' | '压轴拔高'

export interface PracticeProblem {
  id: string
  number: number
  title: string
  source: string
  difficulty: DifficultyTier
  topics: string[]
  statement: string
  hint: string
  finalAnswer: string
  solutionSteps: string[]
  takeaway: string
}

export const CH1_PROBLEMS: PracticeProblem[] = [
  // ==================== 基础夯实 (6 题) ====================
  {
    id: 'p-01',
    number: 1,
    title: '根式有理化与无穷小乘有界函数',
    source: '武汉大学 2023-2024 期末 A卷 第1题',
    difficulty: '基础夯实',
    topics: ['数列极限', '根式有理化', '无穷小性质'],
    statement:
      '求极限：$$\\lim_{n \\to \\infty} \\left( n\\left(\\sqrt{n^2 + 1} - n\\right) + \\frac{1}{n}\\sin n \\right)$$',
    hint: '将两项分开观察：第一项为 $\\infty - \\infty$ 型，做分子有理化；第二项利用“无穷小 $\\times$ 有界函数 $= 0$”。',
    finalAnswer: '$$\\frac{1}{2}$$',
    solutionSteps: [
      '先考察第一项，分子有理化得：$$n\\left(\\sqrt{n^2 + 1} - n\\right) = \\frac{n\\left((n^2+1) - n^2\\right)}{\\sqrt{n^2 + 1} + n} = \\frac{n}{\\sqrt{n^2 + 1} + n} = \\frac{1}{\\sqrt{1 + \\frac{1}{n^2}} + 1}$$',
      '当 $n \\to \\infty$ 时，第一项的极限为 $\\frac{1}{\\sqrt{1 + 0} + 1} = \\frac{1}{2}$。',
      '再考察第二项：因 $|\\sin n| \\le 1$ 有界，且 $\\lim_{n \\to \\infty} \\frac{1}{n} = 0$，由“无穷小与有界变量乘积仍为无穷小”得 $\\lim_{n \\to \\infty} \\frac{1}{n}\\sin n = 0$。',
      '由于两项极限均存在，由极限加减运算法则得：$$\\text{原式} = \\frac{1}{2} + 0 = \\frac{1}{2}$$',
    ],
    takeaway: '拆极限前必须心中有数“拆开后的每一项极限都存在”；$\\frac{\\sin n}{n} \\to 0$ 是有界乘无穷小，别误用第一重要极限。',
  },
  {
    id: 'p-02',
    number: 2,
    title: '含 $n$ 次根号的指数型数列极限',
    source: '武汉大学 2019-2020 期末 A卷 第1题',
    difficulty: '基础夯实',
    topics: ['数列极限', '等价无穷小', '归结原理'],
    statement: '求极限：$$\\lim_{n \\to \\infty} n\\left(1 - \\frac{1}{\\sqrt[n]{2}}\\right)$$',
    hint: '把 $\\frac{1}{\\sqrt[n]{2}}$ 写成 $2^{-\\frac{1}{n}}$，再利用当 $u \\to 0$ 时 $a^u - 1 \\sim u \\ln a$。',
    finalAnswer: '$$\\ln 2$$',
    solutionSteps: [
      '将原式改写为指数形式：$$n\\left(1 - \\frac{1}{\\sqrt[n]{2}}\\right) = -n\\left(2^{-\\frac{1}{n}} - 1\\right)$$',
      '令 $t = \\frac{1}{n}$，当 $n \\to \\infty$ 时 $t \\to 0^+$，由归结原理转化为函数极限：$$\\lim_{t \\to 0^+} \\frac{1 - 2^{-t}}{t} = \\lim_{t \\to 0^+} 2^{-t} \\cdot \\frac{2^t - 1}{t}$$',
      '利用等价无穷小 $2^t - 1 \\sim t\\ln 2$ 且 $\\lim_{t\\to 0^+} 2^{-t} = 1$，立即得到：$$\\text{原式} = 1 \\cdot \\ln 2 = \\ln 2$$',
    ],
    takeaway: '遇到 $n\\left(\\sqrt[n]{a} - 1\\right)$ 或 $n\\left(1 - a^{-\\frac{1}{n}}\\right)$，直接换元 $t = \\frac{1}{n} \\to 0^+$ 接轨 $a^t - 1 \\sim t\\ln a$，一步到位。',
  },
  {
    id: 'p-03',
    number: 3,
    title: '趋于正无穷的根式差与三角陷阱',
    source: '武汉大学 2019-2020 期末 A卷 第2题',
    difficulty: '基础夯实',
    topics: ['函数极限', '根式有理化', '无穷小性质'],
    statement:
      '求极限：$$\\lim_{x \\to +\\infty} \\left( \\sqrt{x^2 + x} - \\sqrt{x^2 + 1} + \\frac{\\sin x}{x} \\right)$$',
    hint: '看清是 $x \\to +\\infty$ 而非 $x \\to 0$！前两项分子有理化，第三项极限是 $0$ 而非 $1$。',
    finalAnswer: '$$\\frac{1}{2}$$',
    solutionSteps: [
      '对前两项做分子有理化：$$\\sqrt{x^2 + x} - \\sqrt{x^2 + 1} = \\frac{(x^2 + x) - (x^2 + 1)}{\\sqrt{x^2 + x} + \\sqrt{x^2 + 1}} = \\frac{x - 1}{\\sqrt{x^2 + x} + \\sqrt{x^2 + 1}}$$',
      '因 $x \\to +\\infty$ 时 $x > 0$，分子分母同除以 $x$ 得：$$\\frac{1 - \\frac{1}{x}}{\\sqrt{1 + \\frac{1}{x}} + \\sqrt{1 + \\frac{1}{x^2}}} \\xrightarrow{x \\to +\\infty} \\frac{1}{1 + 1} = \\frac{1}{2}$$',
      '对于第三项，因 $|\\sin x| \\le 1$ 且 $\\frac{1}{x} \\to 0$，故 $\\lim_{x \\to +\\infty} \\frac{\\sin x}{x} = 0$。',
      '两部分极限均存在，相加得最终结果为 $\\frac{1}{2}$。',
    ],
    takeaway: '期末高频防坑点：一定要看清极限下标是 $x \\to 0$ 还是 $x \\to \\infty$！',
  },
  {
    id: 'p-04',
    number: 4,
    title: '标准 $1^\\infty$ 型第二重要极限',
    source: '武汉大学 2020-2021 期末 A卷 第5题',
    difficulty: '基础夯实',
    topics: ['数列极限', '两个重要极限'],
    statement: '求极限：$$\\lim_{n \\to \\infty} \\left( \\frac{\\sqrt{n^2 + n}}{n} \\right)^n$$',
    hint: '把根号里的 $n^2$ 提出来约掉，立刻露出 $\\left(1 + \\frac{1}{n}\\right)^n$ 的真面目！',
    finalAnswer: '$$\\sqrt{e} \\;\\text{（即 } e^{\\frac{1}{2}} \\text{）}$$',
    solutionSteps: [
      '因 $n > 0$，将分母 $n$ 放入根号内化简底数：$$\\frac{\\sqrt{n^2 + n}}{n} = \\sqrt{\\frac{n^2 + n}{n^2}} = \\sqrt{1 + \\frac{1}{n}} = \\left(1 + \\frac{1}{n}\\right)^{\\frac{1}{2}}$$',
      '代回原式并利用幂的运算法则：$$\\lim_{n \\to \\infty} \\left( \\frac{\\sqrt{n^2 + n}}{n} \\right)^n = \\lim_{n \\to \\infty} \\left[ \\left(1 + \\frac{1}{n}\\right)^n \\right]^{\\frac{1}{2}}$$',
      '由第二重要极限 $\\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n = e$ 及幂函数的连续性，得原式 $= e^{\\frac{1}{2}} = \\sqrt{e}$。',
    ],
    takeaway: '遇到带根号的幂指型极限，优先化简底数为 $(1 + \\alpha)^k$，往往比硬套对数更快更稳。',
  },
  {
    id: 'p-05',
    number: 5,
    title: '无穷小阶的比较与参数确定',
    source: '高数B上 总习题一 第2(2)题',
    difficulty: '基础夯实',
    topics: ['无穷小比较', '等价无穷小'],
    statement:
      '设当 $x \\to 0$ 时，$x^2\\ln(1 + x^2)$ 是比 $x\\sin x^n$ 高阶的无穷小，而 $x\\sin x^n$ 是比 $1 - \\cos x$ 高阶的无穷小，求正整数 $n$ 的值。',
    hint: '分别找出三个无穷小在 $x \\to 0$ 时的等价幂函数 $c\\cdot x^k$，直接比较阶数 $k$ 的严格不等式即可。',
    finalAnswer: '$$n = 2$$',
    solutionSteps: [
      '当 $x \\to 0$ 时，分别用等价无穷小确定三者的阶数：',
      '① $x^2 \\ln(1 + x^2) \\sim x^2 \\cdot x^2 = x^4$（$4$ 阶无穷小）；',
      '② $x \\sin x^n \\sim x \\cdot x^n = x^{n+1}$（$n + 1$ 阶无穷小，这里 $n \\in \\mathbb{N}^+$ 故 $x^n \\to 0$）；',
      '③ $1 - \\cos x \\sim \\frac{1}{2}x^2$（$2$ 阶无穷小）。',
      '由高阶无穷小定义知，阶数须满足 $2 < n + 1 < 4$，解得 $1 < n < 3$。因为 $n$ 为正整数，故 $n = 2$。',
    ],
    takeaway: '无穷小比阶题的核心就是把复杂初等函数全部“剥皮”化为 $c x^k$，直接比指数 $k$！',
  },
  {
    id: 'p-06',
    number: 6,
    title: '分段函数的间断点排查与分类',
    source: '高数B上 总习题一 第3题',
    difficulty: '基础夯实',
    topics: ['间断点分类', '单侧极限'],
    statement:
      '设 $f(x) = \\begin{cases} e^{\\frac{1}{x - 1}}, & x > 0 \\\\ \\ln(1 + x), & -1 < x \\le 0 \\end{cases}$，求 $f(x)$ 在 $(-1, +\\infty)$ 内的间断点，并指出其类型。',
    hint: '锁定两个疑点：分段衔接点 $x = 0$，以及 $x > 0$ 分支中的无定义点 $x = 1$，分别求左右极限。',
    finalAnswer: '$x = 0$ 为第一类跳跃间断点；$x = 1$ 为第二类无穷间断点。',
    solutionSteps: [
      '在 $(-1, 0)$、$(0, 1)$ 及 $(1, +\\infty)$ 上，函数均由初等函数构成，故处处连续。可能的间断点仅在 $x = 0$ 与 $x = 1$。',
      '考察 $x = 0$：$$\\lim_{x \\to 0^-} f(x) = \\lim_{x \\to 0^-} \\ln(1 + x) = 0, \\qquad \\lim_{x \\to 0^+} f(x) = \\lim_{x \\to 0^+} e^{\\frac{1}{x - 1}} = e^{-1} = \\frac{1}{e}$$ 左右极限均存在但不相等，故 $x = 0$ 为**第一类跳跃间断点**。',
      '考察 $x = 1$：函数在 $x = 1$ 处无定义，且$$\\lim_{x \\to 1^-} e^{\\frac{1}{x - 1}} = 0, \\qquad \\lim_{x \\to 1^+} e^{\\frac{1}{x - 1}} = +\\infty$$ 因右极限为 $+\\infty$，故 $x = 1$ 为**第二类无穷间断点**。',
    ],
    takeaway: '切记不要因为 $x=1$ 处左极限是有限值 $0$ 就犹豫：只要有一侧趋向无穷，就是第二类无穷间断点！',
  },

  // ==================== 进阶强化 (6 题) ====================
  {
    id: 'p-07',
    number: 7,
    title: '根式有理化与三阶无穷小组合极限',
    source: '武汉大学 2021-2022 期末 A卷 第1题',
    difficulty: '进阶强化',
    topics: ['函数极限', '根式有理化', '等价无穷小'],
    statement: '求极限：$$\\lim_{x \\to 0} \\frac{\\sqrt{1 + x} - \\sqrt{1 + x\\cos x}}{\\tan x^3}$$',
    hint: '分子是两个根式相减，先有理化提公因子 $x(1 - \\cos x)$，再配合等价无穷小秒杀。',
    finalAnswer: '$$\\frac{1}{4}$$',
    solutionSteps: [
      '分子有理化，乘以 $\\sqrt{1+x} + \\sqrt{1+x\\cos x}$：$$\\frac{\\sqrt{1 + x} - \\sqrt{1 + x\\cos x}}{\\tan x^3} = \\frac{(1 + x) - (1 + x\\cos x)}{\\left(\\sqrt{1 + x} + \\sqrt{1 + x\\cos x}\\right)\\tan x^3} = \\frac{x(1 - \\cos x)}{\\left(\\sqrt{1 + x} + \\sqrt{1 + x\\cos x}\\right)\\tan x^3}$$',
      '分离非零极限因子：当 $x \\to 0$ 时，$\\sqrt{1 + x} + \\sqrt{1 + x\\cos x} \\to 1 + 1 = 2$。',
      '对其余乘除因子使用等价无穷小：$1 - \\cos x \\sim \\frac{1}{2}x^2$，$\\tan x^3 \\sim x^3$。',
      '代入即得：$$\\text{原式} = \\frac{1}{2} \\lim_{x \\to 0} \\frac{x \\cdot \\frac{1}{2}x^2}{x^3} = \\frac{1}{4}$$',
    ],
    takeaway: '“有理化 $\\to$ 提非零常数 $\\to$ 乘除等价替换”是处理根式 $\\frac{0}{0}$ 型的黄金三连击，全程无需动用洛必达。',
  },
  {
    id: 'p-08',
    number: 8,
    title: '三角和的 $1^\\infty$ 型幂指极限',
    source: '武汉大学 2021-2022 期末 A卷 第8题',
    difficulty: '进阶强化',
    topics: ['数列极限', '两个重要极限', '等价无穷小'],
    statement: '计算极限：$$\\lim_{n \\to \\infty} \\left(\\sin\\frac{x}{n} + \\cos\\frac{x}{n}\\right)^n$$',
    hint: '检验为 $1^\\infty$ 型，直接套用 $\\exp\\left(\\lim n\\left[\\sin\\frac{x}{n} + \\cos\\frac{x}{n} - 1\\right]\\right)$，把 $\\cos\\frac{x}{n}-1$ 单独配对处理。',
    finalAnswer: '$$e^x$$',
    solutionSteps: [
      '当 $n \\to \\infty$ 时，$\\frac{x}{n} \\to 0$，底数 $\\sin\\frac{x}{n} + \\cos\\frac{x}{n} \\to 0 + 1 = 1$，指数 $n \\to \\infty$，属于 $1^\\infty$ 型未定式。',
      '取对数化为指数形式，并利用 $\\ln(1 + u) \\sim u$：$$\\lim_{n \\to \\infty} n\\ln\\left(1 + \\sin\\frac{x}{n} + \\cos\\frac{x}{n} - 1\\right) = \\lim_{n \\to \\infty} n\\left(\\sin\\frac{x}{n} + \\cos\\frac{x}{n} - 1\\right)$$',
      '拆成两项分别求极限：$$\\lim_{n \\to \\infty} n\\sin\\frac{x}{n} = x, \\qquad \\lim_{n \\to \\infty} n\\left(1 - \\cos\\frac{x}{n}\\right) = \\lim_{n \\to \\infty} n \\cdot \\frac{1}{2}\\left(\\frac{x}{n}\\right)^2 = \\lim_{n \\to \\infty} \\frac{x^2}{2n} = 0$$',
      '故指数部分极限为 $x - 0 = x$，从而原式 $= e^x$。',
    ],
    takeaway: '记住小技巧：$1 - \\cos\\frac{x}{n}$ 是二阶无穷小 $\\sim \\frac{x^2}{2n^2}$，乘以 $n$ 依然趋于 $0$，真正起主导作用的是 $\\sin\\frac{x}{n}$！',
  },
  {
    id: 'p-09',
    number: 9,
    title: '三角周期消元与数列根式极限',
    source: '武汉大学 2024-2025 期中第二套 第1(3)题',
    difficulty: '进阶强化',
    topics: ['数列极限', '根式有理化', '等价无穷小'],
    statement: '计算极限：$$\\lim_{n \\to \\infty} n\\left|\\sin\\left(\\pi\\sqrt{n^2 + 1}\\right)\\right|$$',
    hint: '$\\pi\\sqrt{n^2+1}$ 非常接近 $n\\pi$！利用诱导公式 $|\\sin(\\theta - n\\pi)| = |\\sin\\theta|$ 减去 $n\\pi$ 后再分子有理化。',
    finalAnswer: '$$\\frac{\\pi}{2}$$',
    solutionSteps: [
      '利用正弦周期与绝对值性质 $|\\sin\\alpha| = |\\sin(\\alpha - n\\pi)|$，将超大角度化为小角度：$$\\left|\\sin\\left(\\pi\\sqrt{n^2 + 1}\\right)\\right| = \\left|\\sin\\left(\\pi\\sqrt{n^2 + 1} - n\\pi\\right)\\right| = \\sin\\left(\\pi\\left(\\sqrt{n^2 + 1} - n\\right)\\right)$$',
      '对括号内根式差做分子有理化：$$\\pi\\left(\\sqrt{n^2 + 1} - n\\right) = \\frac{\\pi}{\\sqrt{n^2 + 1} + n} \\xrightarrow{n \\to \\infty} 0$$',
      '由等价无穷小 $\\sin u \\sim u \\;(u \\to 0)$ 得：$$\\text{原式} = \\lim_{n \\to \\infty} n \\cdot \\frac{\\pi}{\\sqrt{n^2 + 1} + n} = \\lim_{n \\to \\infty} \\frac{\\pi}{\\sqrt{1 + \\frac{1}{n^2}} + 1} = \\frac{\\pi}{2}$$',
    ],
    takeaway: '见到 $\\sin(\\pi\\sqrt{n^2 + an + b})$ 立刻减掉最接近的整数倍 $n\\pi$，把振荡大角化为趋近 $0$ 的小角！',
  },
  {
    id: 'p-10',
    number: 10,
    title: '含参极限定义的函数连续性讨论',
    source: '武汉大学 2022-2023 期中 第4题',
    difficulty: '进阶强化',
    topics: ['函数极限', '连续性', '间断点分类'],
    statement:
      '设 $f(x) = \\lim_{t \\to +\\infty} \\frac{x + e^{tx}}{1 + e^{tx}}$，试说明 $f(x)$ 是否连续；若间断，指明间断点的类型。',
    hint: '关键在于 $t \\to +\\infty$ 时 $e^{tx}$ 的去向取决于 $x$ 的正负号！分 $x > 0$、$x = 0$、$x < 0$ 三种情况求出 $f(x)$ 的分段解析式。',
    finalAnswer: '$f(x)$ 在 $x = 0$ 处间断，为第一类跳跃间断点；在其余各点均连续。',
    solutionSteps: [
      '根据 $x$ 的符号分类计算极限，求得 $f(x)$ 的显式表达式：',
      '① 当 $x > 0$ 时，$tx \\to +\\infty$，$e^{tx} \\to +\\infty$，分子分母同除以 $e^{tx}$ 得 $f(x) = \\lim_{t \\to +\\infty} \\frac{x e^{-tx} + 1}{e^{-tx} + 1} = 1$；',
      '② 当 $x = 0$ 时，$e^{tx} = e^0 = 1$，得 $f(0) = \\frac{0 + 1}{1 + 1} = \\frac{1}{2}$；',
      '③ 当 $x < 0$ 时，$tx \\to -\\infty$，$e^{tx} \\to 0$，得 $f(x) = \\frac{x + 0}{1 + 0} = x$。',
      '综上，$f(x) = \\begin{cases} 1, & x > 0 \\\\ \\frac{1}{2}, & x = 0 \\\\ x, & x < 0 \\end{cases}$。显然在 $(-\\infty,0)$ 与 $(0,+\\infty)$ 上连续。在 $x=0$ 处，$\\lim_{x\\to 0^-} f(x) = 0$，$\\lim_{x\\to 0^+} f(x) = 1$，左右极限均存在但不相等，故 $x = 0$ 为**第一类跳跃间断点**。',
    ],
    takeaway: '凡是由极限定义的函数，先按底数/指数趋向临界点分类写成分段函数，再按常规间断点三步法诊断！',
  },
  {
    id: 'p-11',
    number: 11,
    title: '多重立方根递推数列极限（单调有界准则）',
    source: '武汉大学 2023-2024 期中 第3题',
    difficulty: '进阶强化',
    topics: ['数列极限', '单调有界准则'],
    statement:
      '设 $a_n = \\underbrace{\\sqrt[3]{6 + \\sqrt[3]{6 + \\cdots + \\sqrt[3]{6}}}}_{\\text{共 } n \\text{ 个 } 6}$，求 $\\lim_{n \\to \\infty} a_n$。',
    hint: '先写出递推公式 $a_{n+1} = \\sqrt[3]{6 + a_n}$，解极限方程 $A^3 = 6 + A$ 猜出上界 $2$，再用数学归纳法证有界并证单调递增。',
    finalAnswer: '$$2$$',
    solutionSteps: [
      '由题意写出递推关系：$a_1 = \\sqrt[3]{6}$，$a_{n+1} = \\sqrt[3]{6 + a_n} \\;(n \\ge 1)$。',
      '【证有界性】用数学归纳法证明 $0 < a_n < 2$：当 $n=1$ 时，$0 < \\sqrt[3]{6} < \\sqrt[3]{8} = 2$ 成立；假设 $a_k < 2$，则 $a_{k+1} = \\sqrt[3]{6 + a_k} < \\sqrt[3]{6 + 2} = 2$。故对一切 $n \\ge 1$ 有 $0 < a_n < 2$。',
      '【证单调性】考察立方差：$$a_{n+1}^3 - a_n^3 = (6 + a_n) - a_n^3 = (2 - a_n)(a_n^2 + 2a_n + 3)$$ 因 $0 < a_n < 2$，两因子均严格大于 $0$，故 $a_{n+1}^3 > a_n^3 \\implies a_{n+1} > a_n$，数列严格单调递增。',
      '【求极限】由单调有界准则，极限 $A = \\lim_{n\\to\\infty} a_n$ 存在且 $A > 0$。对 $a_{n+1}^3 = 6 + a_n$ 两端令 $n \\to \\infty$ 得 $A^3 - A - 6 = 0 \\implies (A - 2)(A^2 + 2A + 3) = 0$。因 $A^2 + 2A + 3 = (A+1)^2 + 2 > 0$，唯一实根为 $A = 2$。',
    ],
    takeaway: '递推题的“先猜后证”秘诀：草稿纸上先解 $A=f(A)$ 找到极限值 $2$，它往往就是最紧的上界或下界！',
  },
  {
    id: 'p-12',
    number: 12,
    title: '双间断点综合诊断（可去 + 跳跃）',
    source: '武汉大学 2022-2023 期末 A卷 第6题',
    difficulty: '进阶强化',
    topics: ['间断点分类', '单侧极限', '等价无穷小'],
    statement:
      '设 $f(x) = \\frac{\\ln|x|}{|x - 1|} \\cdot \\sin x$，试求 $f(x)$ 的所有间断点，并判断其类型。',
    hint: '定义域挖掉了 $x = 0$（对数真数为 $0$）和 $x = 1$（分母为 $0$）。在 $x=0$ 处用 $\\lim_{x\\to 0} x\\ln|x| = 0$；在 $x=1$ 处注意去绝对值分左右！',
    finalAnswer: '$x = 0$ 为第一类可去间断点；$x = 1$ 为第一类跳跃间断点。',
    solutionSteps: [
      '函数 $f(x)$ 的无定义点为 $x = 0$ 与 $x = 1$，在其余区间内均连续。',
      '【考察 $x = 0$】利用 $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ 及常用极限 $\\lim_{x \\to 0} x\\ln|x| = 0$（可令 $t = -\\ln|x| \\to +\\infty$ 得 $\\frac{t}{e^t} \\to 0$）：$$\\lim_{x \\to 0} f(x) = \\lim_{x \\to 0} \\frac{1}{|x - 1|} \\cdot \\frac{\\sin x}{x} \\cdot (x\\ln|x|) = 1 \\cdot 1 \\cdot 0 = 0$$ 极限存在，故 $x = 0$ 为**第一类可去间断点**。',
      '【考察 $x = 1$】需去绝对值分左右讨论。利用 $x \\to 1$ 时 $\\ln x = \\ln(1 + (x-1)) \\sim x - 1$：$$\\lim_{x \\to 1^+} f(x) = \\lim_{x \\to 1^+} \\frac{\\ln x}{x - 1}\\sin x = 1 \\cdot \\sin 1 = \\sin 1$$$$\\lim_{x \\to 1^-} f(x) = \\lim_{x \\to 1^-} \\frac{\\ln x}{-(x - 1)}\\sin x = -\\sin 1$$',
      '因左右极限均存在且 $\\sin 1 \\ne -\\sin 1$，故 $x = 1$ 为**第一类跳跃间断点**。',
    ],
    takeaway: '牢记经典极限 $\\lim_{x\\to 0^+} x^\\alpha \\ln x = 0 \\;(\\alpha > 0)$，它说明幂函数趋于 $0$ 的力量远强于对数趋于无穷！',
  },

  // ==================== 压轴拔高 (6 题) ====================
  {
    id: 'p-13',
    number: 13,
    title: '算术平均与几何平均的极限桥梁',
    source: '武汉大学 2024-2025 期中第二套 第1(1)题',
    difficulty: '压轴拔高',
    topics: ['数列极限', '两个重要极限', '等价无穷小'],
    statement:
      '计算极限：$$\\lim_{n \\to \\infty} \\left( \\frac{\\sqrt[n]{a} + \\sqrt[n]{b} + \\sqrt[n]{c}}{3} \\right)^n \\qquad (a, b, c > 0)$$',
    hint: '先识别为 $1^\\infty$ 型；取对数后把 $-3$ 拆成三个 $-1$ 分别配给 $\\sqrt[n]{a}$、$\\sqrt[n]{b}$、$\\sqrt[n]{c}$！',
    finalAnswer: '$$\\sqrt[3]{abc}$$',
    solutionSteps: [
      '当 $n \\to \\infty$ 时，$\\sqrt[n]{a}, \\sqrt[n]{b}, \\sqrt[n]{c} \\to 1$，故底数趋于 $1$，指数趋于 $\\infty$，属 $1^\\infty$ 型。',
      '使用 $1^\\infty$ 型核心公式，将分子中的 $-3$ 巧妙拆分为三个 $-1$：$$\\lim_{n \\to \\infty} n\\left(\\frac{\\sqrt[n]{a} + \\sqrt[n]{b} + \\sqrt[n]{c}}{3} - 1\\right) = \\lim_{n \\to \\infty} \\frac{n(\\sqrt[n]{a} - 1) + n(\\sqrt[n]{b} - 1) + n(\\sqrt[n]{c} - 1)}{3}$$',
      '令 $x = \\frac{1}{n} \\to 0^+$，由等价无穷小 $a^x - 1 \\sim x\\ln a$ 知每项分别趋于 $\\ln a, \\ln b, \\ln c$：$$\\text{指数极限} = \\frac{\\ln a + \\ln b + \\ln c}{3} = \\ln\\sqrt[3]{abc}$$',
      '因此原式 $= e^{\\ln\\sqrt[3]{abc}} = \\sqrt[3]{abc}$。',
    ],
    takeaway: '“拆常数配对法”是解决多项根式和极限的绝招：把 $-3$ 拆给三项，每一项单独都有极限！',
  },
  {
    id: 'p-14',
    number: 14,
    title: '多项幂和开 $n$ 次方（夹逼准则典范）',
    source: '武汉大学 2024-2025 期中第二套 第1(2)题',
    difficulty: '压轴拔高',
    topics: ['数列极限', '夹逼准则'],
    statement:
      '计算极限：$$\\lim_{n \\to \\infty} \\left( \\frac{a^n + b^n + c^n}{3} \\right)^{\\frac{1}{n}} \\qquad (a, b, c > 0)$$',
    hint: '对比第 13 题！这里底数里是 $n$ 次方、外面开 $n$ 次根，属于 $\\infty^0$ 或 $0^0$ 型，用“设 $M = \\max\\{a,b,c\\}$”夹逼一击必杀！',
    finalAnswer: '$$\\max\\{a, b, c\\}$$',
    solutionSteps: [
      '记 $M = \\max\\{a, b, c\\} > 0$，则 $a \\le M,\\; b \\le M,\\; c \\le M$，且至少有一个等于 $M$。',
      '构造两边不等式：$$\\frac{M^n}{3} < \\frac{a^n + b^n + c^n}{3} \\le \\frac{M^n + M^n + M^n}{3} = M^n$$',
      '不等式各边同时开 $n$ 次方（保持正数单调性）：$$\\frac{M}{\\sqrt[n]{3}} < \\left( \\frac{a^n + b^n + c^n}{3} \\right)^{\\frac{1}{n}} \\le M$$',
      '由于 $\\lim_{n \\to \\infty} \\sqrt[n]{3} = 1$，左侧趋于 $M$，右侧恒为 $M$。由夹逼准则得原式 $= M = \\max\\{a, b, c\\}$。',
    ],
    takeaway: '记住第 13 题与第 14 题这一对孪生兄弟：均值开根再 $n$ 次方 $\\to$ 几何平均 $\\sqrt[3]{abc}$；均值 $n$ 次方再开根 $\\to$ 最大值 $\\max\\{a,b,c\\}$！',
  },
  {
    id: 'p-15',
    number: 15,
    title: '非零点换元与含参幂函数等价无穷小',
    source: '武汉大学 2023-2024 期中 第9(1)题',
    difficulty: '压轴拔高',
    topics: ['函数极限', '等价无穷小'],
    statement:
      '计算极限：$$\\lim_{x \\to \\frac{\\pi}{2}} \\frac{1 - \\sin^{\\alpha + \\beta} x}{\\sqrt{(1 - \\sin^\\alpha x)(1 - \\sin^\\beta x)}} \\qquad (\\alpha, \\beta > 0)$$',
    hint: '极限点是 $\\frac{\\pi}{2}$ 而非 $0$！令 $u = \\sin x - 1$，则 $u \\to 0^-$ 且 $\\sin x = 1 + u$，利用 $(1+u)^k - 1 \\sim ku$ 瞬间通关！',
    finalAnswer: '$$\\frac{\\alpha + \\beta}{\\sqrt{\\alpha\\beta}}$$',
    solutionSteps: [
      '做变量代换：令 $u = \\sin x - 1$。当 $x \\to \\frac{\\pi}{2}$ 时，$\\sin x \\to 1^-$，故 $u \\to 0^-$，且 $\\sin x = 1 + u$。',
      '利用等价无穷小 $1 - (1 + u)^k = -\\left[(1 + u)^k - 1\\right] \\sim -ku \\;(u \\to 0)$：',
      '① 分子：$1 - (1 + u)^{\\alpha + \\beta} \\sim -(\\alpha + \\beta)u$；',
      '② 分母：因 $u < 0$ 故 $-u > 0$，有$$\\sqrt{\\left(1 - (1+u)^\\alpha\\right)\\left(1 - (1+u)^\\beta\\right)} \\sim \\sqrt{(-\\alpha u)(-\\beta u)} = \\sqrt{\\alpha\\beta}(-u)$$',
      '分子分母约去正无穷小 $(-u)$ 即得：$$\\text{原式} = \\lim_{u \\to 0^-} \\frac{(\\alpha + \\beta)(-u)}{\\sqrt{\\alpha\\beta}(-u)} = \\frac{\\alpha + \\beta}{\\sqrt{\\alpha\\beta}}$$',
    ],
    takeaway: '碰到非零点极限且含 $(f(x))^k$，直接令 $u = f(x) - 1 \\to 0$，把所有奇怪的底数统一送进 $(1+u)^k - 1 \\sim ku$ 模具！',
  },
  {
    id: 'p-16',
    number: 16,
    title: '加减消零陷阱与高阶等价无穷小实战',
    source: '武汉大学 2022-2023 期中 第2题',
    difficulty: '压轴拔高',
    topics: ['函数极限', '根式有理化', '等价无穷小'],
    statement:
      '求极限：$$\\lim_{x \\to 0} \\frac{\\sqrt{1 + \\tan x} - \\sqrt{1 + \\sin x}}{x\\ln(1 + x) - x^2}$$',
    hint: '分子有理化后出现 $\\tan x - \\sin x \\sim \\frac{1}{2}x^3$；分母切忌把 $\\ln(1+x)$ 换成 $x$！提取 $x$ 后利用 $\\ln(1+x) - x \\sim -\\frac{1}{2}x^2$。',
    finalAnswer: '$$-\\frac{1}{2}$$',
    solutionSteps: [
      '先处理分子（有理化 $+$ 非零因子分离）：$$\\sqrt{1 + \\tan x} - \\sqrt{1 + \\sin x} = \\frac{\\tan x - \\sin x}{\\sqrt{1 + \\tan x} + \\sqrt{1 + \\sin x}} \\sim \\frac{\\tan x(1 - \\cos x)}{2} \\sim \\frac{x \\cdot \\frac{1}{2}x^2}{2} = \\frac{1}{4}x^3$$',
      '再处理分母：先提取公因式 $x$ 得 $x\\left[\\ln(1 + x) - x\\right]$。注意方括号内不能把 $\\ln(1+x)$ 替换成 $x$（会抵消归零）。',
      '利用二阶等价无穷小 $\\ln(1 + x) - x \\sim -\\frac{1}{2}x^2$，得整个分母 $\\sim x\\cdot\\left(-\\frac{1}{2}x^2\\right) = -\\frac{1}{2}x^3$。',
      '将分子分母等价主部相除：$$\\text{原式} = \\lim_{x \\to 0} \\frac{\\frac{1}{4}x^3}{-\\frac{1}{2}x^3} = -\\frac{1}{2}$$',
    ],
    takeaway: '这道题同时考察分子三阶主部和分母二阶差值，背熟 $\\tan x - \\sin x \\sim \\frac{1}{2}x^3$ 与 $\\ln(1+x) - x \\sim -\\frac{1}{2}x^2$ 可在考场 30 秒拿下满分！',
  },
  {
    id: 'p-17',
    number: 17,
    title: '闭区间连续函数介值定理的几何平均证明',
    source: '武汉大学 2022-2023 期中 第12题',
    difficulty: '压轴拔高',
    topics: ['闭区间连续性质', '介值定理'],
    statement:
      '设函数 $f(x)$ 在 $(a, b)$ 内连续且恒为正，任取 $a < x_1 < x_2 < \\cdots < x_n < b$。证明：至少存在一点 $\\xi \\in (a, b)$，使得$$f(\\xi) = \\sqrt[n]{f(x_1)f(x_2)\\cdots f(x_n)}$$',
    hint: '注意题目给的是开区间 $(a,b)$，但所有采样点都落在**闭区间** $[x_1, x_n] \\subset (a,b)$ 内！在 $[x_1, x_n]$ 上动用最值定理和介值定理。',
    finalAnswer: '证明题（见下方严谨步骤）',
    solutionSteps: [
      '因为 $a < x_1 < x_2 < \\cdots < x_n < b$，故闭区间 $[x_1, x_n] \\subset (a, b)$，函数 $f(x)$ 在闭区间 $[x_1, x_n]$ 上连续且恒为正。',
      '由闭区间上连续函数的最值定理，$f(x)$ 在 $[x_1, x_n]$ 上必取到最小值 $m > 0$ 与最大值 $M > 0$，从而对每个 $i = 1, 2, \\dots, n$ 均有：$$0 < m \\le f(x_i) \\le M$$',
      '将这 $n$ 个正不等式相乘再开 $n$ 次方，得：$$m^n \\le f(x_1)f(x_2)\\cdots f(x_n) \\le M^n \\implies m \\le \\sqrt[n]{f(x_1)f(x_2)\\cdots f(x_n)} \\le M$$',
      '令常数 $C = \\sqrt[n]{f(x_1)f(x_2)\\cdots f(x_n)}$，则 $C \\in [m, M]$。由闭区间上连续函数的介值定理，必存在 $\\xi \\in [x_1, x_n] \\subset (a, b)$，使得 $f(\\xi) = C = \\sqrt[n]{f(x_1)f(x_2)\\cdots f(x_n)}$，证毕。',
    ],
    takeaway: '遇到“开区间连续 $+$ 若干离散点 $x_1 < \\dots < x_n$”的证明题，立刻截取子闭区间 $[x_1, x_n]$ 启动闭区间连续定理！',
  },
  {
    id: 'p-18',
    number: 18,
    title: '含参 $n$ 项和极限的精细夹逼放缩',
    source: '武汉大学 2023-2024 期中 第11题',
    difficulty: '压轴拔高',
    topics: ['数列极限', '夹逼准则'],
    statement:
      '设函数 $f(x) = \\lim_{n \\to \\infty} \\left(\\frac{1}{n + 1^x} + \\frac{1}{n + 2^x} + \\cdots + \\frac{1}{n + n^x}\\right)$。\n(1) 证明：$\\frac{1}{2} < f(1) < 1$；\n(2) 求当 $x \\in (-\\infty, 1)$ 时 $f(x)$ 的值。',
    hint: '(1) 若直接放成 $\\frac{n}{2n} < S_n < \\frac{n}{n+1}$ 取极限后会退化出等号 $\\frac{1}{2} \\le f(1) \\le 1$！需要把 $n$ 项拆成前半段与后半段分别放缩，拉出严格间隙；(2) 按 $0 \\le x < 1$ 与 $x < 0$ 分类直接夹逼。',
    finalAnswer: '(1) 证明见解析（实则 $\\frac{7}{12} \\le f(1) \\le \\frac{5}{6}$）；(2) 对一切 $x \\in (-\\infty, 1)$，均有 $f(x) = 1$。',
    solutionSteps: [
      '【第 (1) 问】当 $x = 1$ 时，记 $S_n = \\sum_{k=1}^n \\frac{1}{n + k}$。为避免取极限后严格不等号变等号，将偶数项 $S_{2m}$ 均分为前 $m$ 项与后 $m$ 项（由子列极限唯一性，$f(1) = \\lim_{m\\to\\infty} S_{2m}$）：',
      '前 $m$ 项分母在 $[2m+1, 3m]$ 间，后 $m$ 项分母在 $[3m+1, 4m]$ 间，故：$$S_{2m} > m\\cdot\\frac{1}{3m} + m\\cdot\\frac{1}{4m} = \\frac{1}{3} + \\frac{1}{4} = \\frac{7}{12}$$$$S_{2m} < m\\cdot\\frac{1}{2m} + m\\cdot\\frac{1}{3m} = \\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}$$',
      '取极限得 $\\frac{1}{2} < \\frac{7}{12} \\le f(1) \\le \\frac{5}{6} < 1$（且 $S_n$ 单调递增有上界保证 $f(1)$ 存在），严格不等式得证！（注：第 5 章学完定积分后可知 $f(1) = \\ln 2 \\approx 0.693$）。',
      '【第 (2) 问】当 $0 \\le x < 1$ 时，$1 \\le k^x \\le n^x$，故$$\\frac{n}{n + n^x} \\le \\sum_{k=1}^n \\frac{1}{n + k^x} \\le \\frac{n}{n + 1}$$ 因 $x < 1$，有 $\\frac{n^x}{n} = n^{x-1} \\to 0$，左侧 $\\frac{1}{1 + n^{x-1}} \\to 1$，右侧 $\\frac{1}{1 + \\frac{1}{n}} \\to 1$。',
      '当 $x < 0$ 时，$0 < n^x \\le k^x \\le 1$，不等号反向为 $\\frac{n}{n + 1} \\le \\sum_{k=1}^n \\frac{1}{n + k^x} \\le \\frac{n}{n + n^x}$，左右两端极限依然均为 $1$。由夹逼准则，对任意 $x \\in (-\\infty, 1)$ 均有 $f(x) = 1$。',
    ],
    takeaway: '极其精彩的武大压轴题！遇到“证极限严格大于某数”而粗放缩会退化成等号时，立刻使用“分段放缩法”留出余量！',
  },
]
