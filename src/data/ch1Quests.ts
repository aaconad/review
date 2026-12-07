export interface QuestQuestion {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
  keyPoint: string
}

export interface QuestLevel {
  id: string
  levelNumber: number
  title: string
  subtitle: string
  difficulty: '入门' | '进阶' | '困难' | 'Boss'
  description: string
  badgeColor: string
  questions: QuestQuestion[]
}

export const CH1_QUESTS: QuestLevel[] = [
  {
    id: 'quest-1',
    levelNumber: 1,
    title: '概念迷雾谷',
    subtitle: '极限定义、有界性、保号性与单侧极限',
    difficulty: '入门',
    description: '识破概念辨析中的所有逻辑陷阱，打牢 $\\varepsilon - \\delta$ 与数列极限的底层直觉。',
    badgeColor: 'emerald',
    questions: [
      {
        id: 'q1-1',
        prompt: '下列关于数列 $\\{x_n\\}$ 收敛与有界关系的命题中，**正确**的是：',
        options: [
          '数列 $\\{x_n\\}$ 有界是数列 $\\{x_n\\}$ 收敛的充分条件',
          '数列 $\\{x_n\\}$ 有界是数列 $\\{x_n\\}$ 收敛的必要非充分条件',
          '若 $\\{x_n\\}$ 无界，则必有 $\\lim_{n \\to \\infty} x_n = \\infty$',
          '若对一切 $n$ 有 $x_n > 0$ 且 $\\lim_{n\\to\\infty} x_n = A$，则必有 $A > 0$',
        ],
        correctIndex: 1,
        explanation:
          '收敛数列必有界，但有界数列未必收敛（如 $x_n=(-1)^n$），故“有界”是“收敛”的必要非充分条件。C 错在无界不等价于无穷大（如 $x_n = n\\cdot(1+(-1)^n)$）；D 错在取极限后严格不等号会弱化为 $A \\ge 0$。',
        keyPoint: '数列收敛的性质与反例',
      },
      {
        id: 'q1-2',
        prompt: '设函数 $f(x) = \\frac{e^{\\frac{1}{x}} - 1}{e^{\\frac{1}{x}} + 2}$，则 $\\lim_{x \\to 0^-} f(x)$ 与 $\\lim_{x \\to 0^+} f(x)$ 的值分别为：',
        options: [
          '$-\\frac{1}{2}$ 与 $1$',
          '$1$ 与 $-\\frac{1}{2}$',
          '$0$ 与 $1$',
          '均不存在',
        ],
        correctIndex: 0,
        explanation:
          '当 $x \\to 0^-$ 时，$\\frac{1}{x} \\to -\\infty$，故 $e^{\\frac{1}{x}} \\to 0$，于是 $\\lim_{x\\to 0^-} f(x) = \\frac{0-1}{0+2} = -\\frac{1}{2}$；当 $x \\to 0^+$ 时，$\\frac{1}{x} \\to +\\infty$，上下同除以 $e^{\\frac{1}{x}}$ 得 $\\lim_{x\\to 0^+} \\frac{1 - e^{-\\frac{1}{x}}}{1 + 2e^{-\\frac{1}{x}}} = 1$。',
        keyPoint: '单侧极限与 $e^{\\frac{1}{x}}$ 型判定',
      },
      {
        id: 'q1-3',
        prompt: '计算极限 $\\lim_{x \\to -\\infty} \\frac{\\sqrt{x^2 + 3x} + x}{x + 1}$ 的值为：',
        options: ['$2$', '$0$', '$-2$', '$1$'],
        correctIndex: 1,
        explanation:
          '注意 $x \\to -\\infty$ 时 $x < 0$，因此 $\\sqrt{x^2 + 3x} = |x|\\sqrt{1 + \\frac{3}{x}} = -x\\sqrt{1 + \\frac{3}{x}}$。分子分母同除以 $x$ 得 $\\lim_{x\\to -\\infty} \\frac{-\\sqrt{1 + \\frac{3}{x}} + 1}{1 + \\frac{1}{x}} = \\frac{-1 + 1}{1} = 0$。',
        keyPoint: '$x \\to -\\infty$ 脱偶次根号符号',
      },
      {
        id: 'q1-4',
        prompt: '【武大 2023-2024 期中真题】若函数 $f(x)$ 在区间 $I$ 上每一点都连续，则 $f(x)$ 在区间 $I$ 上：',
        options: [
          '一定一致连续',
          '一定有界',
          '不一定一致连续',
          '一定存在最大值和最小值',
        ],
        correctIndex: 2,
        explanation:
          '康托尔定理要求区间 $I$ 是**有限闭区间** $[a, b]$ 才能推出一致连续（以及有界和最值）。对一般区间（如开区间 $(0,1)$ 上的 $f(x)=\\frac{1}{x}$，或 $\\mathbb{R}$ 上的 $f(x)=x^2$），处处连续并不一定一致连续。',
        keyPoint: '一致连续性与康托尔定理',
      },
    ],
  },
  {
    id: 'quest-2',
    levelNumber: 2,
    title: '未定式熔炉',
    subtitle: '两个重要极限、等价无穷小替换与消零陷阱',
    difficulty: '进阶',
    description: '跨越等价无穷小“红绿灯”雷区，熟练秒杀 $\\frac{0}{0}$、$\\infty - \\infty$ 与 $1^\\infty$ 未定式。',
    badgeColor: 'blue',
    questions: [
      {
        id: 'q2-1',
        prompt: '求极限 $\\lim_{x \\to 0^+} \\frac{1 - \\sqrt{\\cos x}}{x(1 - \\cos\\sqrt{x})}$ 的值为：',
        options: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$1$', '$2$'],
        correctIndex: 1,
        explanation:
          '分子有理化：$1 - \\sqrt{\\cos x} = \\frac{1 - \\cos x}{1 + \\sqrt{\\cos x}} \\sim \\frac{\\frac{1}{2}x^2}{2} = \\frac{1}{4}x^2$；分母当 $x \\to 0^+$ 时，$1 - \\cos\\sqrt{x} \\sim \\frac{1}{2}(\\sqrt{x})^2 = \\frac{1}{2}x$，故分母 $\\sim \\frac{1}{2}x^2$。因此原式 $= \\frac{\\frac{1}{4}}{\\frac{1}{2}} = \\frac{1}{2}$。',
        keyPoint: '分子有理化 + 等价无穷小替换',
      },
      {
        id: 'q2-2',
        prompt: '计算极限 $\\lim_{x \\to \\infty} \\left(\\sin\\frac{2}{x} + \\cos\\frac{1}{x}\\right)^x$ 的值为：',
        options: ['$e$', '$e^2$', '$e^{\\frac{3}{2}}$', '$1$'],
        correctIndex: 1,
        explanation:
          '属于 $1^\\infty$ 型。指数部分为 $\\lim_{x\\to\\infty} x\\left(\\sin\\frac{2}{x} + \\cos\\frac{1}{x} - 1\\right) = \\lim_{x\\to\\infty}\\left[x\\sin\\frac{2}{x} - x\\left(1 - \\cos\\frac{1}{x}\\right)\\right] = 2 - 0 = 2$，故原式 $= e^2$。',
        keyPoint: '$1^\\infty$ 型三步秒杀法',
      },
      {
        id: 'q2-3',
        prompt: '【武大 2023-2024 期中真题】当 $x \\to 0$ 时，$e^{\\sqrt[n]{1+x}} - e \\;(n \\in \\mathbb{N}^*)$ 的等价无穷小（用 $x$ 的单项式表示）是：',
        options: [
          '$\\frac{1}{n}x$',
          '$\\frac{e}{n}x$',
          '$e\\cdot n x$',
          '$\\frac{e}{2n}x^2$',
        ],
        correctIndex: 1,
        explanation:
          '先提公因子 $e$：$e^{\\sqrt[n]{1+x}} - e = e\\left(e^{\\sqrt[n]{1+x}-1} - 1\\right)$。当 $x\\to 0$ 时 $\\sqrt[n]{1+x}-1 \\sim \\frac{1}{n}x \\to 0$，利用 $e^u - 1 \\sim u$ 得原式 $\\sim e\\cdot \\left(\\sqrt[n]{1+x}-1\\right) \\sim \\frac{e}{n}x$。',
        keyPoint: '复合等价无穷小链式替换',
      },
      {
        id: 'q2-4',
        prompt: '极限 $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$ 的正确计算结果是：',
        options: ['$0$', '$\\frac{1}{6}$', '$\\frac{1}{3}$', '$\\frac{1}{2}$'],
        correctIndex: 3,
        explanation:
          '切忌在减法中直接将 $\\tan x$ 和 $\\sin x$ 都替换为 $x$！正确做法是提公因式：$\\tan x - \\sin x = \\tan x(1 - \\cos x) \\sim x \\cdot \\frac{1}{2}x^2 = \\frac{1}{2}x^3$，故原式 $= \\frac{1}{2}$。',
        keyPoint: '加减法等价无穷小避坑',
      },
    ],
  },
  {
    id: 'quest-3',
    levelNumber: 3,
    title: '间断点迷宫',
    subtitle: '定位奇点、分类诊断与含参连续性求解',
    difficulty: '困难',
    description: '扮演函数“外科医生”，准确找出所有间断点并开出第一类/第二类诊断书。',
    badgeColor: 'amber',
    questions: [
      {
        id: 'q3-1',
        prompt: '设分段函数 $f(x) = \\begin{cases} \\frac{1}{x^2}\\ln(1 + \\sin x^2), & x < 0 \\\\ x^2 + a, & x \\ge 0 \\end{cases}$ 在 $x = 0$ 处连续，则常数 $a =$：',
        options: ['$0$', '$1$', '$2$', '$-1$'],
        correctIndex: 1,
        explanation:
          '左极限 $\\lim_{x\\to 0^-}\\frac{\\ln(1+\\sin x^2)}{x^2} = \\lim_{x\\to 0^-}\\frac{\\sin x^2}{x^2} = 1$；右极限及函数值 $f(0^+) = f(0) = a$。由连续性充要条件 $f(0^-)=f(0^+)=f(0)$ 得 $a = 1$。',
        keyPoint: '分段函数连续性求参数',
      },
      {
        id: 'q3-2',
        prompt: '函数 $f(x) = \\frac{x^2 - 1}{x^2 - 3x + 2}$ 的间断点及其类型为：',
        options: [
          '$x = 1$ 为可去间断点，$x = 2$ 为无穷间断点',
          '$x = 1$ 为跳跃间断点，$x = 2$ 为无穷间断点',
          '$x = 1$ 与 $x = 2$ 均为无穷间断点',
          '$x = 1$ 为连续点，$x = 2$ 为无穷间断点',
        ],
        correctIndex: 0,
        explanation:
          '分母 $(x-1)(x-2)=0$ 得疑点 $x=1, 2$。在 $x=1$ 处无定义，但 $\\lim_{x\\to 1}\\frac{(x-1)(x+1)}{(x-1)(x-2)} = \\lim_{x\\to 1}\\frac{x+1}{x-2} = -2$ 存在，故 $x=1$ 为可去间断点；在 $x=2$ 处极限为 $\\infty$，故为无穷间断点。',
        keyPoint: '可去间断点与无穷间断点辨析',
      },
      {
        id: 'q3-3',
        prompt: '函数 $f(x) = e^{\\frac{1}{x}}$ 在 $x = 0$ 处的间断点类型是：',
        options: [
          '第一类可去间断点',
          '第一类跳跃间断点',
          '第二类无穷间断点',
          '第二类振荡间断点',
        ],
        correctIndex: 2,
        explanation:
          '虽然左极限 $\\lim_{x\\to 0^-} e^{\\frac{1}{x}} = 0$ 存在，但右极限 $\\lim_{x\\to 0^+} e^{\\frac{1}{x}} = +\\infty$ 不存在！只要至少有一侧极限为无穷大，就归类为第二类无穷间断点。',
        keyPoint: '单侧无穷仍属第二类无穷间断点',
      },
      {
        id: 'q3-4',
        prompt: '设 $f(x) = \\lim_{n \\to \\infty} \\frac{1 + x}{1 + x^{2n}}$，则 $f(x)$ 在实数轴上的间断点为：',
        options: [
          '仅 $x = 1$（跳跃间断点）',
          '$x = -1$（可去）与 $x = 1$（跳跃）',
          '$x = -1$（跳跃）与 $x = 1$（跳跃）',
          '无间断点，处处连续',
        ],
        correctIndex: 0,
        explanation:
          '分类求极限得：当 $|x| < 1$ 时 $x^{2n} \\to 0 \\implies f(x) = 1 + x$；当 $|x| > 1$ 时 $x^{2n} \\to +\\infty \\implies f(x) = 0$；当 $x = 1$ 时 $f(1) = 1$；当 $x = -1$ 时 $f(-1) = 0$。检验 $x = -1$：$f(-1^-) = 0$，$f(-1^+) = \\lim_{x\\to -1^+}(1+x) = 0 = f(-1)$，故 $x = -1$ 竟然是连续点！而在 $x = 1$ 处 $f(1^-) = 2 \\ne 0 = f(1^+)$，故仅有 $x = 1$ 一个第一类跳跃间断点。',
        keyPoint: '含参极限分段函数精准讨论',
      },
    ],
  },
  {
    id: 'quest-4',
    levelNumber: 4,
    title: '期末 Boss 殿堂',
    subtitle: '单调有界、夹逼放缩与闭区间连续定理综合',
    difficulty: 'Boss',
    description: '直面武大期中/期末压轴思路，检验第一章最高维度的数学思维！',
    badgeColor: 'rose',
    questions: [
      {
        id: 'q4-1',
        prompt: '设 $a, b, c > 0$，则极限 $\\lim_{n \\to \\infty} \\left(\\frac{a^n + b^n + c^n}{3}\\right)^{\\frac{1}{n}}$ 等于：',
        options: [
          '$\\frac{a+b+c}{3}$',
          '$\\sqrt[3]{abc}$',
          '$\\max\\{a, b, c\\}$',
          '$\\min\\{a, b, c\\}$',
        ],
        correctIndex: 2,
        explanation:
          '令 $M = \\max\\{a,b,c\\}$，则 $\\frac{M}{\\sqrt[n]{3}} < \\left(\\frac{a^n+b^n+c^n}{3}\\right)^{\\frac{1}{n}} \\le M$。由 $\\lim_{n\\to\\infty}\\sqrt[n]{3} = 1$ 及夹逼准则，极限等于 $M = \\max\\{a,b,c\\}$。',
        keyPoint: '夹逼准则与 $n$ 次方根极限',
      },
      {
        id: 'q4-2',
        prompt: '求极限 $\\lim_{n \\to \\infty} \\left(\\frac{1}{n^2 + 1} + \\frac{2}{n^2 + 2} + \\cdots + \\frac{n}{n^2 + n}\\right)$ 的值为：',
        options: ['$0$', '$\\frac{1}{2}$', '$1$', '$\\ln 2$'],
        correctIndex: 1,
        explanation:
          '将分母统一放缩为最大分母 $n^2+n$ 与最小分母 $n^2+1$：$\\frac{1+2+\\cdots+n}{n^2+n} \\le S_n \\le \\frac{1+2+\\cdots+n}{n^2+1}$。分子 $= \\frac{n(n+1)}{2}$，左右两端极限均为 $\\frac{1}{2}$，由夹逼准则得 $\\frac{1}{2}$。',
        keyPoint: '$n$ 项和分母放缩夹逼法',
      },
      {
        id: 'q4-3',
        prompt: '方程 $x e^x = 2$ 在开区间 $(0, 1)$ 内实根的个数为：',
        options: ['无实根', '有且仅有 $1$ 个实根', '至少有 $2$ 个实根', '无法确定'],
        correctIndex: 1,
        explanation:
          '令 $F(x) = x e^x - 2$，其在 $[0,1]$ 连续。$F(0) = -2 < 0$，$F(1) = e - 2 > 0$，由零点定理在 $(0,1)$ 内至少有一实根；又当 $x \\in (0,1)$ 时 $x$ 与 $e^x$ 均为正且严格递增，故 $F(x)$ 严格递增，根唯一！',
        keyPoint: '零点定理 + 单调性证唯一根',
      },
      {
        id: 'q4-4',
        prompt: '若 $\\lim_{x \\to 1} \\frac{x^2 + ax + b}{1 - x} = 1$，则常数 $a, b$ 的值分别为：',
        options: [
          '$a = -3,\\; b = 2$',
          '$a = -1,\\; b = 0$',
          '$a = 3,\\; b = -4$',
          '$a = -2,\\; b = 1$',
        ],
        correctIndex: 0,
        explanation:
          '分母 $1 - x \\to 0$ 且极限为有限值 $1$，故分子极限必为 $0$，即 $1 + a + b = 0 \\implies b = -a - 1$。代入分子因式分解：$x^2 + ax - a - 1 = (x - 1)(x + a + 1)$，约去 $(1-x)$ 得 $\\lim_{x\\to 1} -(x + a + 1) = -(a + 2) = 1 \\implies a = -3,\\; b = 2$。',
        keyPoint: '已知极限值反求待定参数',
      },
    ],
  },
]
