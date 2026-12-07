import type {
  MathFlashcardItem,
  MathKnowledgeItem,
  MathQuestLevel,
  MathTechniqueItem,
} from '../../types/learning'

export interface ChapterContentData {
  id: number
  code: string
  title: string
  subtitle: string
  keyFormula: string
  sections: { code: string; title: string }[]
  knowledge: MathKnowledgeItem[]
  techniques: MathTechniqueItem[]
  flashcards: MathFlashcardItem[]
  quests: MathQuestLevel[]
}

// ============================================================
// 第 2 章：导数与微分
// ============================================================
export const CH2_CONTENT: ChapterContentData = {
  id: 2,
  code: '第 2 章',
  title: '导数与微分',
  subtitle: '瞬间变化率、链式传递与局部线性近似',
  keyFormula: "f'(x_0) = \\lim_{\\Delta x \\to 0} \\frac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}",
  sections: [
    { code: '全部', title: '全部 6 节' },
    { code: '2.1', title: '导数的概念' },
    { code: '2.2', title: '求导法则与基本公式' },
    { code: '2.3', title: '高阶导数' },
    { code: '2.4', title: '隐函数与参数方程求导' },
    { code: '2.5', title: '微分及其应用' },
    { code: '2.6', title: '切线法线与相关变化率' },
  ],
  knowledge: [
    {
      id: 'k-2-1-def',
      section: '2.1',
      sectionTitle: '第1节 导数的概念',
      title: '导数定义、单侧导数与可导必连续',
      tag: '核心定义',
      summary:
        '函数 $y = f(x)$ 在 $x_0$ 处可导的充要条件是左导数 $f\'_-(x_0)$ 与右导数 $f\'_+(x_0)$ 均存在且相等。几何上，$f\'(x_0)$ 是曲线在点 $(x_0, f(x_0))$ 处的切线斜率。**可导必然连续，但连续未必可导**（如 $y = |x|$ 在 $x = 0$ 处连续但有尖角不可导）。',
      formula:
        "f'(x_0) = \\lim_{x \\to x_0} \\frac{f(x) - f(x_0)}{x - x_0} \\iff f'_-(x_0) = f'_+(x_0)",
      intuition:
        '把曲线在 $x_0$ 处无限放大：若最终拉成一条唯一的直线，就说明可导，直线斜率即导数；若始终留着一个折角（如 $|x|$），就不可导。',
      pitfall:
        '判断分段函数在分界点可导时，切忌直接对两边解析式求导再代入！必须先检验连续性，再用导数定义计算左右导数（或证明导函数单侧极限存在）。',
    },
    {
      id: 'k-2-2-rules',
      section: '2.2',
      sectionTitle: '第2节 求导法则与基本公式',
      title: '四则运算、复合函数链式法则与反函数求导',
      tag: '重要公式',
      summary:
        '牢记全部 $16$ 个基本初等函数导数公式。复合函数 $y = f(g(x))$ 按“由外向内逐层剥皮再相乘”的链式法则求导；严格单调且导数非零的反函数 $x = f^{-1}(y)$，其导数等于原函数导数的倒数。',
      formula:
        "\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{\\mathrm{d}y}{\\mathrm{d}u}\\cdot\\frac{\\mathrm{d}u}{\\mathrm{d}x}, \\qquad \\left(f^{-1}\\right)'(y_0) = \\frac{1}{f'(x_0)} \\;(f'(x_0) \\ne 0)",
      intuition:
        '链式法则就像齿轮传动：大齿轮转一圈带动中齿轮转 $g\'(x)$ 圈，中齿轮每转一圈带动小齿轮转 $f\'(u)$ 圈，总传动比就是两者乘积。',
      pitfall:
        '商的求导公式 $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$ 分子中间是**减号**；反函数二阶导不是原函数二阶导的倒数，而是 $\\frac{\\mathrm{d}^2 x}{\\mathrm{d}y^2} = -\\frac{f\'\'(x)}{\\left[f\'(x)\\right]^3}$！',
    },
    {
      id: 'k-2-3-higher',
      section: '2.3',
      sectionTitle: '第3节 高阶导数',
      title: '常见函数 $n$ 阶导数与莱布尼茨（Leibniz）公式',
      tag: '高频考点',
      summary:
        '高阶导数可通过归纳前几阶规律得到，如 $(e^{ax})^{(n)} = a^n e^{ax}$、$(\\sin x)^{(n)} = \\sin\\left(x + \\frac{n\\pi}{2}\\right)$、$\\left(\\ln(1+x)\\right)^{(n)} = (-1)^{n-1}\\frac{(n-1)!}{(1+x)^n}$。两个函数乘积的 $n$ 阶导数由类二项式定理的莱布尼茨公式给出。',
      formula:
        '(uv)^{(n)} = \\sum_{k=0}^{n} \\binom{n}{k} u^{(n-k)} v^{(k)}',
      intuition:
        '莱布尼茨公式与牛顿二项式 $(a+b)^n$ 形式完全一致，只是把“幂次”换成了“求导阶数”，并把多项式因子放在 $v$ 位使其迅速求导归零。',
      pitfall:
        '记清 $k=0$ 时 $v^{(0)} = v$ 是原函数本身而非 $1$！使用 $(\\ln(ax+b))^{(n)}$ 时，别漏掉链式法则乘出的 $a^n$。',
    },
    {
      id: 'k-2-4-implicit',
      section: '2.4',
      sectionTitle: '第4节 隐函数与参数方程求导',
      title: '隐函数求导法与对数求导法',
      tag: '高频考点',
      summary:
        '对由方程 $F(x, y) = 0$ 确定的隐函数 $y = y(x)$，方程两端同时对 $x$ 求导（把 $y$ 看作 $x$ 的复合函数，遇到 $y$ 求导必乘 $y\'$），再解出 $y\'$。遇到幂指函数 $u(x)^{v(x)}$ 或多项连乘连除式，先两边取自然对数再隐函数求导。',
      formula:
        "y = u(x)^{v(x)} \\implies \\ln y = v(x)\\ln u(x) \\implies y' = u^v\\left(v'\\ln u + v\\frac{u'}{u}\\right)",
      intuition:
        '隐函数求导不必费力把 $y$ 显式解出来，直接沿着约束曲线 $F(x,y)=0$ 追踪微小的 $\\mathrm{d}x$ 与 $\\mathrm{d}y$ 联动比例即可。',
      pitfall:
        '求隐函数在某点 $(x_0, y_0)$ 处的二阶导 $y\'\'(x_0)$ 时，直接对一阶导方程再次求导后立即代入 $(x_0, y_0, y\'(x_0))$，比先化简出 $y\'$ 的分式再求商的导数快 $5$ 倍且不易算错！',
    },
    {
      id: 'k-2-4-param',
      section: '2.4',
      sectionTitle: '第4节 隐函数与参数方程求导',
      title: '参数方程求一阶、二阶导数',
      tag: '高频考点',
      summary:
        '对于参数曲线 $\\begin{cases} x = \\varphi(t) \\\\ y = \\psi(t) \\end{cases}$（$\\varphi\'(t) \\ne 0$），一阶导为 $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{\\psi\'(t)}{\\varphi\'(t)}$；求二阶导时必须把 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ 对 $t$ 求导后**再除以 $\\varphi\'(t)$**！极坐标曲线 $r = r(\\theta)$ 可转化为 $x = r(\\theta)\\cos\\theta,\\; y = r(\\theta)\\sin\\theta$ 处理。',
      formula:
        "\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{\\psi'(t)}{\\varphi'(t)}, \\qquad \\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2} = \\frac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\frac{\\psi'(t)}{\\varphi'(t)}\\right)\\cdot\\frac{1}{\\varphi'(t)} = \\frac{\\psi''(t)\\varphi'(t) - \\psi'(t)\\varphi''(t)}{\\left[\\varphi'(t)\\right]^3}",
      intuition:
        '一阶导 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ 是关于时间 $t$ 的函数；想知道斜率随水平坐标 $x$ 的变化率，必须先把斜率对时间 $t$ 求导，再除以水平速度 $\\frac{\\mathrm{d}x}{\\mathrm{d}t}$。',
      pitfall:
        '期末头号易错点：算二阶导 $\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}$ 时千万不能写成 $\\frac{\\psi\'\'(t)}{\\varphi\'\'(t)}$，也别忘了最后再除以一次 $x\'(t)$！',
    },
    {
      id: 'k-2-5-diff',
      section: '2.5',
      sectionTitle: '第5节 微分及其应用',
      title: '微分定义、可微与可导等价性及形式不变性',
      tag: '核心定理',
      summary:
        '若 $\\Delta y = A\\Delta x + o(\\Delta x)$，则称 $f$ 在 $x_0$ 处可微，线性主部 $\\mathrm{d}y = A\\Delta x$ 称为微分。对一元函数：**可微 $\\iff$ 可导**，且 $\\mathrm{d}y = f\'(x_0)\\,\\mathrm{d}x$。无论 $u$ 是自变量还是中间变量，总有 $\\mathrm{d}y = f\'(u)\\,\\mathrm{d}u$（一阶微分形式不变性）。',
      formula:
        "\\Delta y = f'(x_0)\\Delta x + o(\\Delta x), \\qquad \\mathrm{d}y = f'(u)\\,\\mathrm{d}u",
      intuition:
        '增量 $\\Delta y$ 是曲线上真实的高度变化，微分 $\\mathrm{d}y$ 是切线上的高度变化；当 $\\Delta x$ 很小时，切线高度就能以极高精度代替曲线高度（局部线性化）。',
      pitfall:
        '一阶微分具有形式不变性，但**二阶微分不具有形式不变性**！若 $u$ 是中间变量，$\\mathrm{d}^2 y = f\'\'(u)(\\mathrm{d}u)^2 + f\'(u)\\,\\mathrm{d}^2 u$。',
    },
    {
      id: 'k-2-6-tangent',
      section: '2.6',
      sectionTitle: '第6节 切线法线与相关变化率',
      title: '切线方程、法线方程与相关变化率',
      tag: '高频考点',
      summary:
        '曲线 $y = f(x)$ 在点 $(x_0, y_0)$ 处若 $f\'(x_0)$ 存在，切线方程为 $y - y_0 = f\'(x_0)(x - x_0)$；当 $f\'(x_0) \\ne 0$ 时，法线方程为 $y - y_0 = -\\frac{1}{f\'(x_0)}(x - x_0)$。相关变化率问题则是将几何/物理变量关系式两边对时间 $t$ 求导。',
      formula:
        "y - y_0 = f'(x_0)(x - x_0), \\qquad y - y_0 = -\\frac{1}{f'(x_0)}(x - x_0) \\;(f'(x_0) \\ne 0)",
      intuition:
        '法线与切线垂直，斜率之积为 $-1$；若切线水平（$f\'(x_0)=0$），则法线是铅直线 $x = x_0$。',
      pitfall:
        '注意审题区分“在点 $(x_0, y_0)$ 处的切线”与“过点 $(x_1, y_1)$ 的切线”：前者点就在曲线上，后者点可能在曲线外，需先设切点 $(x_0, f(x_0))$！',
    },
  ],
  techniques: [
    {
      id: 'tech-2-piecewise',
      badge: '必杀技 01',
      title: '分段函数可导性“先连后导”两步绝杀',
      scenario: '已知含参数分段函数（常含变上限积分）在分界点 $x_0$ 可导，求参数值及导函数 $f\'(x)$（武大期末高频大题）。',
      steps: [
        '第一步【用连续列方程】：可导必连续，先算左极限 $f(x_0^-)$、右极限 $f(x_0^+)$ 与函数值 $f(x_0)$，令三者相等得第一个方程。',
        '第二步【用定义求左右导】：按导数定义分别计算 $f\'_-(x_0) = \\lim_{x\\to x_0^-}\\frac{f(x)-f(x_0)}{x-x_0}$ 与 $f\'_+(x_0) = \\lim_{x\\to x_0^+}\\frac{f(x)-f(x_0)}{x-x_0}$，令 $f\'_-(x_0) = f\'_+(x_0)$ 得第二个方程。',
        '第三步【完整写出导函数】：在非分界点直接套用求导法则，在分界点补上刚才求出的 $f\'(x_0)$。',
      ],
      keyFormula:
        "\\begin{cases} f(x_0^-) = f(x_0^+) = f(x_0) \\\\ f'_-(x_0) = f'_+(x_0) \\end{cases}",
      exampleTitle: '【武大 2021-2022 期末真题】$f(x) = \\begin{cases} ax + b, & x > 0 \\\\ \\int_0^x e^{t^2}\\,\\mathrm{d}t, & x \\le 0 \\end{cases}$ 在 $x=0$ 可导，求 $a, b$',
      exampleSteps: [
        '由连续性：$f(0) = \\int_0^0 e^{t^2}\\,\\mathrm{d}t = 0$，$f(0^+) = b$，故 $b = 0$。',
        '求左右导数：右侧 $f\'_+(0) = \\lim_{x\\to 0^+}\\frac{ax - 0}{x} = a$；左侧由洛必达法则或变限积分求导得 $f\'_-(0) = \\lim_{x\\to 0^-}\\frac{\\int_0^x e^{t^2}\\,\\mathrm{d}t}{x} = e^0 = 1$。',
        '由 $f\'_+(0) = f\'_-(0)$ 得 $a = 1$，且 $f\'(x) = \\begin{cases} 1, & x > 0 \\\\ e^{x^2}, & x \\le 0 \\end{cases}$。',
      ],
      warning: '遇到 $x^2\\sin\\frac{1}{x}$ 这类导函数在分界点不连续的函数，绝对不能用“先求导再取极限”，只能回归导数定义！',
    },
    {
      id: 'tech-2-implicit-2nd',
      badge: '必杀技 02',
      title: '隐函数二阶导“不化简直接二导”法',
      scenario: '由方程 $F(x, y) = 0$ 确定 $y(x)$，要求计算某特定点 $(x_0, y_0)$ 处的 $y\'(x_0)$ 与 $y\'\'(x_0)$。',
      steps: [
        '把 $x_0$ 代入原方程求出对应的 $y_0$（题目常已给出）。',
        '方程两边对 $x$ 求导一次得一阶隐式关系式，直接代入 $(x_0, y_0)$ 算出数值 $y\'(x_0)$。',
        '切勿把 $y\'$ 解成分式再求导！直接对未化简的一阶隐式方程**再对 $x$ 求导一次**，立即代入 $x_0, y_0, y\'(x_0)$ 解一元一次方程即得 $y\'\'(x_0)$！',
      ],
      keyFormula:
        "\\text{原方程} \\xrightarrow{\\frac{\\mathrm{d}}{\\mathrm{d}x}} \\Phi(x, y, y') = 0 \\xrightarrow{\\frac{\\mathrm{d}}{\\mathrm{d}x}} \\Psi(x, y, y', y'') = 0",
      exampleTitle: '【武大 2021-2022 期末真题】由 $\\sin y + x - 2y = 0$ 确定 $y(x)$，求 $y\'(0)$ 与 $y\'\'(0)$',
      exampleSteps: [
        '代入 $x=0$ 得 $\\sin y - 2y = 0$，由单调性知唯一解 $y(0) = 0$。',
        '两边对 $x$ 求导：$\\cos y \\cdot y\' + 1 - 2y\' = 0$。代入 $x=0, y=0$ 得 $y\'(0) + 1 - 2y\'(0) = 0 \\implies y\'(0) = 1$。',
        '直接对 $\\cos y \\cdot y\' + 1 - 2y\' = 0$ 再求导：$-\\sin y \\cdot (y\')^2 + \\cos y \\cdot y\'\' - 2y\'\' = 0$。代入 $y=0, y\'(0)=1$ 得 $0 + y\'\'(0) - 2y\'\'(0) = 0 \\implies y\'\'(0) = 0$。',
      ],
      warning: '如果题目要求讨论点 $(0,0)$ 附近凹凸性而 $y\'\'(0)=0$，需写出 $y\'\' = \\frac{\\sin y\\cdot(y\')^2}{\\cos y - 2}$，结合 $y\'(0)=1>0$ 分析 $x$ 左右两侧 $y$ 的符号变化！',
    },
    {
      id: 'tech-2-logdiff',
      badge: '必杀技 03',
      title: '幂指函数与复杂连乘式“对数求导法”',
      scenario: '函数形如 $y = u(x)^{v(x)}$ 或包含大量乘除、开方、幂次，如 $y = \\frac{(x+1)^3\\sqrt{x-2}}{(2x+1)^4}$。',
      steps: [
        '两端取绝对值的自然对数 $\\ln|y|$，利用对数运算法则把乘变加、除变减、幂次搬到前面。',
        '方程两边对 $x$ 求导，左边恒得 $\\frac{y\'}{y}$，右边每一项都是极其简单的分式求导。',
        '两边同乘 $y$ 并把 $y$ 的原始表达式代回，即可得最终导数。',
      ],
      keyFormula:
        "\\frac{y'}{y} = (\\ln|y|)' \\implies y' = y\\cdot (\\ln|y|)'",
      exampleTitle: '求幂指函数 $y = x^{\\sin x} \\;(x > 0)$ 的导数',
      exampleSteps: [
        '两边取对数：$\\ln y = \\sin x \\cdot \\ln x$。',
        '两边对 $x$ 求导：$\\frac{y\'}{y} = \\cos x \\cdot \\ln x + \\frac{\\sin x}{x}$。',
        '乘回 $y$ 得：$y\' = x^{\\sin x}\\left(\\cos x \\cdot \\ln x + \\frac{\\sin x}{x}\\right)$。',
      ],
      warning: '千万不要把 $x^x$ 当成幂函数求导写成 $x\\cdot x^{x-1}$，也不要当成指数函数写成 $x^x\\ln x$！正确结果是两者之和：$x^x(\\ln x + 1)$。',
    },
    {
      id: 'tech-2-leibniz',
      badge: '必杀技 04',
      title: '莱布尼茨公式“截断多项式”高阶求导',
      scenario: '求形如 $y = P_m(x)\\cdot g(x)$（多项式乘指数/三角/对数）在某点的 $n$ 阶导数。',
      steps: [
        '把容易写出任意阶导数的 $g(x)$ 放在 $u$ 位，把低次多项式 $P_m(x)$ 放在 $v$ 位。',
        '因为 $m$ 次多项式的 $m+1$ 阶及以上导数全为 $0$，莱布尼茨展开式自动在 $k = m$ 处截断，只剩 $m+1$ 项！',
        '若只求 $x = 0$ 处的 $n$ 阶导，往往多项式各阶导在 $x = 0$ 处大部分也为 $0$，甚至只需算 $1$ 项！',
      ],
      keyFormula:
        "\\left[x^2 g(x)\\right]^{(n)} = x^2 g^{(n)}(x) + 2n x g^{(n-1)}(x) + n(n-1) g^{(n-2)}(x)",
      exampleTitle: '求 $y = x^2 e^{2x}$ 的 $n$ 阶导数 $y^{(n)}$ 及 $y^{(10)}(0)$',
      exampleSteps: [
        '令 $u = e^{2x}$，$v = x^2$，则 $u^{(k)} = 2^k e^{2x}$，$v\' = 2x$，$v\'\' = 2$，$v^{(k)} = 0 \\;(k \\ge 3)$。',
        '由莱布尼茨公式：$y^{(n)} = x^2\\cdot 2^n e^{2x} + n(2x)\\cdot 2^{n-1} e^{2x} + \\frac{n(n-1)}{2}\\cdot 2\\cdot 2^{n-2} e^{2x}$。',
        '化简得 $y^{(n)} = 2^{n-2} e^{2x}\\left[4x^2 + 4nx + n(n-1)\\right]$；令 $n=10, x=0$ 得 $y^{(10)}(0) = 2^8 \\cdot 90 = 23040$。',
      ],
      warning: '展开组合数 $\\binom{n}{2} = \\frac{n(n-1)}{2}$ 时，注意别漏写分母 $2$，也别把 $u$ 的阶数写错（$u$ 和 $v$ 的阶数之和必须恒等于 $n$）。',
    },
  ],
  flashcards: [
    {
      id: 'fc-2-1',
      category: '概念辨析',
      frontTitle: '可导、可微、连续三者的关系（一元函数）',
      frontBody: '对于一元函数 $y = f(x)$，在点 $x_0$ 处“可导”、“可微”、“连续”三者之间谁能推谁？',
      backTitle: '可导 $\\iff$ 可微 $\\implies$ 连续',
      backBody: '一元函数中可导与可微完全等价，且都能推出连续；但连续不能推出可导（反例：$y = |x|$ 在 $x = 0$ 处连续但不可导）。',
      mnemonic: '口诀：一元导微是一家，导必连、连未必导。',
    },
    {
      id: 'fc-2-2',
      category: '概念辨析',
      frontTitle: '导数定义增量极限的经典陷阱',
      frontBody: '若极限 $\\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0 - h)}{2h}$ 存在，能否推出 $f(x)$ 在 $x_0$ 处可导？',
      backTitle: '不能！（只能说明对称导数存在）',
      backBody: '反例：$f(x) = |x|$ 在 $x_0 = 0$ 处，分子 $|h| - |-h| \\equiv 0$，极限为 $0$，但 $f(x)$ 在 $0$ 处并不可导！导数定义要求动点 $x_0+h$ 与**定点 $f(x_0)$**作差。',
      mnemonic: '识别真导数：一动一定才算数，两动相减要小心！',
    },
    {
      id: 'fc-2-3',
      category: '核心公式',
      frontTitle: '反三角与双曲函数必背导数',
      frontBody: '写出 $\\arcsin x$、$\\arctan x$、$\\sinh x$、$\\cosh x$、$\\sec x$ 的导数。',
      backTitle: '高频求导与积分互逆基石',
      backBody: '$$(\\arcsin x)\' = \\frac{1}{\\sqrt{1-x^2}}, \\quad (\\arctan x)\' = \\frac{1}{1+x^2}$$$$(\\sinh x)\' = \\cosh x, \\quad (\\cosh x)\' = \\sinh x, \\quad (\\sec x)\' = \\sec x\\tan x$$',
      mnemonic: '$\\cosh x$ 求导不带负号，区别于 $\\cos x$！',
    },
    {
      id: 'fc-2-4',
      category: '核心公式',
      frontTitle: '参数方程二阶导数公式',
      frontBody: '已知 $\\begin{cases} x = \\varphi(t) \\\\ y = \\psi(t) \\end{cases}$，写出 $\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}$ 的公式。',
      backTitle: '对 $t$ 求导后务必再除以 $\\varphi\'(t)$',
      backBody: '$$\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2} = \\frac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\frac{\\psi\'(t)}{\\varphi\'(t)}\\right) \\cdot \\frac{1}{\\varphi\'(t)} = \\frac{\\psi\'\'(t)\\varphi\'(t) - \\psi\'(t)\\varphi\'\'(t)}{\\left[\\varphi\'(t)\\right]^3}$$',
      mnemonic: '口诀：一阶比值再导 $t$，别忘除个 $x\'(t)$！',
    },
    {
      id: 'fc-2-5',
      category: '核心公式',
      frontTitle: '幂指函数 $y = u(x)^{v(x)}$ 的导数结构',
      frontBody: '快速写出 $y = x^x \\;(x > 0)$ 的导数，并总结 $u^v$ 的求导规律。',
      backTitle: '$(x^x)\' = x^x(\\ln x + 1)$',
      backBody: '把 $u^v$ 看成“先当幂函数求导 $+$ 再当指数函数求导”之和：$$(u^v)\' = v u^{v-1} u\' + u^v \\ln u \\cdot v\'$$',
      mnemonic: '口诀：幂函数求一次 $+$ 指数函数求一次，永不漏项！',
    },
    {
      id: 'fc-2-6',
      category: '核心公式',
      frontTitle: '四大常用函数的 $n$ 阶导数',
      frontBody: '写出 $\\sin(ax)$、$\\cos(ax)$、$\\frac{1}{x+a}$、$\\ln(x+a)$ 的 $n$ 阶导数公式。',
      backTitle: '高阶求导四大模板',
      backBody: '$$(\\sin ax)^{(n)} = a^n\\sin\\left(ax + \\frac{n\\pi}{2}\\right), \\quad (\\cos ax)^{(n)} = a^n\\cos\\left(ax + \\frac{n\\pi}{2}\\right)$$$$\\left(\\frac{1}{x+a}\\right)^{(n)} = \\frac{(-1)^n n!}{(x+a)^{n+1}}, \\quad \\left(\\ln(x+a)\\right)^{(n)} = \\frac{(-1)^{n-1}(n-1)!}{(x+a)^n}$$',
      mnemonic: '正余弦每导一次加 $\\frac{\\pi}{2}$；对数导一次就变成 $\\frac{1}{x+a}$ 降一阶！',
    },
    {
      id: 'fc-2-7',
      category: '核心公式',
      frontTitle: '反函数的一阶与二阶导数',
      frontBody: '设 $x = \\varphi(y)$ 是 $y = f(x)$ 的反函数，写出 $\\varphi\'(y)$ 与 $\\varphi\'\'(y)$ 用 $f\', f\'\'$ 表示的公式。',
      backTitle: '一阶取倒数，二阶带负号除立方',
      backBody: '$$\\frac{\\mathrm{d}x}{\\mathrm{d}y} = \\frac{1}{f\'(x)}, \\qquad \\frac{\\mathrm{d}^2 x}{\\mathrm{d}y^2} = \\frac{\\mathrm{d}}{\\mathrm{d}x}\\left(\\frac{1}{f\'(x)}\\right)\\cdot\\frac{\\mathrm{d}x}{\\mathrm{d}y} = -\\frac{f\'\'(x)}{\\left[f\'(x)\\right]^3}$$',
      mnemonic: '记住二阶导分母是 $[f\'(x)]^3$，因为链式法则多乘了一次 $\\frac{\\mathrm{d}x}{\\mathrm{d}y}$！',
    },
    {
      id: 'fc-2-8',
      category: '易错反例',
      frontTitle: '绝对值因子的可导性快判法',
      frontBody: '设 $f(x) = |x - a|\\cdot g(x)$，其中 $g(x)$ 在 $x = a$ 处连续，则 $f(x)$ 在 $x = a$ 处可导的充要条件是什么？',
      backTitle: '充要条件是 $g(a) = 0$！',
      backBody: '由导数定义，$f\'_+(a) = g(a)$，$f\'_-(a) = -g(a)$。左右导数相等 $\\iff g(a) = -g(a) \\iff g(a) = 0$，此时 $f\'(a) = 0$。',
      mnemonic: '口诀：尖点 $|x-a|$ 想要变光滑，搭档必须在 $a$ 点归零压平它！',
    },
    {
      id: 'fc-2-9',
      category: '概念辨析',
      frontTitle: '一阶微分形式不变性的含义',
      frontBody: '什么叫做“一阶微分形式不变性”？它在积分中起到什么关键作用？',
      backTitle: '无论 $u$ 是自变量还是函数，都有 $\\mathrm{d}f(u) = f\'(u)\\,\\mathrm{d}u$',
      backBody: '若 $y = f(u)$ 且 $u = g(x)$，则 $\\mathrm{d}y = f\'(u)g\'(x)\\,\\mathrm{d}x = f\'(u)\\,\\mathrm{d}u$，形式与 $u$ 为自变量时完全相同。它正是第 4 章“凑微分法”的理论依据！',
      mnemonic: '微分算子 $\\mathrm{d}$ 可以像“链式自动伸缩管”一样自由包裹中间变量。',
    },
    {
      id: 'fc-2-10',
      category: '高频考点',
      frontTitle: '极坐标曲线转参数方程求切线斜率',
      frontBody: '已知极坐标曲线 $\\rho = \\rho(\\theta)$（如等角螺线 $\\rho = e^\\theta$），如何求其在直角坐标系下的 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$？',
      backTitle: '写成以 $\\theta$ 为参数的参数方程',
      backBody: '令 $x = \\rho(\\theta)\\cos\\theta,\\; y = \\rho(\\theta)\\sin\\theta$，则$$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{\\rho\'(\\theta)\\sin\\theta + \\rho(\\theta)\\cos\\theta}{\\rho\'(\\theta)\\cos\\theta - \\rho(\\theta)\\sin\\theta}$$',
      mnemonic: '极坐标不需死背公式，立刻写 $x=\\rho\\cos\\theta, y=\\rho\\sin\\theta$ 按参数方程求导！',
    },
  ],
  quests: [
    {
      id: 'quest-2-1',
      levelNumber: 1,
      title: '导数定义试炼场',
      subtitle: '导数增量极限、分段可导与绝对值尖点',
      difficulty: '入门',
      description: '精准识别导数定义的标准结构，避开“两动相减”与绝对值尖点陷阱。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'q2-1-1',
          prompt: '设函数 $f(x)$ 在 $x_0$ 处可导，则极限 $\\lim_{h \\to 0} \\frac{f(x_0 - 3h) - f(x_0)}{h}$ 等于：',
          options: ["$-3f'(x_0)$", "$3f'(x_0)$", "$-\\frac{1}{3}f'(x_0)$", "$f'(x_0)$"],
          correctIndex: 0,
          explanation:
            "令 $\\Delta x = -3h \\to 0$，则原式 $= -3\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x} = -3f'(x_0)$。",
          keyPoint: '导数定义的增量配凑',
        },
        {
          id: 'q2-1-2',
          prompt: '函数 $f(x) = (x^2 - 1)|x - 1|$ 在实数轴上不可导的点有几个？',
          options: ['$1$ 个（$x = 1$）', '$0$ 个（处处可导）', '$2$ 个（$x = \\pm 1$）', '$1$ 个（$x = -1$）'],
          correctIndex: 1,
          explanation:
            '绝对值疑点仅在 $x = 1$，将 $f(x)$ 写为 $|x-1|\\cdot g(x)$，其中 $g(x) = x^2 - 1$。因为 $g(1) = 0$，左右导数均为 $0$，故 $f(x)$ 在 $x = 1$ 处也可导，处处可导！',
          keyPoint: '含绝对值因子的可导性快判',
        },
        {
          id: 'q2-1-3',
          prompt: '【武大 2018-2019 期末真题改编】若 $f(x) = \\begin{cases} x^2 + \\sin x, & x < 0 \\\\ ax + b, & x \\ge 0 \\end{cases}$ 在 $x = 0$ 处可导，则 $(a, b)$ 为：',
          options: ['$(0, 0)$', '$(1, 1)$', '$(1, 0)$', '$(2, 0)$'],
          correctIndex: 2,
          explanation:
            "先由连续性：$f(0^-) = 0 = f(0) = b \\implies b = 0$；再求左右导数：$f'_-(0) = \\lim_{x\\to 0^-}\\frac{x^2+\\sin x}{x} = 1$，$f'_+(0) = a$，故 $a = 1$。",
          keyPoint: '分段函数可导性“先连后导”',
        },
        {
          id: 'q2-1-4',
          prompt: '已知 $f(x)$ 在 $x = 0$ 处满足 $\\lim_{x \\to 0} \\frac{f(x)}{x} = 2$ 且 $f(0) = 0$，则曲线 $y = f(x)$ 在原点处的法线方程为：',
          options: ['$y = 2x$', '$y = \\frac{1}{2}x$', '$y = -2x$', '$y = -\\frac{1}{2}x$'],
          correctIndex: 3,
          explanation:
            "由定义 $f'(0) = \\lim_{x\\to 0}\\frac{f(x)-f(0)}{x-0} = 2$，切线斜率为 $2$，故法线斜率为 $-\\frac{1}{2}$，过原点得 $y = -\\frac{1}{2}x$。",
          keyPoint: '导数几何意义与法线方程',
        },
      ],
    },
    {
      id: 'quest-2-2',
      levelNumber: 2,
      title: '隐式与参数迷宫',
      subtitle: '复合求导、隐函数求导与参数方程二阶导',
      difficulty: '进阶',
      description: '熟练驾驭链式法则、对数求导法以及参数曲线的高阶求导技巧。',
      badgeColor: 'blue',
      questions: [
        {
          id: 'q2-2-1',
          prompt: '设隐函数 $y = y(x)$ 由方程 $e^y + xy - e = 0$ 确定，则 $y\'(0)$ 等于：',
          options: ['$-\\frac{1}{e}$', '$\\frac{1}{e}$', '$-1$', '$-e$'],
          correctIndex: 0,
          explanation:
            "当 $x = 0$ 时，$e^y = e \\implies y(0) = 1$。原方程两边对 $x$ 求导：$e^y y' + y + xy' = 0$，代入 $x=0, y=1$ 得 $e y'(0) + 1 = 0 \\implies y'(0) = -\\frac{1}{e}$。",
          keyPoint: '隐函数一阶求导',
        },
        {
          id: 'q2-2-2',
          prompt: '已知参数方程 $\\begin{cases} x = t^2 + 1 \\\\ y = t^3 - 3t \\end{cases}$，则 $\\left.\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}\\right|_{t=1}$ 等于：',
          options: ['$\\frac{3}{4}$', '$\\frac{3}{2}$', '$3$', '$\\frac{1}{2}$'],
          correctIndex: 1,
          explanation:
            "$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{3t^2 - 3}{2t} = \\frac{3}{2}\\left(t - \\frac{1}{t}\\right)$。再对 $t$ 求导并除以 $x'(t) = 2t$：$\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2} = \\frac{3}{2}\\left(1 + \\frac{1}{t^2}\\right)\\cdot\\frac{1}{2t}$。代入 $t = 1$ 得 $\\frac{3}{2}\\cdot 2\\cdot\\frac{1}{2} = \\frac{3}{2}$。",
          keyPoint: '参数方程二阶导数',
        },
        {
          id: 'q2-2-3',
          prompt: '函数 $y = (\\sin x)^x \\;(0 < x < \\pi)$ 的导数 $y\'$ 为：',
          options: [
            '$x(\\sin x)^{x-1}\\cos x$',
            '$(\\sin x)^x\\ln\\sin x$',
            '$(\\sin x)^x(\\ln\\sin x + x\\cot x)$',
            '$(\\sin x)^x(\\ln\\sin x + x\\tan x)$',
          ],
          correctIndex: 2,
          explanation:
            "两边取对数 $\\ln y = x\\ln\\sin x$，对 $x$ 求导得 $\\frac{y'}{y} = \\ln\\sin x + x\\cdot\\frac{\\cos x}{\\sin x} = \\ln\\sin x + x\\cot x$，乘回 $y$ 即得正确答案。",
          keyPoint: '对数求导法',
        },
        {
          id: 'q2-2-4',
          prompt: '设 $f(x)$ 可导，$y = f(\\ln x)$，则微分 $\\mathrm{d}y$ 等于：',
          options: [
            "$\\frac{f'(\\ln x)}{x}\\,\\mathrm{d}x$",
            "$f'(\\ln x)\\,\\mathrm{d}x$",
            "$f'\\left(\\frac{1}{x}\\right)\\,\\mathrm{d}x$",
            "$\\frac{f'(x)}{x}\\,\\mathrm{d}x$",
          ],
          correctIndex: 0,
          explanation:
            "由一阶微分形式不变性，$\\mathrm{d}y = f'(\\ln x)\\,\\mathrm{d}(\\ln x) = \\frac{f'(\\ln x)}{x}\\,\\mathrm{d}x$。",
          keyPoint: '复合函数微分与形式不变性',
        },
      ],
    },
    {
      id: 'quest-2-3',
      levelNumber: 3,
      title: '高阶导数殿堂',
      subtitle: '莱布尼茨公式、极坐标二阶导与反函数高阶导',
      difficulty: 'Boss',
      description: '直击武大期末高阶求导与极坐标综合压轴考点！',
      badgeColor: 'rose',
      questions: [
        {
          id: 'q2-3-1',
          prompt: '设 $y = x^2 \\cos x$，则 $y^{(20)}(0)$ 的值为：',
          options: ['$-380$', '$380$', '$-400$', '$0$'],
          correctIndex: 0,
          explanation:
            "由莱布尼茨公式，$y^{(20)}(x) = x^2(\\cos x)^{(20)} + 20(2x)(\\cos x)^{(19)} + \\binom{20}{2}\\cdot 2\\cdot(\\cos x)^{(18)}$。代入 $x=0$ 前两项为 $0$，仅剩 $20\\times 19\\times \\cos(0 + 9\\pi) = 380\\times(-1) = -380$。",
          keyPoint: '莱布尼茨公式求某点高阶导',
        },
        {
          id: 'q2-3-2',
          prompt: '【武大 2020-2021 期末真题】等角螺线 $\\rho = e^\\theta$ 在 $\\theta = 0$ 处，直角坐标系下的 $\\left.\\frac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{\\theta=0}$ 等于：',
          options: ['$0$', '$1$', '$-1$', '$e$'],
          correctIndex: 1,
          explanation:
            "$x = e^\\theta\\cos\\theta,\\; y = e^\\theta\\sin\\theta$，则 $x'(\\theta) = e^\\theta(\\cos\\theta - \\sin\\theta)$，$y'(\\theta) = e^\\theta(\\sin\\theta + \\cos\\theta)$。代入 $\\theta = 0$ 得 $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{1}{1} = 1$。",
          keyPoint: '极坐标转参数方程求导',
        },
        {
          id: 'q2-3-3',
          prompt: '函数 $y = \\frac{1}{x^2 - 1}$ 的 $n$ 阶导数 $y^{(n)}$ 在 $x = 0$ 处的值（当 $n$ 为偶数时）为：',
          options: ['$n!$', '$(-1)^n n!$', '$-n!$', '$0$'],
          correctIndex: 2,
          explanation:
            "拆分部分分式：$y = \\frac{1}{2}\\left(\\frac{1}{x-1} - \\frac{1}{x+1}\\right)$，故 $y^{(n)} = \\frac{(-1)^n n!}{2}\\left(\\frac{1}{(x-1)^{n+1}} - \\frac{1}{(x+1)^{n+1}}\\right)$。代入 $x=0$ 且 $n$ 为偶数：$(-1)^n = 1$，$(-1)^{n+1} = -1$，得 $\\frac{n!}{2}(-1 - 1) = -n!$。",
          keyPoint: '部分分式法求有理函数 $n$ 阶导',
        },
        {
          id: 'q2-3-4',
          prompt: '设 $y = f(x)$ 严格单调且二阶可导，$f\'(x) \\ne 0$，其反函数为 $x = \\varphi(y)$。已知 $f(1)=2,\\; f\'(1)=2,\\; f\'\'(1)=4$，则 $\\varphi\'\'(2)$ 等于：',
          options: ['$\\frac{1}{4}$', '$-\\frac{1}{4}$', '$-2$', '$-\\frac{1}{2}$'],
          correctIndex: 3,
          explanation:
            "由反函数二阶导公式 $\\varphi''(y) = -\\frac{f''(x)}{\\left[f'(x)\\right]^3}$，代入 $x=1$（对应 $y=2$）得 $\\varphi''(2) = -\\frac{4}{2^3} = -\\frac{1}{2}$。",
          keyPoint: '反函数二阶导数公式',
        },
      ],
    },
  ],
}

// ============================================================
// 第 3 章：中值定理与导数的应用
// ============================================================
export const CH3_CONTENT: ChapterContentData = {
  id: 3,
  code: '第 3 章',
  title: '中值定理与导数的应用',
  subtitle: '罗尔、拉格朗日、洛必达、泰勒展开与函数性态全图景',
  keyFormula: "f(b) - f(a) = f'(\\xi)(b - a)",
  sections: [
    { code: '全部', title: '全部 8 节' },
    { code: '3.1', title: '微分中值定理' },
    { code: '3.2', title: '洛必达法则' },
    { code: '3.3', title: '泰勒公式' },
    { code: '3.4', title: '函数的单调性' },
    { code: '3.5', title: '极值与最值' },
    { code: '3.6', title: '曲线凹凸性与拐点' },
    { code: '3.7', title: '渐近线与函数作图' },
    { code: '3.8', title: '曲率' },
  ],
  knowledge: [
    {
      id: 'k-3-1-rolle',
      section: '3.1',
      sectionTitle: '第1节 微分中值定理',
      title: '费马（Fermat）引理与罗尔（Rolle）定理',
      tag: '核心定理',
      summary:
        '费马引理：可导函数在内部极值点处导数必为 $0$。罗尔定理：若 $f(x)$ 在 $[a, b]$ 连续、在 $(a, b)$ 可导，且端点值相等 $f(a) = f(b)$，则至少存在一点 $\\xi \\in (a, b)$ 使 $f\'(\\xi) = 0$。',
      formula:
        "f \\in C[a,b],\\; f \\text{ 在 } (a,b) \\text{ 可导},\\; f(a)=f(b) \\implies \\exists \\xi \\in (a,b),\\; f'(\\xi) = 0",
      intuition:
        '一段光滑的过山车轨道如果起点和终点海拔相同，中途至少有一个最高峰或最低谷处轨道是完全水平的。',
      pitfall:
        '罗尔定理的三个条件缺一不可！如 $f(x) = |x|$ 在 $[-1, 1]$ 上连续且 $f(-1)=f(1)$，但 $x=0$ 处不可导，就不存在水平切线。',
    },
    {
      id: 'k-3-1-lagrange',
      section: '3.1',
      sectionTitle: '第1节 微分中值定理',
      title: '拉格朗日（Lagrange）与柯西（Cauchy）中值定理',
      tag: '核心定理',
      summary:
        '拉格朗日中值定理架起了“函数增量”与“导数”的桥梁：$f(b)-f(a) = f\'(\\xi)(b-a)$。柯西中值定理将其推广到双函数情形（要求 $g\'(x) \\ne 0$），是证明洛必达法则与双中值问题的核心利器。',
      formula:
        "\\frac{f(b) - f(a)}{b - a} = f'(\\xi), \\qquad \\frac{f(b) - f(a)}{g(b) - g(a)} = \\frac{f'(\\xi)}{g'(\\xi)} \\quad (\\xi \\in (a, b))",
      intuition:
        '拉格朗日定理即“高速区间测速原理”：如果你全程平均车速是 $120\\,\\text{km/h}$，那么路途中至少有某一瞬间的瞬时速度恰好等于 $120\\,\\text{km/h}$。',
      pitfall:
        '柯西中值定理中，**同一中值点 $\\xi$** 同时出现在分子和分母中；若分别对 $f$ 和 $g$ 用拉格朗日定理，得到的 $\\xi_1, \\xi_2$ 一般不相等，不能混为一谈！',
    },
    {
      id: 'k-3-2-lhopital',
      section: '3.2',
      sectionTitle: '第2节 洛必达法则',
      title: '洛必达（L\'Hôpital）法则与七大未定式转化',
      tag: '高频考点',
      summary:
        '针对 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 型未定式，若 $\\lim \\frac{f\'(x)}{g\'(x)}$ 存在（或为 $\\infty$），则 $\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f\'(x)}{g\'(x)}$。其余五类未定式均可化归：$0\\cdot\\infty$ 倒一个下来；$\\infty - \\infty$ 通分或提公因式；$0^0,\\; 1^\\infty,\\; \\infty^0$ 一律取对数化为 $e^{v\\ln u}$。',
      formula:
        "\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f'(x)}{g'(x)} \\qquad \\left(\\frac{0}{0} \\text{ 或 } \\frac{\\infty}{\\infty}\\right)",
      intuition:
        '在终点同时归零（或同时奔向无穷）的两个量，谁的最终比值大，取决于它们冲向终点时的“瞬时速度之比”。',
      pitfall:
        '洛必达两大禁忌：① **不是 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 绝不能求导**（每步求导前必须先验型）；② $\\lim \\frac{f\'}{g\'}$ 不存在（如振荡）**不代表**原极限不存在（经典反例：$\\lim_{x\\to\\infty}\\frac{x+\\sin x}{x} = 1$）。',
    },
    {
      id: 'k-3-3-taylor',
      section: '3.3',
      sectionTitle: '第3节 泰勒公式',
      title: '带佩亚诺（Peano）与拉格朗日余项的泰勒公式',
      tag: '高频考点',
      summary:
        '用 $n$ 次多项式局部逼近光滑函数 $f(x)$：求极限时使用佩亚诺余项 $o\\left((x-x_0)^n\\right)$；做不等式证明或误差估计时使用拉格朗日余项 $\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$。务必熟背 $e^x,\\; \\sin x,\\; \\cos x,\\; \\ln(1+x),\\; (1+x)^\\alpha$ 的麦克劳林展开式。',
      formula:
        "f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!}(x - x_0)^k + R_n(x), \\qquad R_n^{\\text{Lagrange}} = \\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x - x_0)^{n+1}",
      intuition:
        '一阶泰勒是切线（匹配位置与斜率），二阶泰勒是贴合抛物线（再匹配弯曲度），阶数越高，多项式在 $x_0$ 附近就越像函数的“高精复刻克隆体”。',
      pitfall:
        '求极限展开时要遵循**“上下同阶原则”**：若分母是 $x^3$，分子中每一项都只需展到 $x^3$ 阶即可，展开不够会丢失主部，展开过多徒增计算量！',
    },
    {
      id: 'k-3-4-monotone',
      section: '3.4',
      sectionTitle: '第4节 函数的单调性',
      title: '导数符号与函数单调性判别法',
      tag: '核心定理',
      summary:
        '若 $f(x)$ 在区间 $I$ 上连续、在 $I$ 内可导且 $f\'(x) > 0$（或仅在有限个孤立点处 $f\'(x) = 0$，其余点 $f\'(x) > 0$），则 $f(x)$ 在 $I$ 上严格单调递增。利用单调性是证明不等式与判断方程根个数的最强常规武器。',
      formula:
        "f'(x) > 0 \\;(\\forall x \\in I) \\implies f(x) \\text{ 在 } I \\text{ 上严格单调递增}",
      intuition:
        '导数就是爬坡斜率：只要全程都在向上走（哪怕偶有一瞬停平，如 $y = x^3$ 在原点），海拔高度依然严格递增。',
      pitfall:
        '反过来，“严格递增 $\\not\\Rightarrow f\'(x) > 0$”，只能推出 $f\'(x) \\ge 0$（如 $f(x)=x^3$ 在 $x=0$ 处 $f\'(0)=0$）！',
    },
    {
      id: 'k-3-5-extrema',
      section: '3.5',
      sectionTitle: '第5节 极值与最值',
      title: '驻点、极值的第一与第二充分条件及闭区间最值',
      tag: '高频考点',
      summary:
        '极值只可能出现在**驻点**（$f\'(x_0)=0$）或**不可导点**。第一充分条件看 $f\'(x)$ 过 $x_0$ 左右是否变号（左正右负极大，左负右正极小）；第二充分条件：若 $f\'(x_0)=0$ 且 $f\'\'(x_0) < 0$ 则为极大值，$f\'\'(x_0) > 0$ 则为极小值。闭区间 $[a, b]$ 最值只需比较所有驻点、不可导点与端点 $a, b$ 的函数值。',
      formula:
        "f'(x_0) = 0 \\text{ 且 } f''(x_0) < 0 \\implies x_0 \\text{ 为极大值点}; \\qquad f''(x_0) > 0 \\implies x_0 \\text{ 为极小值点}",
      intuition:
        '在平顶山头（$f\'=0$），若曲线向下弯（$f\'\'<0$，像皱眉 ☹），那是山峰（极大值）；若向上弯（$f\'\'>0$，像微笑 ☺），那是山谷（极小值）。',
      pitfall:
        '当 $f\'(x_0)=0$ 且 $f\'\'(x_0)=0$ 时，第二充分条件失效，**不能下结论说不是极值**（如 $y=x^4$ 在 $0$ 处有极小值，而 $y=x^3$ 无极值），必须退回第一充分条件！',
    },
    {
      id: 'k-3-6-convex',
      section: '3.6',
      sectionTitle: '第6节 曲线凹凸性与拐点',
      title: '曲线凹凸性判定与拐点（含高数教材约定）',
      tag: '高频考点',
      summary:
        '在齐民友教材及国内高数通用约定中：在区间 $I$ 内若 $f\'\'(x) > 0$，曲线为**凹弧（下凸，开口向上）**；若 $f\'\'(x) < 0$，曲线为**凸弧（上凸，开口向下）**。凹凸分界点 $(x_0, f(x_0))$ 称为**拐点**，其充要条件是 $f\'\'(x)$ 在 $x_0$ 左右两侧异号。',
      formula:
        "f''(x) > 0 \\implies \\text{曲线上凹（切线在曲线下方）}; \\qquad f''(x) < 0 \\implies \\text{曲线上凸（切线在曲线上方）}",
      intuition:
        '想象一个碗：能盛水（$f\'\'>0$）叫凹（下凸），扣过来倒水（$f\'\'<0$）叫凸（上凸）；拐点就是曲线从“向左拐”切换成“向右拐”的换挡点（此时切线穿过曲线）。',
      pitfall:
        '两大细节：① **拐点是二维坐标点 $(x_0, f(x_0))$**，别只写横坐标 $x_0$！② $f\'\'(x_0)=0$ 既不是拐点的充分条件（如 $y=x^4$）也不是必要条件（不可导点如 $y=x^{\\frac{1}{3}}$ 在原点也是拐点）。',
    },
    {
      id: 'k-3-7-asymp',
      section: '3.7',
      sectionTitle: '第7–8节 渐近线与曲率',
      title: '三类渐近线求法与平面曲线曲率公式',
      tag: '重要公式',
      summary:
        '铅直渐近线找 $\\lim_{x\\to x_0^\\pm} f(x) = \\infty$；水平渐近线算 $\\lim_{x\\to \\pm\\infty} f(x) = C$；斜渐近线 $y = kx + b$ 由 $k = \\lim_{x\\to \\pm\\infty}\\frac{f(x)}{x}$ 与 $b = \\lim_{x\\to \\pm\\infty}[f(x)-kx]$ 确定（$x\\to +\\infty$ 与 $x\\to -\\infty$ 须分开求！）。曲率 $K$ 刻画曲线弯曲剧烈程度。',
      formula:
        "k = \\lim_{x \\to \\infty} \\frac{f(x)}{x}, \\quad b = \\lim_{x \\to \\infty}[f(x) - kx]; \\qquad K = \\frac{|y''|}{\\left(1 + (y')^2\\right)^{\\frac{3}{2}}}, \\quad R = \\frac{1}{K}",
      intuition:
        '曲率半径 $R = \\frac{1}{K}$ 就是在该点与曲线贴合得最紧密的“密切圆”半径：弯道越急，密切圆越小，曲率 $K$ 越大。',
      pitfall:
        '求渐近线时，同一方向（如 $x \\to +\\infty$）上水平渐近线与斜渐近线互斥，但 $x \\to +\\infty$ 和 $x \\to -\\infty$ 完全可以各自拥有不同的渐近线（如 $y = \\arctan x$ 或 $y = \\sqrt{x^2+1}$）！',
    },
  ],
  techniques: [
    {
      id: 'tech-3-rolle-aux',
      badge: '必杀技 01',
      title: '罗尔定理辅助函数“逆向积分构造法”',
      scenario: '证明存在 $\\xi \\in (a, b)$ 使含 $f\'(\\xi)$ 与 $f(\\xi)$ 的等式成立（如 $f\'(\\xi) + \\lambda f(\\xi) = 0$ 或 $x f\'(\\xi) + k f(\\xi) = 0$）。',
      steps: [
        '把待证式中的 $\\xi$ 全部换成 $x$，得到一个微分方程。',
        '用分离变量法或一阶线性积分因子法求出其隐式通解 $G(x, f(x)) = C$。',
        '直接令辅助函数 $F(x) = G(x, f(x))$，验证 $F(a) = F(b)$ 并应用罗尔定理，求导即得目标结论！',
      ],
      keyFormula:
        "\\begin{aligned} f' + k f = 0 &\\to F(x) = e^{kx} f(x) \\\\ x f' + k f = 0 &\\to F(x) = x^k f(x) \\\\ f' + g'(x) f = 0 &\\to F(x) = e^{g(x)} f(x) \\end{aligned}",
      exampleTitle: '设 $f \\in C[0,1]$ 在 $(0,1)$ 可导，$f(0)=0, f(1)=0$，证 $\\exists \\xi \\in (0,1)$ 使 $f\'(\\xi) + 2\\xi f(\\xi) = 0$',
      exampleSteps: [
        '识别形式 $f\'(x) + g\'(x)f(x) = 0$，其中 $g\'(x) = 2x \\implies g(x) = x^2$。',
        '构造辅助函数 $F(x) = e^{x^2} f(x)$，其在 $[0,1]$ 连续、$(0,1)$ 可导。',
        '计算端点值：$F(0) = e^0 f(0) = 0$，$F(1) = e^1 f(1) = 0$。由罗尔定理，$\\exists \\xi\\in(0,1)$ 使 $F\'(\\xi) = e^{\\xi^2}[f\'(\\xi) + 2\\xi f(\\xi)] = 0$，约去正因子 $e^{\\xi^2}$ 即证！',
      ],
      warning: '看到 $f\'(\\xi)g(\\xi) - f(\\xi)g\'(\\xi) = 0$ 构造商 $\\frac{f(x)}{g(x)}$；看到加号构造积 $f(x)g(x)$！',
    },
    {
      id: 'tech-3-taylor-limit',
      badge: '必杀技 02',
      title: '泰勒展开“上下同阶”通杀高阶未定式',
      scenario: '加减法出现高阶相消（如 $x - \\sin x$、$e^x - 1 - x - \\frac{1}{2}x^2$），洛必达要算 3–4 次非常容易算错。',
      steps: [
        '先看分母（或分子）中单项式的最低次幂 $x^k$，确定展开的目标阶数 $k$。',
        '把分子中所有初等函数按麦克劳林公式统一展开到 $x^k$ 项 $+$ $o(x^k)$。',
        '合并同类项，低阶项会自动完美抵消，直接读取 $x^k$ 的系数比即可秒出答案！',
      ],
      keyFormula:
        "\\sin x = x - \\frac{x^3}{6} + o(x^3), \\quad \\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} + o(x^4), \\quad e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + o(x^3)",
      exampleTitle: '求极限 $\\lim_{x \\to 0} \\frac{\\cos x - e^{-\\frac{x^2}{2}}}{x^4}$',
      exampleSteps: [
        '分母是 $x^4$，目标展开阶数为 $4$ 阶。',
        '分子两项分别展开：$\\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} + o(x^4)$；$e^{-\\frac{x^2}{2}} = 1 - \\frac{x^2}{2} + \\frac{1}{2}\\left(-\\frac{x^2}{2}\\right)^2 + o(x^4) = 1 - \\frac{x^2}{2} + \\frac{x^4}{8} + o(x^4)$。',
        '相减得 $\\left(\\frac{1}{24} - \\frac{1}{8}\\right)x^4 + o(x^4) = -\\frac{1}{12}x^4 + o(x^4)$，故原极限 $= -\\frac{1}{12}$。',
      ],
      warning: '复合函数展开（如 $e^{\\sin x}$）可逐层套娃代入，但要随时丢弃所有高于目标阶数 $k$ 的交叉乘积项！',
    },
    {
      id: 'tech-3-inequality',
      badge: '必杀技 03',
      title: '不等式证明“三板斧”：单调性、中值与泰勒',
      scenario: '证明某区间上恒有 $f(x) > g(x)$（如 $\\ln(1+x) > \\frac{x}{1+x}$ 或双变量不等式 $|\\arctan b - \\arctan a| \\le |b - a|$）。',
      steps: [
        '【单变量不等式】首选单调性：移项造 $h(x) = f(x) - g(x)$，求导证 $h\'(x) > 0$ 且边界 $h(x_0) = 0$；若一阶导符号不明，就再求二阶导！',
        '【双变量 $f(b)-f(a)$ 型】首选拉格朗日中值定理：写出 $f(b)-f(a) = f\'(\\xi)(b-a)$，再用导数的最值放缩 $f\'(\\xi)$。',
        '【含高阶导数信息】首选带拉格朗日余项的泰勒公式：在端点或中点展开，利用 $f\'\'(\\xi)$ 的有界性放缩。',
      ],
      keyFormula:
        "\\frac{x}{1 + x} < \\ln(1 + x) < x \\quad (x > 0), \\qquad \\sin x < x < \\tan x \\quad \\left(0 < x < \\frac{\\pi}{2}\\right)",
      exampleTitle: '证明：当 $b > a > 0$ 时，$\\frac{b - a}{b} < \\ln\\frac{b}{a} < \\frac{b - a}{a}$',
      exampleSteps: [
        '观察 $\\ln\\frac{b}{a} = \\ln b - \\ln a$，对 $f(x) = \\ln x$ 在 $[a, b]$ 上应用拉格朗日中值定理。',
        '存在 $\\xi \\in (a, b)$ 使得 $\\ln b - \\ln a = \\frac{1}{\\xi}(b - a)$。',
        '因为 $0 < a < \\xi < b$，故 $\\frac{1}{b} < \\frac{1}{\\xi} < \\frac{1}{a}$，乘以正数 $(b - a)$ 立得所证不等式！',
      ],
      warning: '遇到形如 $f(x)$ 与多项式比大小且两端夹逼时，拉格朗日中值定理往往只需 3 行，比硬构造函数求导简洁得多！',
    },
    {
      id: 'tech-3-curve-table',
      badge: '必杀技 04',
      title: '函数性态全分析“列表定乾坤”法',
      scenario: '武大期末大题常要求：求函数的单调区间、极值、凹凸区间、拐点及渐近线。',
      steps: [
        '先写**定义域**（最容易漏扣分的隐形起点！）。',
        '求 $f\'(x)$，找驻点与不可导点，划分区间判定 $f\'(x)$ 符号 $\\to$ 写出单调区间与极值。',
        '求 $f\'\'(x)$，找 $f\'\'(x)=0$ 与不存在点，划分区间判定 $f\'\'(x)$ 符号 $\\to$ 写出凹凸区间与拐点坐标 $(x_0, f(x_0))$。',
        '排查间断点得铅直渐近线，算 $x\\to +\\infty$ 与 $x\\to -\\infty$ 得水平或斜渐近线。',
      ],
      keyFormula:
        "f'(x) \\text{ 变号} \\iff \\text{极值点}; \\qquad f''(x) \\text{ 变号} \\iff \\text{拐点}",
      exampleTitle: '【武大 2018-2019 期末真题】$f(x) = x^3 + ax^2 + bx + 2$ 在 $x=1, 2$ 处取极值，求 $a, b$ 与拐点',
      exampleSteps: [
        '$f\'(x) = 3x^2 + 2ax + b$，由费马引理 $f\'(1)=0,\\; f\'(2)=0$，联立解得 $a = -\\frac{9}{2},\\; b = 6$。',
        '求二阶导：$f\'\'(x) = 6x - 9 = 0 \\implies x = \\frac{3}{2}$。在 $x < \\frac{3}{2}$ 时 $f\'\'<0$，$x > \\frac{3}{2}$ 时 $f\'\'>0$，二阶导变号。',
        '计算纵坐标 $f\\left(\\frac{3}{2}\\right) = \\frac{27}{8} - \\frac{81}{8} + 9 + 2 = \\frac{17}{4}$，故拐点为 $\\left(\\frac{3}{2}, \\frac{17}{4}\\right)$；又 $f\'\'(2) = 3 > 0$，故 $f(2)$ 为极小值。',
      ],
      warning: '单调区间和凹凸区间若被间断点隔开，**绝对不能用并集符号 $\\cup$ 连接**！必须用逗号或“和”字分开写（如 $(-\\infty, 0)$ 和 $(0, +\\infty)$）。',
    },
  ],
  flashcards: [
    {
      id: 'fc-3-1',
      category: '核心定理',
      frontTitle: '三大微分中值定理的递进关系',
      frontBody: '罗尔定理、拉格朗日中值定理、柯西中值定理之间是什么关系？',
      backTitle: '罗尔 $\\subset$ 拉格朗日 $\\subset$ 柯西（层层推广）',
      backBody: '在柯西定理中取 $g(x) = x$ 即得拉格朗日定理；在拉格朗日定理中加条件 $f(a)=f(b)$ 即得罗尔定理。证明时反向由罗尔构造辅助函数逐级推出！',
      mnemonic: '罗尔是根基，拉氏是主力，柯西管双函数！',
    },
    {
      id: 'fc-3-2',
      category: '核心公式',
      frontTitle: '六大必背麦克劳林展开式（到 $x^3$ 或 $x^4$）',
      frontBody: '写出 $e^x, \\sin x, \\cos x, \\ln(1+x), \\frac{1}{1-x}, \\arctan x$ 的前几项展开。',
      backTitle: '期末极限提速核武器',
      backBody: '$$e^x = 1+x+\\frac{x^2}{2!}+\\frac{x^3}{3!}+o(x^3), \\quad \\sin x = x-\\frac{x^3}{3!}+o(x^3), \\quad \\cos x = 1-\\frac{x^2}{2!}+\\frac{x^4}{4!}+o(x^4)$$$$\\ln(1+x) = x-\\frac{x^2}{2}+\\frac{x^3}{3}+o(x^3), \\quad \\frac{1}{1-x} = 1+x+x^2+x^3+o(x^3), \\quad \\arctan x = x-\\frac{x^3}{3}+o(x^3)$$',
      mnemonic: '记清分母带阶乘的是 $e^x, \\sin x, \\cos x$；不带阶乘的是 $\\ln(1+x)$ 和 $\\arctan x$！',
    },
    {
      id: 'fc-3-3',
      category: '易错反例',
      frontTitle: '洛必达法则失效的经典例子',
      frontBody: '为什么不能用洛必达法则求 $\\lim_{x\\to +\\infty} \\frac{x + \\sin x}{x}$？正确极限是多少？',
      backTitle: '导数之比振荡无极限，但原极限存在且为 $1$',
      backBody: '分子分母求导后得 $\\frac{1+\\cos x}{1}$，当 $x\\to +\\infty$ 时振荡无极限，不满足洛必达条件。正确做法是拆开：$\\lim_{x\\to+\\infty}\\left(1 + \\frac{\\sin x}{x}\\right) = 1 + 0 = 1$。',
      mnemonic: '口诀：洛必达是充分非必要，求导发散别慌张，回头拆项找真相！',
    },
    {
      id: 'fc-3-4',
      category: '概念辨析',
      frontTitle: '驻点、极值点与不可导点的关系',
      frontBody: '“极值点必是驻点”与“驻点必是极值点”这两句话对吗？',
      backTitle: '全错！互不充分也互不必要',
      backBody: '① 极值点不一定是驻点（可以是不可导点，如 $y=|x|$ 在 $x=0$ 处取极小值）；② 驻点不一定是极值点（如 $y=x^3$ 在 $x=0$ 处 $f\'(0)=0$ 但单调递增无极值）。',
      mnemonic: '口诀：极值候选两类人（驻点 $+$ 不可导点），能否上位看导数变不变号！',
    },
    {
      id: 'fc-3-5',
      category: '概念辨析',
      frontTitle: '拐点判定与坐标书写规范',
      frontBody: '若 $f\'\'(x_0) = 0$，则 $(x_0, f(x_0))$ 一定是曲线的拐点吗？',
      backTitle: '不一定！必须检查 $f\'\'(x)$ 在两侧是否变号',
      backBody: '反例：$y = x^4$ 在 $x=0$ 处 $y\'\'(0) = 0$，但两侧 $y\'\' = 12x^2 > 0$ 不变号，故 $(0,0)$ 不是拐点。若 $f\'\'(x_0)=0$ 且 $f\'\'\'(x_0) \\ne 0$，则必为拐点！',
      mnemonic: '驻点看一阶变号，拐点看二阶变号！',
    },
    {
      id: 'fc-3-6',
      category: '核心公式',
      frontTitle: '斜渐近线的计算公式',
      frontBody: '如何求函数 $y = f(x)$ 在 $x \\to +\\infty$ 方向的斜渐近线 $y = kx + b$？',
      backTitle: '先求斜率 $k$，再求截距 $b$',
      backBody: '$$k = \\lim_{x\\to+\\infty}\\frac{f(x)}{x} \\;(\\text{有限值}), \\qquad b = \\lim_{x\\to+\\infty}\\left[f(x) - kx\\right]$$ 若 $k = 0$ 且 $b$ 有限，则退化为水平渐近线 $y = b$。',
      mnemonic: '切记 $+\\infty$ 与 $-\\infty$ 两个方向要分别检验！',
    },
    {
      id: 'fc-3-7',
      category: '高频考点',
      frontTitle: '罗尔定理推论：方程根的个数上限',
      frontBody: '若 $n$ 阶可导函数 $f(x)$ 在区间 $I$ 上有 $m$ 个不同零点，则 $f\'(x)$ 至少有几个零点？',
      backTitle: '$f\'(x)$ 至少有 $m - 1$ 个不同零点',
      backBody: '在相邻每两个零点之间应用一次罗尔定理即得。逆否命题更有用：**若 $f^{(k)}(x) = 0$ 最多有 $r$ 个实根，则 $f(x) = 0$ 最多有 $r + k$ 个实根！**',
      mnemonic: '求导一次，零点最少减一个；积分一次，零点最多加一个！',
    },
    {
      id: 'fc-3-8',
      category: '核心公式',
      frontTitle: '曲率公式（直角坐标与参数方程）',
      frontBody: '写出曲线 $y = f(x)$ 的曲率 $K$ 公式，以及在驻点 $y\' = 0$ 处的简化形式。',
      backTitle: '驻点处曲率直接等于 $|y\'\'|$',
      backBody: '$$K = \\frac{|y\'\'|}{\\left(1 + (y\')^2\\right)^{\\frac{3}{2}}}, \\qquad \\text{当 } y\'=0 \\text{ 时 } K = |y\'\'|$$ 参数形式：$K = \\frac{|x\'y\'\' - x\'\'y\'|}{\\left[(x\')^2 + (y\')^2\\right]^{\\frac{3}{2}}}$。',
      mnemonic: '分母是 $(1+y\'^2)$ 的 $\\frac{3}{2}$ 次方，在水平顶点处直接看二阶导绝对值！',
    },
    {
      id: 'fc-3-9',
      category: '核心公式',
      frontTitle: '拉格朗日余项泰勒定理证明高阶中值',
      frontBody: '题目给出 $f(a), f(b), f\'(a)$ 并要求证存在 $\\xi$ 使 $f\'\'(\\xi)$ 满足某式，应优先想到什么定理？',
      backTitle: '二阶泰勒公式（带拉格朗日余项）',
      backBody: '在给定一阶导数信息的点 $x_0$（常为端点或中点 $\\frac{a+b}{2}$）处展开至二阶：$$f(x) = f(x_0) + f\'(x_0)(x-x_0) + \\frac{1}{2}f\'\'(\\xi)(x-x_0)^2$$',
      mnemonic: '看到题干含 $f\'\'(\\xi)$ 且给端点值/中点值 $\\implies$ 立刻启动泰勒展开！',
    },
    {
      id: 'fc-3-10',
      category: '易错反例',
      frontTitle: '单调区间的并集书写禁区',
      frontBody: '函数 $f(x) = \\frac{1}{x}$ 的单调递减区间可以写成 $(-\\infty, 0) \\cup (0, +\\infty)$ 吗？',
      backTitle: '绝对不行！必须分开写',
      backBody: '因为取 $x_1 = -1 < x_2 = 1$，有 $f(-1) = -1 < f(1) = 1$，并不满足在并集上递减！必须写成“$(-\\infty, 0)$ 和 $(0, +\\infty)$”。',
      mnemonic: '单调区间各自为战，跨越断点不可用 $\\cup$ 合并！',
    },
  ],
  quests: [
    {
      id: 'quest-3-1',
      levelNumber: 1,
      title: '洛必达与泰勒战场',
      subtitle: '七大未定式求解与麦克劳林展开',
      difficulty: '入门',
      description: '灵活切换等价无穷小、洛必达法则与泰勒公式，秒杀各类高阶未定式。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'q3-1-1',
          prompt: '【武大 2020-2021 期末真题】计算极限 $\\lim_{x \\to 0} \\left(\\frac{1}{x} - \\frac{1}{e^x - 1}\\right)$ 的值为：',
          options: ['$\\frac{1}{2}$', '$-\\frac{1}{2}$', '$1$', '$0$'],
          correctIndex: 0,
          explanation:
            '通分并把分母等价替换 $x(e^x-1) \\sim x^2$：原式 $= \\lim_{x\\to 0}\\frac{e^x - 1 - x}{x^2}$。用一次洛必达或泰勒展开 $e^x - 1 - x \\sim \\frac{1}{2}x^2$ 即得 $\\frac{1}{2}$。',
          keyPoint: '$\\infty - \\infty$ 通分化为 $\\frac{0}{0}$',
        },
        {
          id: 'q3-1-2',
          prompt: '求极限 $\\lim_{x \\to 0^+} x^x$ 的值为：',
          options: ['$0$', '$1$', '$e$', '$\\frac{1}{e}$'],
          correctIndex: 1,
          explanation:
            '属于 $0^0$ 型，取对数：$\\lim_{x\\to 0^+} x\\ln x = \\lim_{x\\to 0^+}\\frac{\\ln x}{\\frac{1}{x}} = \\lim_{x\\to 0^+}\\frac{\\frac{1}{x}}{-\\frac{1}{x^2}} = \\lim_{x\\to 0^+}(-x) = 0$，故原式 $= e^0 = 1$。',
          keyPoint: '$0^0$ 型未定式取对数与洛必达',
        },
        {
          id: 'q3-1-3',
          prompt: '利用泰勒公式求极限 $\\lim_{x \\to 0} \\frac{x - \\sin x}{\\arctan x - x}$ 的值为：',
          options: ['$\\frac{1}{2}$', '$-\\frac{1}{3}$', '$-\\frac{1}{2}$', '$2$'],
          correctIndex: 2,
          explanation:
            '由麦克劳林展开：$x - \\sin x = \\frac{1}{6}x^3 + o(x^3)$，$\\arctan x - x = -\\frac{1}{3}x^3 + o(x^3)$，故原式 $= \\frac{\\frac{1}{6}}{-\\frac{1}{3}} = -\\frac{1}{2}$。',
          keyPoint: '三阶麦克劳林展开求极限',
        },
        {
          id: 'q3-1-4',
          prompt: '【武大 2018-2019 期末真题】计算极限 $\\lim_{x \\to 0} \\frac{\\ln(1 + x^2)}{e^x + e^{-x} - 2\\cos x}$ 的值为：',
          options: ['$1$', '$\\frac{1}{4}$', '$2$', '$\\frac{1}{2}$'],
          correctIndex: 3,
          explanation:
            '分子 $\\ln(1+x^2) \\sim x^2$；分母泰勒展开到 $x^2$：$e^x + e^{-x} = 2 + x^2 + o(x^2)$，$2\\cos x = 2 - x^2 + o(x^2)$，相减得 $2x^2 + o(x^2)$。故原式 $= \\frac{1}{2}$。',
          keyPoint: '泰勒展开合并同类项',
        },
      ],
    },
    {
      id: 'quest-3-2',
      levelNumber: 2,
      title: '极值与拐点峰峦',
      subtitle: '单调性、极值判别、凹凸性与渐近线',
      difficulty: '进阶',
      description: '掌握一阶导与二阶导的几何诊断力，全面刻画函数曲线形态。',
      badgeColor: 'blue',
      questions: [
        {
          id: 'q3-2-1',
          prompt: '函数 $f(x) = x^3 - 3x^2 - 9x + 5$ 的极大值点与极小值点分别为：',
          options: [
            '极大值点 $x = -1$，极小值点 $x = 3$',
            '极大值点 $x = 3$，极小值点 $x = -1$',
            '极大值点 $x = 1$，极小值点 $x = -3$',
            '无极值点',
          ],
          correctIndex: 0,
          explanation:
            "$f'(x) = 3x^2 - 6x - 9 = 3(x+1)(x-3)$，驻点为 $x=-1$ 和 $x=3$。又 $f''(x) = 6x - 6$，有 $f''(-1) = -12 < 0$（极大值点），$f''(3) = 12 > 0$（极小值点）。",
          keyPoint: '极值第二充分条件',
        },
        {
          id: 'q3-2-2',
          prompt: '曲线 $y = x e^{-x}$ 的拐点坐标是：',
          options: [
            '$\\left(1, \\frac{1}{e}\\right)$',
            '$\\left(2, \\frac{2}{e^2}\\right)$',
            '$(0, 0)$',
            '$\\left(-2, -2e^2\\right)$',
          ],
          correctIndex: 1,
          explanation:
            "$y' = (1-x)e^{-x}$，$y'' = (x-2)e^{-x}$。令 $y''=0$ 得 $x = 2$，且左右两侧 $y''$ 由负变正，故拐点为 $\\left(2, 2e^{-2}\\right)$。",
          keyPoint: '曲线拐点计算',
        },
        {
          id: 'q3-2-3',
          prompt: '曲线 $y = \\frac{x^2 + 2x - 1}{x - 1}$ 的斜渐近线方程为：',
          options: ['$y = x + 2$', '$y = x + 1$', '$y = x + 3$', '$y = x - 1$'],
          correctIndex: 2,
          explanation:
            '做多项式长除法：$y = \\frac{(x-1)(x+3) + 2}{x-1} = x + 3 + \\frac{2}{x-1}$。当 $x\\to\\infty$ 时 $\\frac{2}{x-1}\\to 0$，故斜渐近线为 $y = x + 3$！',
          keyPoint: '有理函数多项式长除秒求斜渐近线',
        },
        {
          id: 'q3-2-4',
          prompt: '函数 $y = x^{\\frac{2}{3}}$ 在 $x = 0$ 处：',
          options: [
            '不可导，但取得极小值',
            '可导，且取得极小值',
            '不可导，且不是极值点',
            '是拐点',
          ],
          correctIndex: 0,
          explanation:
            "$y' = \\frac{2}{3}x^{-\\frac{1}{3}}$ 在 $x=0$ 处不存在（不可导点）；当 $x < 0$ 时 $y' < 0$，$x > 0$ 时 $y' > 0$，由第一充分条件知 $x=0$ 是极小值点。",
          keyPoint: '不可导点也可为极值点',
        },
      ],
    },
    {
      id: 'quest-3-3',
      levelNumber: 3,
      title: '中值定理 Boss 殿堂',
      subtitle: '辅助函数构造、根的分布与二阶泰勒中值',
      difficulty: 'Boss',
      description: '攻克高数上册最考验洞察力的中值定理与证明思维难关！',
      badgeColor: 'rose',
      questions: [
        {
          id: 'q3-3-1',
          prompt: '设 $f(x) = (x - 1)(x - 2)(x - 3)(x - 4)$，则方程 $f\'(x) = 0$ 的实根个数与分布为：',
          options: [
            '恰有 $3$ 个实根，分别位于 $(1,2),\\; (2,3),\\; (3,4)$ 内',
            '恰有 $4$ 个实根',
            '仅有 $1$ 个实根',
            '至少有 $2$ 个，具体个数无法确定',
          ],
          correctIndex: 0,
          explanation:
            "$f(x)$ 是 $4$ 次多项式，故 $f'(x)$ 是 $3$ 次多项式至多 $3$ 个实根。又 $f(1)=f(2)=f(3)=f(4)=0$，在 $(1,2), (2,3), (3,4)$ 上分别用罗尔定理各得至少 $1$ 个根，故恰有 $3$ 个实根。",
          keyPoint: '罗尔定理定位导数零点',
        },
        {
          id: 'q3-3-2',
          prompt: '要证明“存在 $\\xi \\in (a, b)$ 使 $f\'(\\xi) + f(\\xi)\\cos\\xi = 0$”，最合适的罗尔辅助函数 $F(x)$ 是：',
          options: [
            '$F(x) = e^{\\cos x} f(x)$',
            '$F(x) = e^{\\sin x} f(x)$',
            '$F(x) = e^{-\\sin x} f(x)$',
            '$F(x) = f(x)\\sin x$',
          ],
          correctIndex: 1,
          explanation:
            "因 $\\int \\cos x\\,\\mathrm{d}x = \\sin x$，取 $F(x) = e^{\\sin x}f(x)$，求导得 $F'(x) = e^{\\sin x}\\left[f'(x) + f(x)\\cos x\\right]$，精准匹配！",
          keyPoint: '指数积分因子构造罗尔辅助函数',
        },
        {
          id: 'q3-3-3',
          prompt: '对函数 $f(x) = e^x$ 与 $g(x) = e^{-x}$ 在区间 $[0, 1]$ 上应用柯西中值定理，求得的中值点 $\\xi$ 为：',
          options: ['$\\ln(e-1)$', '$\\frac{1}{e}$', '$\\frac{1}{2}$', '$1 - \\frac{1}{e}$'],
          correctIndex: 2,
          explanation:
            "由柯西中值定理：$\\frac{e^1 - e^0}{e^{-1} - e^0} = \\frac{e^\\xi}{-e^{-\\xi}} = -e^{2\\xi}$。左侧 $= \\frac{e-1}{\\frac{1-e}{e}} = -e$，故 $-e^{2\\xi} = -e \\implies 2\\xi = 1 \\implies \\xi = \\frac{1}{2}$。",
          keyPoint: '柯西中值定理计算',
        },
        {
          id: 'q3-3-4',
          prompt: '设函数 $f(x)$ 在 $[0, 1]$ 上二阶可导，$f(0) = f(1) = 0$，且 $\\min_{x\\in[0,1]} f(x) = -1$。若存在最小点 $c \\in (0,1)$，利用在 $c$ 处的二阶泰勒展开可证必存在 $\\xi \\in (0, 1)$ 使得：',
          options: ["$f''(\\xi) \\ge 4$", "$f''(\\xi) \\le -8$", "$f''(\\xi) = 0$", "$f''(\\xi) \\ge 8$"],
          correctIndex: 3,
          explanation:
            "因 $c \\in (0,1)$ 为内部极小点，故 $f'(c)=0$，$f(c)=-1$。分别在 $c$ 处向 $0$ 和 $1$ 做二阶泰勒展开：$0 = -1 + \\frac{1}{2}f''(\\xi_1)c^2$，$0 = -1 + \\frac{1}{2}f''(\\xi_2)(1-c)^2$。因 $\\min\\{c, 1-c\\} \\le \\frac{1}{2}$，对应的 $f''(\\xi) = \\frac{2}{d^2} \\ge \\frac{2}{\\frac{1}{4}} = 8$！",
          keyPoint: '极值点处二阶泰勒放缩压轴',
        },
      ],
    },
  ],
}

// ============================================================
// 第 4 章：不定积分
// ============================================================
export const CH4_CONTENT: ChapterContentData = {
  id: 4,
  code: '第 4 章',
  title: '不定积分',
  subtitle: '求导的逆运算、原函数族与四大核心积分术',
  keyFormula: '\\int f(x)\\,\\mathrm{d}x = F(x) + C',
  sections: [
    { code: '全部', title: '全部 5 节' },
    { code: '4.1', title: '不定积分的概念与性质' },
    { code: '4.2', title: '第一类换元法（凑微分）' },
    { code: '4.3', title: '第二类换元法' },
    { code: '4.4', title: '分部积分法' },
    { code: '4.5', title: '有理函数与三角有理式积分' },
  ],
  knowledge: [
    {
      id: 'k-4-1-def',
      section: '4.1',
      sectionTitle: '第1节 不定积分的概念与性质',
      title: '原函数存在定理与不定积分的线性性质',
      tag: '核心定义',
      summary:
        '若在区间 $I$ 上 $F\'(x) = f(x)$，称 $F(x)$ 为 $f(x)$ 的一个原函数；全体原函数 $F(x) + C$ 称为不定积分。**连续函数必存在原函数**；含有第一类间断点的函数在包含该点的区间上无原函数。微分与不定积分互为逆运算。',
      formula:
        "\\frac{\\mathrm{d}}{\\mathrm{d}x}\\left[\\int f(x)\\,\\mathrm{d}x\\right] = f(x), \\qquad \\int F'(x)\\,\\mathrm{d}x = F(x) + C",
      intuition:
        '求导就像把一堆高度不同的同形状山坡全部拍成斜率图；不定积分则是把斜率图复原成山坡，由于不知道原始海拔，必须加上任意平移常数 $+C$。',
      pitfall:
        '两大细节：① 千万别漏写任意常数 $+C$；② $\\int \\frac{1}{x}\\,\\mathrm{d}x = \\ln|x| + C$ 务必带上绝对值符号，防止 $x < 0$ 时对数无意义！',
    },
    {
      id: 'k-4-1-table',
      section: '4.1',
      sectionTitle: '第1节 不定积分的概念与性质',
      title: '高频拓展基本积分公式（含 $a^2 \\pm x^2$ 系列）',
      tag: '重要公式',
      summary:
        '除了直接由基本导数表反推的 $13$ 个公式外，高数 B 期末必须倒背如流 $5$ 个含参数 $a > 0$ 的高频黄金公式以及 $\\tan x,\\; \\sec x$ 的积分公式。',
      formula:
        "\\int\\frac{\\mathrm{d}x}{x^2+a^2} = \\frac{1}{a}\\arctan\\frac{x}{a}+C, \\quad \\int\\frac{\\mathrm{d}x}{\\sqrt{a^2-x^2}} = \\arcsin\\frac{x}{a}+C, \\quad \\int\\frac{\\mathrm{d}x}{\\sqrt{x^2 \\pm a^2}} = \\ln\\left|x+\\sqrt{x^2\\pm a^2}\\right|+C",
      intuition:
        '背熟这批“标准零件”，后面所有的换元法和分部积分法，目标都是把复杂被积函数加工拆装成这些零件！',
      pitfall:
        '辨析 $\\int\\frac{\\mathrm{d}x}{x^2-a^2} = \\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|+C$ 与 $\\int\\frac{\\mathrm{d}x}{a^2-x^2} = \\frac{1}{2a}\\ln\\left|\\frac{a+x}{a-x}\\right|+C$ 的分子分母顺序，别忘前面的系数 $\\frac{1}{2a}$！',
    },
    {
      id: 'k-4-2-sub1',
      section: '4.2',
      sectionTitle: '第2节 第一类换元法（凑微分）',
      title: '第一类换元积分法（凑微分法）',
      tag: '高频考点',
      summary:
        '利用一阶微分形式不变性，将 $\\int f(\\varphi(x))\\varphi\'(x)\\,\\mathrm{d}x$ 改写为 $\\int f(\\varphi(x))\\,\\mathrm{d}\\varphi(x) = F(\\varphi(x)) + C$。关键在于敏锐识别被积函数中互为导数关系的因子对。',
      formula:
        "\\int f\\left(\\varphi(x)\\right)\\varphi'(x)\\,\\mathrm{d}x = \\int f(u)\\,\\mathrm{d}u \\Big|_{u=\\varphi(x)}",
      intuition:
        '凑微分就像“把散落的零部件打包进微分号 $\\mathrm{d}(\\cdot)$”，只要打包完成，外面剩下的就是最简单的基本公式！',
      pitfall:
        '凑常数因子时注意倒数关系：如 $\\mathrm{d}(ax+b) = a\\,\\mathrm{d}x \\implies \\mathrm{d}x = \\frac{1}{a}\\,\\mathrm{d}(ax+b)$，千万别把 $\\frac{1}{a}$ 写成 $a$！',
    },
    {
      id: 'k-4-3-sub2',
      section: '4.3',
      sectionTitle: '第3节 第二类换元法',
      title: '三角代换、根式代换与倒代换',
      tag: '高频考点',
      summary:
        '当被积函数含有难以直接凑微分的根式时，令 $x = \\psi(t)$ 消除根号：见 $\\sqrt{a^2-x^2}$ 令 $x = a\\sin t$；见 $\\sqrt{a^2+x^2}$ 令 $x = a\\tan t$；见 $\\sqrt{x^2-a^2}$ 令 $x = a\\sec t$；见分母幂次偏高（如 $\\frac{1}{x\\sqrt{x^2+1}}$）可用倒代换 $x = \\frac{1}{t}$。',
      formula:
        "\\int f(x)\\,\\mathrm{d}x = \\left[\\int f(\\psi(t))\\psi'(t)\\,\\mathrm{d}t\\right]_{t = \\psi^{-1}(x)}",
      intuition:
        '第一类换元是“往里塞”（$u=\\varphi(x)$），第二类换元是“主动造一个更顺手的新变量”（$x=\\psi(t)$）去把根号直接炸掉！',
      pitfall:
        '做完关于 $t$ 的积分后，**千万别忘了把 $t$ 还原回原变量 $x$**！画直角三角形可以一秒读出 $\\sin t, \\cos t, \\tan t, \\sec t$ 的代数表达式。',
    },
    {
      id: 'k-4-4-parts',
      section: '4.4',
      sectionTitle: '第4节 分部积分法',
      title: '分部积分公式与“反对幂指三”优先级',
      tag: '高频考点',
      summary:
        '由乘积求导法则反推得到分部积分公式 $\\int u\\,\\mathrm{d}v = uv - \\int v\\,\\mathrm{d}u$。选择进入微分号 $\\mathrm{d}v$ 的函数时，遵循**“反、对、幂、指、三”**口诀（越靠右越优先塞进 $\\mathrm{d}v$，越靠左越留在 $u$ 位等待求导消灭！）。',
      formula:
        "\\int u(x)v'(x)\\,\\mathrm{d}x = u(x)v(x) - \\int v(x)u'(x)\\,\\mathrm{d}x",
      intuition:
        '分部积分是一场“甩包袱交易”：把难积分但求导后变简单的函数（如 $\\ln x, \\arctan x, x^n$）放在 $u$ 位求导，把容易积分的函数（如 $e^x, \\sin x, \\cos x$）放进 $\\mathrm{d}v$ 位积分。',
      pitfall:
        '做循环型分部积分（如 $\\int e^{ax}\\sin bx\\,\\mathrm{d}x$）时，两次分部必须坚持同一类函数进 $\\mathrm{d}v$，否则第二次会直接还原回原式得出 $0 = 0$！',
    },
    {
      id: 'k-4-5-rational',
      section: '4.5',
      sectionTitle: '第5节 有理函数与三角有理式积分',
      title: '有理函数部分分式分解与万能代换',
      tag: '重要公式',
      summary:
        '任何真分式有理函数 $\\frac{P(x)}{Q(x)}$ 均可按分母因式分解为若干 $\\frac{A}{(x-a)^k}$ 与 $\\frac{Mx+N}{(x^2+px+q)^m}$ 之和（若为假分式先做多项式长除）。对一般三角有理式，可先尝试奇偶凑微分，最后兜底使用万能代换 $t = \\tan\\frac{x}{2}$。',
      formula:
        "t = \\tan\\frac{x}{2} \\implies \\sin x = \\frac{2t}{1+t^2}, \\quad \\cos x = \\frac{1-t^2}{1+t^2}, \\quad \\mathrm{d}x = \\frac{2}{1+t^2}\\,\\mathrm{d}t",
      intuition:
        '有理函数积分有 100% 必胜算法：先假变真，再拆成一次和二次分母，最后全化为 $\\ln|\\cdot|$ 与 $\\arctan(\\cdot)$ 的组合。',
      pitfall:
        '分解含重因式或二次因式如 $\\frac{1}{(x-1)(x^2+1)}$ 时，二次不可约因式的分子必须设成一次式 $Bx + C$，千万别漏掉常数项 $C$ 或一次项 $Bx$！',
    },
  ],
  techniques: [
    {
      id: 'tech-4-cue',
      badge: '必杀技 01',
      title: '常用凑微分“六大闪电模板”',
      scenario: '看到分式、根式、对数或反三角组合，无需换新字母，直接一步凑进微分号。',
      steps: [
        '见 $\\frac{1}{x}\\,\\mathrm{d}x \\to \\mathrm{d}(\\ln|x|)$；见 $\\frac{1}{\\sqrt{x}}\\,\\mathrm{d}x \\to 2\\,\\mathrm{d}(\\sqrt{x})$。',
        '见 $\\frac{1}{1+x^2}\\,\\mathrm{d}x \\to \\mathrm{d}(\\arctan x)$；见 $\\frac{1}{\\sqrt{1-x^2}}\\,\\mathrm{d}x \\to \\mathrm{d}(\\arcsin x)$。',
        '见 $\\sec^2 x\\,\\mathrm{d}x \\to \\mathrm{d}(\\tan x)$；见分子恰好是分母导数倍数 $\\frac{f\'(x)}{f(x)}\\,\\mathrm{d}x \\to \\mathrm{d}\\ln|f(x)|$。',
      ],
      keyFormula:
        "\\int \\frac{f'(x)}{f(x)}\\,\\mathrm{d}x = \\ln|f(x)| + C, \\qquad \\int \\frac{f'(x)}{\\sqrt{f(x)}}\\,\\mathrm{d}x = 2\\sqrt{f(x)} + C",
      exampleTitle: '【武大 2020-2021 期末真题】求不定积分 $\\int \\frac{\\mathrm{d}x}{\\left(1 + (\\arcsin x)^2\\right)\\sqrt{1-x^2}}$',
      exampleSteps: [
        '一眼锁定导数因子：$\\frac{1}{\\sqrt{1-x^2}}\\,\\mathrm{d}x = \\mathrm{d}(\\arcsin x)$。',
        '原式瞬间化为标准公式 $\\int \\frac{\\mathrm{d}(\\arcsin x)}{1 + (\\arcsin x)^2}$。',
        '直接套用 $\\int\\frac{\\mathrm{d}u}{1+u^2} = \\arctan u + C$，得 $\\arctan(\\arcsin x) + C$！',
      ],
      warning: '计算完任何一道不定积分后，花 5 秒把答案求导验算一下，能 100% 拦截正负号与常数系数错误！',
    },
    {
      id: 'tech-4-parts-table',
      badge: '必杀技 02',
      title: '分部积分“表格法”与循环移项术',
      scenario: '① 多项式乘指数/三角 $\\int P(x)e^{ax}\\,\\mathrm{d}x$ 需连续分部多次；② $\\int e^{ax}\\cos bx\\,\\mathrm{d}x$ 需两次分部回归原式。',
      steps: [
        '【表格法】左列写多项式 $u$ 逐行求导直到 $0$，右列写 $v\'$ 逐行积分；斜向相乘并交替赋予 $+, -, +, -$ 符号，一步写出结果！',
        '【循环移项】对 $I = \\int e^{ax}\\cos bx\\,\\mathrm{d}x$，连续两次把 $e^{ax}$ 塞进微分号，得到 $I = \\text{已积项} - k I$，移项除以 $(1+k)$ 立即解出 $I$。',
        '【隐形因子 $1$】遇到单独的 $\\int \\ln x\\,\\mathrm{d}x$ 或 $\\int \\arctan x\\,\\mathrm{d}x$，直接把 $1$ 看作 $v\'$（即 $\\mathrm{d}v = \\mathrm{d}x$）做分部积分！',
      ],
      keyFormula:
        "\\int e^{ax}\\cos bx\\,\\mathrm{d}x = \\frac{e^{ax}(a\\cos bx + b\\sin bx)}{a^2 + b^2} + C",
      exampleTitle: '计算 $\\int x^2 e^{-x}\\,\\mathrm{d}x$',
      exampleSteps: [
        '左列逐行求导：$x^2 \\to 2x \\to 2 \\to 0$。',
        '右列逐行积分：$e^{-x} \\to -e^{-x} \\to e^{-x} \\to -e^{-x}$。',
        '斜乘交替加减：$(+)(x^2)(-e^{-x}) + (-)(2x)(e^{-x}) + (+)(2)(-e^{-x}) = -e^{-x}(x^2 + 2x + 2) + C$。',
      ],
      warning: '用循环移项解出 $I$ 后，千万别忘了在最终结果末尾补上任意常数 $+C$！',
    },
    {
      id: 'tech-4-rational-cover',
      badge: '必杀技 03',
      title: '有理函数拆项“盖帽法 + 凑导数法”',
      scenario: '计算 $\\int \\frac{P(x)}{(x-a)(x^2+px+q)}\\,\\mathrm{d}x$ 等武大期末必考有理函数积分。',
      steps: [
        '对一次单因式 $\\frac{A}{x-a}$，用手盖住原分母中的 $(x-a)$ 再代入 $x = a$，一秒心算求出 $A$！',
        '对二次不可约分母 $\\frac{Bx+C}{x^2+px+q}$，通过比较最高次系数和代入 $x=0$ 快速定出 $B, C$。',
        '积分时把分子拆成“分母导数的倍数（出 $\\ln$）$+$ 常数（配方出 $\\arctan$）”两项！',
      ],
      keyFormula:
        "\\int \\frac{Mx + N}{x^2 + px + q}\\,\\mathrm{d}x = \\frac{M}{2}\\ln(x^2+px+q) + \\left(N - \\frac{Mp}{2}\\right)\\int\\frac{\\mathrm{d}x}{\\left(x+\\frac{p}{2}\\right)^2 + \\left(q - \\frac{p^2}{4}\\right)}",
      exampleTitle: '【武大 2019-2020 期末真题】求不定积分 $\\int \\frac{\\mathrm{d}x}{(x+1)(x^2+1)}$',
      exampleSteps: [
        '设 $\\frac{1}{(x+1)(x^2+1)} = \\frac{A}{x+1} + \\frac{Bx+C}{x^2+1}$。盖帽令 $x=-1$ 得 $A = \\frac{1}{2}$。',
        '比较 $x^2$ 系数：$A + B = 0 \\implies B = -\\frac{1}{2}$；令 $x = 0$：$A + C = 1 \\implies C = \\frac{1}{2}$。',
        '拆项积分：$\\frac{1}{2}\\int\\frac{\\mathrm{d}x}{x+1} - \\frac{1}{4}\\int\\frac{2x\\,\\mathrm{d}x}{x^2+1} + \\frac{1}{2}\\int\\frac{\\mathrm{d}x}{x^2+1} = \\frac{1}{2}\\ln|x+1| - \\frac{1}{4}\\ln(x^2+1) + \\frac{1}{2}\\arctan x + C$。',
      ],
      warning: '对二次分母配方时，如果 $\\Delta = p^2 - 4q > 0$，说明它还能继续因式分解成两个一次因式，千万别硬套 $\\arctan$！',
    },
    {
      id: 'tech-4-trig-odd',
      badge: '必杀技 04',
      title: '三角函数积分“奇次拆一、偶次降幂”法则',
      scenario: '计算 $\\int \\sin^m x \\cos^n x\\,\\mathrm{d}x$ 或 $\\int \\tan^m x \\sec^n x\\,\\mathrm{d}x$。',
      steps: [
        '若 $\\sin x$ 或 $\\cos x$ 中**至少有一个是奇数次**：把奇次那个拆出 $1$ 个放进微分号，剩下的偶数次用 $\\sin^2 x + \\cos^2 x = 1$ 全变成另一半！',
        '若两者**均为偶数次**：利用倍角降幂公式 $\\sin^2 x = \\frac{1-\\cos 2x}{2}$、$\\cos^2 x = \\frac{1+\\cos 2x}{2}$ 降幂。',
        '对于 $\\sec x$ 与 $\\tan x$ 组合：$\\sec x$ 偶次留 $\\sec^2 x\\,\\mathrm{d}x = \\mathrm{d}(\\tan x)$；$\\tan x$ 奇次留 $\\sec x\\tan x\\,\\mathrm{d}x = \\mathrm{d}(\\sec x)$。',
      ],
      keyFormula:
        "\\int \\sec x\\,\\mathrm{d}x = \\ln|\\sec x + \\tan x| + C, \\qquad \\int \\csc x\\,\\mathrm{d}x = \\ln|\\csc x - \\cot x| + C",
      exampleTitle: '求不定积分 $\\int \\sin^3 x \\cos^2 x\\,\\mathrm{d}x$',
      exampleSteps: [
        '$\\sin x$ 是奇数次 $3$，拆出一个 $\\sin x\\,\\mathrm{d}x = -\\mathrm{d}(\\cos x)$。',
        '余下的 $\\sin^2 x = 1 - \\cos^2 x$，于是原式 $= -\\int (1 - \\cos^2 x)\\cos^2 x\\,\\mathrm{d}(\\cos x)$。',
        '逐项幂函数积分得：$-\\frac{1}{3}\\cos^3 x + \\frac{1}{5}\\cos^5 x + C$。',
      ],
      warning: '记住 $\\int \\sec^3 x\\,\\mathrm{d}x = \\frac{1}{2}\\sec x\\tan x + \\frac{1}{2}\\ln|\\sec x + \\tan x| + C$（第 5 章求抛物线弧长时高频出现！）。',
    },
  ],
  flashcards: [
    {
      id: 'fc-4-1',
      category: '概念辨析',
      frontTitle: '已知不定积分求被积函数与二次积分',
      frontBody: '若已知 $\\int x f(x)\\,\\mathrm{d}x = \\arctan x + C$，第一步该如何求 $f(x)$？',
      backTitle: '两边同时对 $x$ 求导！',
      backBody: '两边求导得 $x f(x) = \\frac{1}{1+x^2}$，从而 $f(x) = \\frac{1}{x(1+x^2)}$。再拆项得 $\\int f(x)\\,\\mathrm{d}x = \\int\\left(\\frac{1}{x} - \\frac{x}{1+x^2}\\right)\\mathrm{d}x = \\ln|x| - \\frac{1}{2}\\ln(1+x^2) + C$。',
      mnemonic: '见 $\\int$ 等式求未知函数，立刻两边求导脱掉积分号！',
    },
    {
      id: 'fc-4-2',
      category: '核心公式',
      frontTitle: '三大经典含根式积分公式',
      frontBody: '默写 $\\int \\frac{\\mathrm{d}x}{\\sqrt{a^2-x^2}}$、$\\int \\frac{\\mathrm{d}x}{\\sqrt{x^2+a^2}}$、$\\int \\frac{\\mathrm{d}x}{\\sqrt{x^2-a^2}}$（$a > 0$）。',
      backTitle: '反正弦与对数双璧',
      backBody: '$$\\int\\frac{\\mathrm{d}x}{\\sqrt{a^2-x^2}} = \\arcsin\\frac{x}{a} + C$$$$\\int\\frac{\\mathrm{d}x}{\\sqrt{x^2 \\pm a^2}} = \\ln\\left|x + \\sqrt{x^2 \\pm a^2}\\right| + C$$',
      mnemonic: '注意 $\\arcsin\\frac{x}{a}$ 前面**没有 $\\frac{1}{a}$**，而 $\\frac{1}{a}\\arctan\\frac{x}{a}$ 前面**有 $\\frac{1}{a}$**！',
    },
    {
      id: 'fc-4-3',
      category: '核心公式',
      frontTitle: '$\\tan x,\\; \\cot x,\\; \\sec x,\\; \\csc x$ 四大三角积分',
      frontBody: '一口气默写出 $\\tan x,\\; \\cot x,\\; \\sec x,\\; \\csc x$ 的不定积分。',
      backTitle: '全员落入自然对数怀抱',
      backBody: '$$\\int \\tan x\\,\\mathrm{d}x = -\\ln|\\cos x| + C, \\qquad \\int \\cot x\\,\\mathrm{d}x = \\ln|\\sin x| + C$$$$\\int \\sec x\\,\\mathrm{d}x = \\ln|\\sec x + \\tan x| + C, \\qquad \\int \\csc x\\,\\mathrm{d}x = \\ln|\\csc x - \\cot x| + C$$',
      mnemonic: '正切配负余弦，正割加正切，余割减余切！',
    },
    {
      id: 'fc-4-4',
      category: '高频考点',
      frontTitle: '分部积分“反对幂指三”口诀怎么用？',
      frontBody: '口诀“反、对、幂、指、三”中，谁放在 $u$ 位，谁放进 $\\mathrm{d}v$ 位？',
      backTitle: '排在前面的放 $u$，排在后面的进 $\\mathrm{d}v$',
      backBody: '反三角、对数函数永远放 $u$ 位求导消灭；幂函数遇反/对时进 $\\mathrm{d}v$，遇指/三时放 $u$ 位逐次降幂；指数与三角可任意进 $\\mathrm{d}v$ 构成循环移项。',
      mnemonic: '反、对最怕积分，必须放 $u$ 求导！',
    },
    {
      id: 'fc-4-5',
      category: '核心公式',
      frontTitle: '高频必备：$\\int \\ln x\\,\\mathrm{d}x$ 与 $\\int \\arctan x\\,\\mathrm{d}x$',
      frontBody: '快速写出 $\\int \\ln x\\,\\mathrm{d}x$ 与 $\\int \\arctan x\\,\\mathrm{d}x$ 的结果。',
      backTitle: '分部积分最常用的两个成品',
      backBody: '$$\\int \\ln x\\,\\mathrm{d}x = x\\ln x - x + C$$$$\\int \\arctan x\\,\\mathrm{d}x = x\\arctan x - \\frac{1}{2}\\ln(1 + x^2) + C$$',
      mnemonic: '顺手记下 $\\int \\arcsin x\\,\\mathrm{d}x = x\\arcsin x + \\sqrt{1-x^2} + C$！',
    },
    {
      id: 'fc-4-6',
      category: '高频考点',
      frontTitle: '三大三角代换对应表',
      frontBody: '遇到 $\\sqrt{a^2-x^2}$、$\\sqrt{a^2+x^2}$、$\\sqrt{x^2-a^2}$ 时分别设 $x$ 等于什么？',
      backTitle: '正弦、正切、正割三剑客',
      backBody: '$\\sqrt{a^2-x^2} \\to x = a\\sin t$（变 $a\\cos t$）；$\\sqrt{a^2+x^2} \\to x = a\\tan t$（变 $a\\sec t$）；$\\sqrt{x^2-a^2} \\to x = a\\sec t$（变 $a\\tan t$）。',
      mnemonic: '靠 $1-\\sin^2=\\cos^2$ 与 $1+\\tan^2=\\sec^2$ 两个恒等式脱根号！',
    },
    {
      id: 'fc-4-7',
      category: '易错反例',
      frontTitle: '为什么同一道不定积分算出两个“长相不同”的答案？',
      frontBody: '计算 $\\int \\sin x\\cos x\\,\\mathrm{d}x$，甲算得 $\\frac{1}{2}\\sin^2 x + C$，乙算得 $-\\frac{1}{2}\\cos^2 x + C$，丙算得 $-\\frac{1}{4}\\cos 2x + C$，谁错了？',
      backTitle: '全对！三者两两只相差一个常数',
      backBody: '因为 $\\frac{1}{2}\\sin^2 x - \\left(-\\frac{1}{2}\\cos^2 x\\right) = \\frac{1}{2}$ 是常数，可以吸收进任意常数 $C$ 中！',
      mnemonic: '验证不定积分答案对不对，别死比长相，求导还原最权威！',
    },
    {
      id: 'fc-4-8',
      category: '核心公式',
      frontTitle: '$\\int \\sqrt{a^2 - x^2}\\,\\mathrm{d}x$ 几何与代数双记法',
      frontBody: '写出经典积分 $\\int \\sqrt{a^2 - x^2}\\,\\mathrm{d}x \\;(a > 0)$ 的结果。',
      backTitle: '半弦三角形 $+$ 扇形面积结构',
      backBody: '$$\\int \\sqrt{a^2 - x^2}\\,\\mathrm{d}x = \\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\arcsin\\frac{x}{a} + C$$',
      mnemonic: '代入 $[0, a]$ 刚好给出四分之一圆面积 $\\frac{\\pi a^2}{4}$！',
    },
    {
      id: 'fc-4-9',
      category: '高频考点',
      frontTitle: '万能代换 $t = \\tan\\frac{x}{2}$ 的四件套',
      frontBody: '令 $t = \\tan\\frac{x}{2}$ 时，$\\sin x, \\cos x, \\mathrm{d}x$ 如何用 $t$ 表示？',
      backTitle: '全化为 $1+t^2$ 分母的有理式',
      backBody: '$$\\sin x = \\frac{2t}{1+t^2}, \\qquad \\cos x = \\frac{1-t^2}{1+t^2}, \\qquad \\mathrm{d}x = \\frac{2}{1+t^2}\\,\\mathrm{d}t$$',
      mnemonic: '万能代换是兜底大招：能先用凑微分或倍角降幂的尽量先不用它！',
    },
    {
      id: 'fc-4-10',
      category: '概念辨析',
      frontTitle: '分段函数/含间断点函数的原函数存在性',
      frontBody: '若 $f(x)$ 在区间 $I$ 上有第一类间断点（如符号函数 $\\operatorname{sgn} x$ 在 $[-1, 1]$ 上），$f(x)$ 在 $I$ 上有原函数吗？',
      backTitle: '一定没有原函数！',
      backBody: '由达布（Darboux）定理，导函数具有介值性，不可能存在第一类（可去或跳跃）间断点！因此含第一类间断点的函数在包含该点的区间上必无原函数。',
      mnemonic: '口诀：连续必有原，一类间断必无原！',
    },
  ],
  quests: [
    {
      id: 'quest-4-1',
      levelNumber: 1,
      title: '凑微分快打营',
      subtitle: '基本公式、概念反推与第一类换元',
      difficulty: '入门',
      description: '一眼看穿被积函数里的导数因子，一招凑微分轻松通关。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'q4-1-1',
          prompt: '设 $F(x)$ 是 $f(x)$ 的一个原函数，则不定积分 $\\int f(2x - 1)\\,\\mathrm{d}x$ 等于：',
          options: [
            '$\\frac{1}{2}F(2x - 1) + C$',
            '$2F(2x - 1) + C$',
            '$F(2x - 1) + C$',
            '$\\frac{1}{2}f(2x - 1) + C$',
          ],
          correctIndex: 0,
          explanation:
            '凑微分 $\\mathrm{d}x = \\frac{1}{2}\\,\\mathrm{d}(2x-1)$，得原式 $= \\frac{1}{2}\\int f(2x-1)\\,\\mathrm{d}(2x-1) = \\frac{1}{2}F(2x-1) + C$。',
          keyPoint: '线性凑微分系数',
        },
        {
          id: 'q4-1-2',
          prompt: '计算不定积分 $\\int \\frac{\\mathrm{d}x}{x(1 + \\ln^2 x)}$ 的结果是：',
          options: [
            '$\\ln(1 + \\ln^2 x) + C$',
            '$\\arctan(\\ln x) + C$',
            '$\\frac{1}{2}\\ln(1 + \\ln^2 x) + C$',
            '$\\arcsin(\\ln x) + C$',
          ],
          correctIndex: 1,
          explanation:
            '识别 $\\frac{\\mathrm{d}x}{x} = \\mathrm{d}(\\ln x)$，原式 $= \\int \\frac{\\mathrm{d}(\\ln x)}{1 + (\\ln x)^2} = \\arctan(\\ln x) + C$。',
          keyPoint: '凑微分 $\\mathrm{d}(\\ln x)$',
        },
        {
          id: 'q4-1-3',
          prompt: '不定积分 $\\int \\frac{e^x}{1 + e^{2x}}\\,\\mathrm{d}x$ 等于：',
          options: [
            '$\\frac{1}{2}\\ln(1 + e^{2x}) + C$',
            '$\\ln(1 + e^x) + C$',
            '$\\arctan(e^x) + C$',
            '$e^x\\arctan(e^x) + C$',
          ],
          correctIndex: 2,
          explanation:
            '凑微分 $e^x\\,\\mathrm{d}x = \\mathrm{d}(e^x)$，原式 $= \\int \\frac{\\mathrm{d}(e^x)}{1 + (e^x)^2} = \\arctan(e^x) + C$。',
          keyPoint: '指数凑微分接轨 $\\arctan$',
        },
        {
          id: 'q4-1-4',
          prompt: '计算不定积分 $\\int \\frac{\\mathrm{d}x}{\\sqrt{4 - x^2}}$ 的结果是：',
          options: [
            '$\\frac{1}{2}\\arcsin\\frac{x}{2} + C$',
            '$\\frac{1}{2}\\arctan\\frac{x}{2} + C$',
            '$\\ln\\left|x + \\sqrt{4 - x^2}\\right| + C$',
            '$\\arcsin\\frac{x}{2} + C$',
          ],
          correctIndex: 3,
          explanation:
            '套用标准公式 $\\int \\frac{\\mathrm{d}x}{\\sqrt{a^2-x^2}} = \\arcsin\\frac{x}{a} + C$（注意前面无 $\\frac{1}{a}$！），取 $a=2$ 得 $\\arcsin\\frac{x}{2} + C$。',
          keyPoint: '标准含参基本积分公式',
        },
      ],
    },
    {
      id: 'quest-4-2',
      levelNumber: 2,
      title: '分部与换元工坊',
      subtitle: '分部积分、三角代换与根式代换',
      difficulty: '进阶',
      description: '运用“反对幂指三”与第二类换元术，驯服复杂乘积与根式积分。',
      badgeColor: 'blue',
      questions: [
        {
          id: 'q4-2-1',
          prompt: '计算不定积分 $\\int x\\ln x\\,\\mathrm{d}x$ 的结果为：',
          options: [
            '$\\frac{1}{2}x^2\\ln x - \\frac{1}{4}x^2 + C$',
            '$\\frac{1}{2}x^2\\ln x - \\frac{1}{2}x^2 + C$',
            '$x^2\\ln x - x^2 + C$',
            '$\\frac{1}{2}x^2\\ln x + \\frac{1}{4}x^2 + C$',
          ],
          correctIndex: 0,
          explanation:
            '按“反对幂指三”，幂函数 $x$ 进微分号：$\\frac{1}{2}\\int \\ln x\\,\\mathrm{d}(x^2) = \\frac{1}{2}x^2\\ln x - \\frac{1}{2}\\int x^2\\cdot\\frac{1}{x}\\,\\mathrm{d}x = \\frac{1}{2}x^2\\ln x - \\frac{1}{4}x^2 + C$。',
          keyPoint: '对数与幂函数分部积分',
        },
        {
          id: 'q4-2-2',
          prompt: '计算不定积分 $\\int \\frac{\\mathrm{d}x}{1 + \\sqrt{x}}$ 时，令 $t = \\sqrt{x}$ 得结果为：',
          options: [
            '$\\sqrt{x} - \\ln(1 + \\sqrt{x}) + C$',
            '$2\\sqrt{x} - 2\\ln(1 + \\sqrt{x}) + C$',
            '$2\\ln(1 + \\sqrt{x}) + C$',
            '$2\\sqrt{x} + 2\\ln(1 + \\sqrt{x}) + C$',
          ],
          correctIndex: 1,
          explanation:
            '令 $t = \\sqrt{x}$，则 $x = t^2,\\; \\mathrm{d}x = 2t\\,\\mathrm{d}t$。原式 $= \\int \\frac{2t}{1+t}\\,\\mathrm{d}t = 2\\int\\left(1 - \\frac{1}{1+t}\\right)\\mathrm{d}t = 2t - 2\\ln(1+t) + C$，回代 $t=\\sqrt{x}$ 即得正确答案。',
          keyPoint: '简单根式代换',
        },
        {
          id: 'q4-2-3',
          prompt: '计算不定积分 $\\int x e^{2x}\\,\\mathrm{d}x$ 的结果为：',
          options: [
            '$\\frac{1}{2}x e^{2x} + \\frac{1}{4}e^{2x} + C$',
            '$2x e^{2x} - 4e^{2x} + C$',
            '$\\frac{1}{2}x e^{2x} - \\frac{1}{4}e^{2x} + C$',
            '$\\frac{1}{2}x e^{2x} - \\frac{1}{2}e^{2x} + C$',
          ],
          correctIndex: 2,
          explanation:
            '$\\int x e^{2x}\\,\\mathrm{d}x = \\frac{1}{2}\\int x\\,\\mathrm{d}(e^{2x}) = \\frac{1}{2}xe^{2x} - \\frac{1}{2}\\int e^{2x}\\,\\mathrm{d}x = \\frac{1}{2}xe^{2x} - \\frac{1}{4}e^{2x} + C$。',
          keyPoint: '幂指分部积分',
        },
        {
          id: 'q4-2-4',
          prompt: '计算不定积分 $\\int \\frac{\\mathrm{d}x}{\\sin x\\cos x}$ 的结果是：',
          options: [
            '$\\ln|\\tan x| + C$',
            '$\\ln|\\sin x| + C$',
            '$\\frac{1}{2}\\ln|\\sin 2x| + C$',
            '$-\\ln|\\tan x| + C$',
          ],
          correctIndex: 0,
          explanation:
            '上下同除以 $\\cos^2 x$ 得 $\\int \\frac{\\sec^2 x\\,\\mathrm{d}x}{\\tan x} = \\int \\frac{\\mathrm{d}(\\tan x)}{\\tan x} = \\ln|\\tan x| + C$（也可用 $1=\\sin^2 x+\\cos^2 x$ 拆项）。',
          keyPoint: '三角有理式巧化正切',
        },
      ],
    },
    {
      id: 'quest-4-3',
      levelNumber: 3,
      title: '不定积分 Boss 殿堂',
      subtitle: '有理函数拆分、循环分部与综合技巧',
      difficulty: 'Boss',
      description: '直击武大期末不定积分压轴综合计算，展现大师级原函数直觉！',
      badgeColor: 'rose',
      questions: [
        {
          id: 'q4-3-1',
          prompt: '计算循环型分部积分 $\\int e^x \\sin x\\,\\mathrm{d}x$ 的结果为：',
          options: [
            '$\\frac{1}{2}e^x(\\sin x - \\cos x) + C$',
            '$\\frac{1}{2}e^x(\\sin x + \\cos x) + C$',
            '$\\frac{1}{2}e^x(\\cos x - \\sin x) + C$',
            '$e^x(\\sin x - \\cos x) + C$',
          ],
          correctIndex: 0,
          explanation:
            '连续两次将 $e^x$ 凑进微分号：$I = e^x\\sin x - \\int e^x\\cos x\\,\\mathrm{d}x = e^x\\sin x - e^x\\cos x - I$，移项得 $2I = e^x(\\sin x - \\cos x)$，除以 $2$ 加 $C$。',
          keyPoint: '循环型分部积分',
        },
        {
          id: 'q4-3-2',
          prompt: '【武大 2021-2022 期末真题】已知 $\\int x f(x)\\,\\mathrm{d}x = \\arctan x + C$，则 $\\int f(x)\\,\\mathrm{d}x$ 等于：',
          options: [
            '$\\ln|x| + \\frac{1}{2}\\ln(1 + x^2) + C$',
            '$\\ln|x| - \\frac{1}{2}\\ln(1 + x^2) + C$',
            '$\\frac{\\arctan x}{x} + C$',
            '$\\ln\\frac{|x|}{1 + x^2} + C$',
          ],
          correctIndex: 1,
          explanation:
            '两边求导得 $x f(x) = \\frac{1}{1+x^2} \\implies f(x) = \\frac{1}{x(1+x^2)} = \\frac{1}{x} - \\frac{x}{1+x^2}$，逐项积分得 $\\ln|x| - \\frac{1}{2}\\ln(1+x^2) + C$。',
          keyPoint: '原函数概念与有理分式拆分',
        },
        {
          id: 'q4-3-3',
          prompt: '计算不定积分 $\\int \\frac{\\mathrm{d}x}{x^2 + 2x + 5}$ 的结果是：',
          options: [
            '$\\arctan\\frac{x + 1}{2} + C$',
            '$\\frac{1}{4}\\arctan\\frac{x + 1}{2} + C$',
            '$\\frac{1}{2}\\arctan\\frac{x + 1}{2} + C$',
            '$\\frac{1}{2}\\ln(x^2 + 2x + 5) + C$',
          ],
          correctIndex: 2,
          explanation:
            '分母配方：$x^2 + 2x + 5 = (x+1)^2 + 2^2$，凑 $\\mathrm{d}(x+1)$ 套用 $\\frac{1}{a}\\arctan\\frac{u}{a}$ 公式得 $\\frac{1}{2}\\arctan\\frac{x+1}{2} + C$。',
          keyPoint: '二次不可约分母配方积分',
        },
        {
          id: 'q4-3-4',
          prompt: '计算不定积分 $\\int \\frac{x\\arctan x}{(1 + x^2)^{\\frac{3}{2}}}\\,\\mathrm{d}x$ 的结果为：',
          options: [
            '$\\frac{\\arctan x}{\\sqrt{1+x^2}} - \\frac{x}{\\sqrt{1+x^2}} + C$',
            '$-\\frac{\\arctan x}{\\sqrt{1+x^2}} + \\ln\\left(x+\\sqrt{1+x^2}\\right) + C$',
            '$\\frac{x\\arctan x}{\\sqrt{1+x^2}} + C$',
            '$-\\frac{\\arctan x}{\\sqrt{1+x^2}} + \\frac{x}{\\sqrt{1+x^2}} + C$',
          ],
          correctIndex: 3,
          explanation:
            '先凑微分：$\\frac{x\\,\\mathrm{d}x}{(1+x^2)^{\\frac{3}{2}}} = -\\mathrm{d}\\left(\\frac{1}{\\sqrt{1+x^2}}\\right)$，分部积分得 $-\\frac{\\arctan x}{\\sqrt{1+x^2}} + \\int\\frac{\\mathrm{d}x}{(1+x^2)^{\\frac{3}{2}}}$。对后者令 $x = \\tan t$ 得 $\\int \\cos t\\,\\mathrm{d}t = \\sin t = \\frac{x}{\\sqrt{1+x^2}}$，合并即得正确答案！',
          keyPoint: '凑微分 + 分部积分 + 三角代换综合',
        },
      ],
    },
  ],
}
