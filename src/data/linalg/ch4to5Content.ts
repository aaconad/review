import type { LinalgChapterContent } from './ch1to3Content'

// ============================================================================
// 第 4 章：向量空间与线性变换
// ============================================================================
export const LINALG_CH4_CONTENT: LinalgChapterContent = {
  id: 4,
  code: '第 4 章',
  title: '向量空间与线性变换',
  subtitle: '向量空间、基与维数、过渡矩阵、内积正交化与线性变换矩阵',
  keyFormula:
    '(\\beta_1, \\dots, \\beta_n) = (\\alpha_1, \\dots, \\alpha_n) P \\implies X = P Y, \\qquad B = P^{-1} A P',
  sections: [
    { code: '全部', title: '全部 5 节' },
    { code: '4.1', title: '向量空间与子空间' },
    { code: '4.2', title: '基、维数与坐标变换' },
    { code: '4.3', title: '向量的内积与施密特正交化' },
    { code: '4.4', title: '正交矩阵与正交变换' },
    { code: '4.5', title: '线性变换及其矩阵表示' },
  ],
  knowledge: [
    {
      id: 'la-k-4-1',
      section: '4.1',
      sectionTitle: '向量空间与子空间',
      title: '向量空间与子空间的封闭性判别',
      tag: '核心定义',
      summary:
        '非空集合 $W \\subseteq \\mathbb{R}^n$ 构成 $\\mathbb{R}^n$ 的子空间，当且仅当 $W$ 对**向量加法**和**数乘运算**均封闭（等价于对任意 $\\alpha, \\beta \\in W$ 及 $k, l \\in \\mathbb{R}$，均有 $k\\alpha + l\\beta \\in W$）。',
      formula:
        'W \\text{ 为子空间} \\iff W \\neq \\varnothing \\text{ 且 } \\forall \\alpha, \\beta \\in W,\\; k, l \\in \\mathbb{R},\\; k\\alpha + l\\beta \\in W',
      intuition:
        '子空间一定是经过原点 $0$ 的直线、平面或超平面；凡是不含零向量的集合（例如 $x_1 + x_2 = 1$）一定不是子空间！',
      pitfall:
        '快速排除法：先代入零向量 $0$ 检验是否在集合内，如果 $0 \\notin W$ 直接否决；再检验数乘 $-1$ 或 $2$ 是否封闭（例如 $x_1 \\ge 0$ 对乘 $-1$ 不封闭，$x_1^2 + x_2^2 = 0$ 仅含零向量反而构成零子空间）。',
    },
    {
      id: 'la-k-4-2',
      section: '4.2',
      sectionTitle: '基、维数与坐标变换',
      title: '基、维数、坐标与基扩充定理',
      tag: '核心定理',
      summary:
        '向量空间 $V$ 的一组线性无关且能生成整个 $V$ 的向量 $\\alpha_1, \\dots, \\alpha_r$ 称为 $V$ 的一组基，基中向量个数 $r$ 称为维数 $\\dim V$。任一 $\\gamma \\in V$ 唯一表为 $\\gamma = x_1\\alpha_1 + \\dots + x_r\\alpha_r$，称 $(x_1,\\dots,x_r)^T$ 为 $\\gamma$ 在该基下的坐标。子空间 $W$ 的任一组基都可扩充为全空间 $\\mathbb{R}^n$ 的基。',
      formula:
        '\\gamma = (\\alpha_1, \\alpha_2, \\dots, \\alpha_n) \\begin{pmatrix} x_1 \\\\ x_2 \\\\ \\vdots \\\\ x_n \\end{pmatrix} = A X',
      intuition:
        '基就像空间的坐标系标尺，维数就是自由度；把齐次方程的解空间基扩充为 $\\mathbb{R}^n$ 的基，只需补上几个标准单位向量使其拼成的方阵行列式非零即可。',
      pitfall:
        '注意坐标是**列向量**！而且同一向量在不同基下的坐标不同，但空间维数 $\\dim V$ 与基的选取无关。',
    },
    {
      id: 'la-k-4-3',
      section: '4.2',
      sectionTitle: '基、维数与坐标变换',
      title: '过渡矩阵与坐标变换公式',
      tag: '高频考点',
      summary:
        '设基（I）$\\alpha_1,\\dots,\\alpha_n$ 到基（II）$\\beta_1,\\dots,\\beta_n$ 满足 $(\\beta_1,\\dots,\\beta_n) = (\\alpha_1,\\dots,\\alpha_n) P$，称可逆阵 $P$ 为由基（I）到基（II）的过渡矩阵。若向量 $\\gamma$ 在基（I）和基（II）下的坐标分别为 $X$ 和 $Y$，则满足逆变关系 $X = PY$。',
      formula:
        '(\\beta_1,\\dots,\\beta_n) = (\\alpha_1,\\dots,\\alpha_n) P \\iff P = A^{-1} B, \\qquad X = P Y \\iff Y = P^{-1} X',
      intuition:
        '“旧基乘 $P$ 得新基，新坐标左乘 $P$ 变旧坐标”：因为 $\\gamma = [\\alpha]X = [\\beta]Y = [\\alpha]PY$，两边消去 $[\\alpha]$ 立得 $X = PY$！永远不用死记硬背。',
      pitfall:
        '武大期末必考陷阱：方向切忌写反！由旧基到新基的过渡矩阵 $P$ 满足**新基 = 旧基 $\\cdot P$**，其第 $j$ 列是新基向量 $\\beta_j$ 在旧基下的坐标；而求新坐标 $Y$ 需要算 $Y = P^{-1}X$！',
    },
    {
      id: 'la-k-4-4',
      section: '4.3',
      sectionTitle: '向量的内积与施密特正交化',
      title: '内积、范数与 Cauchy-Schwarz 不等式',
      tag: '核心定义',
      summary:
        '实向量 $\\alpha, \\beta \\in \\mathbb{R}^n$ 的标准内积为 $[\\alpha, \\beta] = \\alpha^T \\beta = \\sum_{i=1}^n a_i b_i$，范数（长度）为 $\\|\\alpha\\| = \\sqrt{[\\alpha, \\alpha]}$。两非零向量正交等价于 $[\\alpha, \\beta] = 0$。两两正交的非零向量组必线性无关。',
      formula:
        '|[\\alpha, \\beta]| \\le \\|\\alpha\\| \\cdot \\|\\beta\\|, \\qquad \\cos\\theta = \\frac{[\\alpha, \\beta]}{\\|\\alpha\\| \\cdot \\|\\beta\\|}',
      intuition:
        '正交就是高维空间里的“相互垂直”；非零正交向量组绝不共面，所以天然线性无关，且计算任意向量在标准正交基下的坐标只需做内积 $x_i = [\\gamma, e_i]$！',
      pitfall:
        '只有**非零**两两正交向量组才一定线性无关！如果向量组中混入了零向量，虽与所有向量内积为 $0$，但整体线性相关。',
    },
    {
      id: 'la-k-4-5',
      section: '4.3',
      sectionTitle: '向量的内积与施密特正交化',
      title: '施密特（Gram-Schmidt）正交化与单位化',
      tag: '高频考点',
      summary:
        '对线性无关向量组 $\\alpha_1, \\alpha_2, \\alpha_3$，逐个减去在已构造正交向量方向上的投影得到正交组 $\\beta_1, \\beta_2, \\beta_3$，再除以各自范数得到标准正交组 $e_1, e_2, e_3$。',
      formula:
        '\\beta_1 = \\alpha_1, \\quad \\beta_2 = \\alpha_2 - \\frac{[\\alpha_2, \\beta_1]}{[\\beta_1, \\beta_1]}\\beta_1, \\quad \\beta_3 = \\alpha_3 - \\frac{[\\alpha_3, \\beta_1]}{[\\beta_1, \\beta_1]}\\beta_1 - \\frac{[\\alpha_3, \\beta_2]}{[\\beta_2, \\beta_2]}\\beta_2, \\quad e_i = \\frac{\\beta_i}{\\|\\beta_i\\|}',
      intuition:
        '每一步都是把新向量身上沿着前面正交轴的“影子（投影）”剥离掉，剩下的分量必然严格垂直于前面所有向量。',
      pitfall:
        '技巧提示：正交化过程中可以把 $\\beta_2$ 整体乘以一个非零常数消去分母再参与 $\\beta_3$ 的计算（因为伸缩不改变正交方向），最后一步再统一单位化，能极大降低分数算错率！',
    },
    {
      id: 'la-k-4-6',
      section: '4.4',
      sectionTitle: '正交矩阵与正交变换',
      title: '正交矩阵的充要条件与保长保角性',
      tag: '核心定理',
      summary:
        '实方阵 $Q$ 满足 $Q^T Q = E$（即 $Q^{-1} = Q^T$）称为正交矩阵。其充要条件是 $Q$ 的列（行）向量组为标准正交基。正交变换 $y = Qx$ 保持向量内积、长度与夹角不变，且 $|Q| = \\pm 1$。',
      formula:
        'Q^T Q = Q Q^T = E \\iff Q^{-1} = Q^T \\implies |Q| = \\pm 1,\\; \\|Qx\\| = \\|x\\|,\\; [Qx, Qy] = [x, y]',
      intuition:
        '正交矩阵就是刚体运动（旋转或镜面反射）：图形怎么转、怎么翻转，边长和角度都不会发生任何扭曲，体积绝对值恒为 $1$。',
      pitfall:
        '注意正交矩阵的乘积、转置、逆仍是正交矩阵，但两个正交矩阵的**和**一般不是正交矩阵！另外 $|Q|=\\pm 1$ 只是必要条件，不是充分条件。',
    },
    {
      id: 'la-k-4-7',
      section: '4.5',
      sectionTitle: '线性变换及其矩阵表示',
      title: '线性变换在基下的矩阵及换基相似公式',
      tag: '核心定理',
      summary:
        '映射 $T: V \\to V$ 满足 $T(k\\alpha + l\\beta) = k T(\\alpha) + l T(\\beta)$ 称为线性变换。若 $T(\\alpha_1,\\dots,\\alpha_n) = (\\alpha_1,\\dots,\\alpha_n) A$，称 $A$ 为 $T$ 在基 $\\alpha_1,\\dots,\\alpha_n$ 下的矩阵。若基（I）到基（II）的过渡矩阵为 $P$，则 $T$ 在基（II）下的矩阵为 $B = P^{-1}AP$。',
      formula:
        'T(\\alpha_1,\\dots,\\alpha_n) = (\\alpha_1,\\dots,\\alpha_n) A, \\qquad B = P^{-1} A P, \\qquad \\dim(\\ker T) + \\dim(\\operatorname{Im} T) = \\dim V',
      intuition:
        '把基向量经过 $T$ 变换后的像在该基下的坐标**按列排放**，就拼出了线性变换矩阵 $A$；换了新基，就像“先把新坐标变回旧坐标（左乘 $P$），做旧变换（左乘 $A$），再变回新坐标（左乘 $P^{-1}$）”，恰好是 $P^{-1}AP$！',
      pitfall:
        '写线性变换矩阵 $A$ 时，务必把 $T(\\alpha_j)$ 的展开系数**竖着写成第 $j$ 列**，切忌横着写成第 $j$ 行（写反就成了 $A^T$）！',
    },
  ],
  techniques: [
    {
      id: 'la-tech-4-1',
      badge: '必杀技 01',
      title: '过渡矩阵与坐标变换“增广行变换一步法”',
      scenario: '给定两组基 $A = (\\alpha_1,\\dots,\\alpha_n)$ 与 $B = (\\beta_1,\\dots,\\beta_n)$ 以及向量 $\\gamma$，求过渡矩阵 $P$ 及 $\\gamma$ 在新基下的坐标（武大 22-23 期末原题）。',
      steps: [
        '明确方向：由基 $A$ 到基 $B$ 的过渡矩阵满足 $B = AP \\implies P = A^{-1}B$。',
        '若 $A$ 为标准单位基 $E$，则过渡矩阵直接就是 $P = B$，无需任何计算！',
        '一般情形，拼增广阵 $(A \\mid B)$ 仅用初等行变换化为 $(E \\mid P)$；同时求 $\\gamma$ 在基 $B$ 下的坐标 $Y = B^{-1}\\gamma$，可直接拼 $(B \\mid \\gamma) \\xrightarrow{\\text{行变换}} (E \\mid Y)$。',
      ],
      keyFormula:
        '(A \\mid B) \\xrightarrow{\\text{初等行变换}} (E \\mid P), \\qquad (B \\mid \\gamma) \\xrightarrow{\\text{初等行变换}} (E \\mid Y)',
      exampleTitle: '【武大 2020-2021 期末填空真题】$\\beta_1=\\alpha_1-\\alpha_2, \\beta_2=\\alpha_1+\\alpha_2+\\alpha_3, \\beta_3=\\alpha_1+2\\alpha_2+3\\alpha_3$，求过渡矩阵 $S$ 及 $x=5\\beta_1-4\\beta_2+2\\beta_3$ 在基 $\\alpha$ 下的坐标',
      exampleSteps: [
        '按列写出系数得过渡矩阵 $S = \\begin{pmatrix} 1 & 1 & 1 \\\\ -1 & 1 & 2 \\\\ 0 & 1 & 3 \\end{pmatrix}$。',
        '已知 $x$ 在新基 $\\beta$ 下的坐标 $Y = (5, -4, 2)^T$。',
        '套用坐标变换 $X = SY = \\begin{pmatrix} 1 & 1 & 1 \\\\ -1 & 1 & 2 \\\\ 0 & 1 & 3 \\end{pmatrix}\\begin{pmatrix} 5 \\\\ -4 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ -5 \\\\ 2 \\end{pmatrix}$。',
      ],
      warning: '先分清题目给的是旧坐标求新坐标（$Y=P^{-1}X$）还是给新坐标求旧坐标（$X=PY$），写一行 $x = [\\alpha]X = [\\beta]Y = [\\alpha]PY$ 绝不会反！',
    },
    {
      id: 'la-tech-4-2',
      badge: '必杀技 02',
      title: '子空间求基、维数并扩充为 $\\mathbb{R}^n$ 基三步法',
      scenario: '给定齐次方程定义的子空间 $W$（或生成子空间 $L(\\alpha_1,\\dots,\\alpha_s)$），求基、维数并扩充为 $\\mathbb{R}^n$ 的基（武大 23-24 期末 14 分大题）。',
      steps: [
        '求基与维数：若 $W$ 是齐次方程解空间，直接求基础解系 $\\xi_1,\\dots,\\xi_r$ 即为基，维数为 $r = n - R(A)$；若 $W$ 是向量组张成空间，求极大无关组即为基。',
        '扩充基：选取标准单位向量 $e_{i_1}, \\dots, e_{i_{n-r}}$ 补在 $\\xi_1, \\dots, \\xi_r$ 之后（最稳妥的是把 $\\xi_1,\\dots,\\xi_r$ 排成行化阶梯形，缺哪几列主元就补哪几个标准单位向量！）。',
        '验证行列式非零：计算补齐后 $n$ 阶方阵的行列式非零，即严格证明构成 $\\mathbb{R}^n$ 的一组基。',
      ],
      keyFormula:
        'W = \\{x \\in \\mathbb{R}^4 \\mid x_1+x_2-x_3-x_4=0\\} \\implies \\dim W = 3,\\; \\text{基 } \\xi_1, \\xi_2, \\xi_3 \\text{ 补 } e_1 \\text{ 得 } \\mathbb{R}^4 \\text{ 的基}',
      exampleTitle: '【武大 2023-2024 期末真题】求 $W = \\{(x_1,x_2,x_3,x_4)^T \\mid x_1+x_2-x_3-x_4=0\\}$ 的基与维数，并扩充为 $\\mathbb{R}^4$ 的基',
      exampleSteps: [
        '方程 $x_1 = -x_2 + x_3 + x_4$ 有 $3$ 个自由变量，取基础解系 $\\xi_1=(-1,1,0,0)^T, \\xi_2=(1,0,1,0)^T, \\xi_3=(1,0,0,1)^T$，故 $\\dim W = 3$。',
        '观察 $\\xi_1,\\xi_2,\\xi_3$ 在第 $2,3,4$ 分量上已是单位阵，只需补充 $e_1 = (1,0,0,0)^T$！',
        '验证行列式 $\\begin{vmatrix} 1 & -1 & 1 & 1 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{vmatrix} = 1 \\neq 0$，故 $e_1, \\xi_1, \\xi_2, \\xi_3$ 是 $\\mathbb{R}^4$ 的一组基。',
      ],
      warning: '扩充的向量必须与原基向量线性无关，一定要写出行列式非零或秩为 $n$ 的验证步骤才能拿满证明分！',
    },
    {
      id: 'la-tech-4-3',
      badge: '必杀技 03',
      title: '施密特正交化“去分母防错技巧”',
      scenario: '把 $3$ 个线性无关向量正交化并单位化，或为实对称矩阵重特征值构造标准正交特征向量。',
      steps: [
        '先验正交性：若原向量组里已有某两个向量天然正交，立刻把它们排在 $\\alpha_1, \\alpha_2$ 位置，省去一次正交化！',
        '计算 $\\beta_2 = \\alpha_2 - \\frac{[\\alpha_2, \\beta_1]}{[\\beta_1, \\beta_1]}\\beta_1$ 后，若出现分数，立即乘以分母的整数倍得到同方向的整数向量 $\\tilde{\\beta}_2$（并检查 $[\\tilde{\\beta}_2, \\beta_1] = 0$）。',
        '用整数向量 $\\beta_1, \\tilde{\\beta}_2$ 算 $\\beta_3$，全部算出后立即逐对验证内积为 $0$，最后统一除以各自模长完成单位化。',
      ],
      keyFormula:
        '\\tilde{\\beta}_2 = c \\cdot \\beta_2 \\;(c \\neq 0) \\implies [\\tilde{\\beta}_2, \\beta_1] = 0,\\; \\text{无分数参与 } \\beta_3 \\text{ 运算}',
      exampleTitle: '【经典模型】将 $\\alpha_1=(1,1,0)^T, \\alpha_2=(1,0,1)^T, \\alpha_3=(0,1,1)^T$ 标准正交化',
      exampleSteps: [
        '取 $\\beta_1 = (1,1,0)^T$，则 $[\\beta_1,\\beta_1]=2$，$[\\alpha_2,\\beta_1]=1$，得 $\\beta_2 = (1,0,1)^T - \\frac{1}{2}(1,1,0)^T = \\frac{1}{2}(1,-1,2)^T$，取整数向量 $\\tilde{\\beta}_2 = (1,-1,2)^T$。',
        '算 $\\beta_3 = (0,1,1)^T - \\frac{1}{2}(1,1,0)^T - \\frac{1}{6}(1,-1,2)^T = \\frac{1}{3}(-2, 2, 2)^T$，取整数向量 $\\tilde{\\beta}_3 = (-1,1,1)^T$。',
        '检查两两内积均为 $0$，单位化得 $e_1=\\frac{1}{\\sqrt{2}}(1,1,0)^T,\\; e_2=\\frac{1}{\\sqrt{6}}(1,-1,2)^T,\\; e_3=\\frac{1}{\\sqrt{3}}(-1,1,1)^T$。',
      ],
      warning: '每算完一个 $\\beta_k$ 就花 $2$ 秒口算一次它与前面所有 $\\beta_i$ 的点积是否为 $0$，这是零失误的黄金习惯！',
    },
    {
      id: 'la-tech-4-4',
      badge: '必杀技 04',
      title: '线性变换矩阵“按列求像 + 相似换基法”',
      scenario: '求线性变换 $T$ 在标准基或指定基下的矩阵表示，以及验证核空间与像空间的维数关系。',
      steps: [
        '直接法：逐个算出基向量 $\\alpha_1, \\dots, \\alpha_n$ 在 $T$ 下的像 $T(\\alpha_j)$，将 $T(\\alpha_j)$ 用 $\\alpha_1,\\dots,\\alpha_n$ 线性表出，系数**按列**填入 $A$。',
        '间接换基法：若标准基下的矩阵 $A$ 一眼就能看出（如坐标线性公式），先写 $A$ 和过渡矩阵 $P = (\\beta_1,\\dots,\\beta_n)$，再用 $B = P^{-1}AP$ 直接得新基下的矩阵！',
        '求核与像：$\\ker T$ 对应齐次方程 $Ax=0$ 的解空间，$\\operatorname{Im} T$ 对应 $A$ 的列空间，满足 $\\dim(\\ker T) + \\dim(\\operatorname{Im} T) = n$。',
      ],
      keyFormula:
        'T(x_1, x_2, x_3)^T = A \\begin{pmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{pmatrix}, \\qquad B = P^{-1} A P',
      exampleTitle: '【高频考点】求微分变换 $D(f) = f\'(x)$ 在多项式空间 $P_3$ 基 $1, x, x^2$ 下的矩阵',
      exampleSteps: [
        '分别求三个基向量的像：$D(1) = 0$，$D(x) = 1$，$D(x^2) = 2x$。',
        '按基 $(1, x, x^2)$ 写出坐标列向量：$(0,0,0)^T,\\; (1,0,0)^T,\\; (0,2,0)^T$。',
        '按列拼接得矩阵 $A = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 2 \\\\ 0 & 0 & 0 \\end{pmatrix}$，立刻看出 $R(A)=2$，故 $\\dim(\\operatorname{Im} D)=2,\\; \\dim(\\ker D)=1$（常数多项式）。',
      ],
      warning: '切忌把像的坐标横着写进矩阵行里！口诀：变换矩阵列是像（第 $j$ 列 = $T(\\alpha_j)$ 的坐标）。',
    },
  ],
  flashcards: [
    {
      id: 'la-fc-4-1',
      category: '概念辨析',
      frontTitle: '如何一秒排除不是子空间的集合？',
      frontBody: '集合 $W = \\{(x_1, x_2, x_3)^T \\mid x_1 + x_2 + x_3 = 1\\}$ 是 $\\mathbb{R}^3$ 的子空间吗？',
      backTitle: '不是！因为不含零向量 $0$',
      backBody: '任何向量空间必含零向量 $0$（数乘 $0\\cdot\\alpha = 0$）。代入 $(0,0,0)^T$ 得 $0\\neq 1$，立即否定。只有齐次方程解集才是子空间。',
      mnemonic: '口诀：先验零向量，再验加与乘。',
    },
    {
      id: 'la-fc-4-2',
      category: '高频公式',
      frontTitle: '由基 $\\alpha$ 到基 $\\beta$ 的过渡矩阵与坐标变换？',
      frontBody: '若 $(\\beta_1,\\dots,\\beta_n) = (\\alpha_1,\\dots,\\alpha_n) P$，同一向量在两基下的坐标 $X$（基 $\\alpha$）和 $Y$（基 $\\beta$）满足什么关系？',
      backTitle: '$X = PY$（即 $Y = P^{-1}X$）',
      backBody: '由 $\\gamma = [\\alpha]X = [\\beta]Y = [\\alpha]PY$ 且基线性无关，两边消去 $[\\alpha]$ 立得 $X = PY$。',
      mnemonic: '口诀：新基 = 旧基右乘 $P$，旧坐标 = $P$ 左乘新坐标。',
    },
    {
      id: 'la-fc-4-3',
      category: '核心定理',
      frontTitle: '正交向量组一定线性无关吗？',
      frontBody: '判断命题“若向量组 $\\alpha_1, \\dots, \\alpha_m$ 两两正交，则必线性无关”是否正确？',
      backTitle: '不一定！必须加上“非零”前提',
      backBody: '若包含零向量（零向量与任何向量正交），则必线性相关。正确表述为：**非零**两两正交向量组必线性无关。',
      mnemonic: '口诀：非零正交必无关，混入零元必相关。',
    },
    {
      id: 'la-fc-4-4',
      category: '核心公式',
      frontTitle: '向量在标准正交基下的坐标怎么求？',
      frontBody: '设 $e_1, \\dots, e_n$ 是 $\\mathbb{R}^n$ 的标准正交基，向量 $\\gamma$ 在此基下的第 $i$ 个坐标 $x_i$ 等于什么？',
      backTitle: '$x_i = [\\gamma, e_i] = \\gamma^T e_i$',
      backBody: '因为 $\\gamma = \\sum_{j=1}^n x_j e_j$，两边与 $e_i$ 做内积，由 $[e_j, e_i] = \\delta_{ij}$ 立即得到 $x_i = [\\gamma, e_i]$，无需解方程组！',
      mnemonic: '口诀：标准正交基，坐标即点积。',
    },
    {
      id: 'la-fc-4-5',
      category: '核心定理',
      frontTitle: '正交矩阵的四大等价刻画？',
      frontBody: '实方阵 $Q$ 是正交矩阵有哪些等价条件？行列式 $|Q|$ 等于多少？',
      backTitle: '$Q^T Q = E \\iff Q^{-1} = Q^T \\iff$ 列（或行）为标准正交基；$|Q|=\\pm 1$',
      backBody: '由 $|Q^T Q| = |Q|^2 = 1$ 得 $|Q| = \\pm 1$。注意 $Q^T$ 和 $Q^{-1}$ 也是正交矩阵。',
      mnemonic: '口诀：转置等于逆，行列式正负一。',
    },
    {
      id: 'la-fc-4-6',
      category: '高频考点',
      frontTitle: '施密特正交化第二步 $\\beta_2$ 的公式？',
      frontBody: '写出由 $\\alpha_1, \\alpha_2$ 构造正交向量 $\\beta_1, \\beta_2$ 的公式。',
      backTitle: '$\\beta_1 = \\alpha_1,\\quad \\beta_2 = \\alpha_2 - \\frac{[\\alpha_2, \\beta_1]}{[\\beta_1, \\beta_1]} \\beta_1$',
      backBody: '记住分子是 $[\\alpha_2, \\beta_1]$，分母是已正交向量自己的长度平方 $[\\beta_1, \\beta_1]$，千万别写成 $[\\alpha_2, \\alpha_2]$！',
      mnemonic: '口诀：减掉投影，分母永远是旧正交向量的自内积。',
    },
    {
      id: 'la-fc-4-7',
      category: '核心公式',
      frontTitle: '线性变换在不同基下的矩阵关系？',
      frontBody: '设 $T$ 在基 $\\alpha$ 下矩阵为 $A$，由基 $\\alpha$ 到基 $\\beta$ 的过渡矩阵为 $P$，求 $T$ 在基 $\\beta$ 下的矩阵 $B$。',
      backTitle: '$B = P^{-1} A P$（矩阵相似）',
      backBody: '同一线性变换在不同基下的矩阵必然相似！反过来，相似矩阵可看作同一线性变换在不同基下的表示。',
      mnemonic: '口诀：同一变换换基看，新矩阵是 $P^{-1}AP$。',
    },
    {
      id: 'la-fc-4-8',
      category: '核心定理',
      frontTitle: '线性变换的秩-零化度（维数）公式？',
      frontBody: '设 $T: V \\to V$ 是 $n$ 维空间的线性变换，$\\ker T$ 与 $\\operatorname{Im} T$ 的维数满足什么关系？',
      backTitle: '$\\dim(\\ker T) + \\dim(\\operatorname{Im} T) = n$',
      backBody: '若 $T$ 在某基下矩阵为 $A$，则 $\\dim(\\operatorname{Im} T) = R(A)$，$\\dim(\\ker T) = n - R(A)$，相加恒等于 $n$。',
      mnemonic: '口诀：核维加像维，永远等于总维数。',
    },
    {
      id: 'la-fc-4-9',
      category: '重要性质',
      frontTitle: '两组标准正交基之间的过渡矩阵是什么矩阵？',
      frontBody: '若基（I）和基（II）都是标准正交基，由（I）到（II）的过渡矩阵 $P$ 有何特殊性质？',
      backTitle: '$P$ 必为正交矩阵！',
      backBody: '因为 $[\\beta] = [\\alpha]P$，两边取转置乘自身：$E = [\\beta]^T[\\beta] = P^T ([\\alpha]^T[\\alpha]) P = P^T E P = P^T P$，故 $P$ 为正交阵。',
      mnemonic: '口诀：标正到标正，过渡必正交。',
    },
    {
      id: 'la-fc-4-10',
      category: '解题套路',
      frontTitle: '求 $n$ 阶矩阵空间 $M_n(\\mathbb{R})$ 或多项式空间 $P_n$ 的维数？',
      frontBody: '次数不超过 $3$ 的实系数多项式空间 $P_4 = \\{a_0 + a_1 x + a_2 x^2 + a_3 x^3\\}$ 的维数是多少？',
      backTitle: '维数为 $4$（基为 $1, x, x^2, x^3$）',
      backBody: '注意含常数项 $1 = x^0$，所以次数 $\\le k$ 的多项式空间维数是 $k + 1$ 而不是 $k$！$M_n(\\mathbb{R})$ 的维数为 $n^2$。',
      mnemonic: '口诀：多项式维数是最高次加一，别漏常数项 $1$。',
    },
  ],
  quests: [
    {
      id: 'la-q-4-1',
      levelNumber: 1,
      title: '空间与坐标基础关',
      subtitle: '子空间判别、基与维数、坐标变换',
      difficulty: '入门',
      description: '掌握向量空间的封闭性判别与基坐标的基本换算。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'la-q-4-1-1',
          prompt: '下列集合中，构成 $\\mathbb{R}^3$ 的子空间的是：',
          options: [
            '$W_1 = \\{(x_1, x_2, x_3)^T \\mid x_1 + x_2 + x_3 = 1\\}$',
            '$W_2 = \\{(x_1, x_2, x_3)^T \\mid x_1 x_2 = 0\\}$',
            '$W_3 = \\{(x_1, x_2, x_3)^T \\mid x_1 - 2x_2 + 3x_3 = 0\\}$',
            '$W_4 = \\{(x_1, x_2, x_3)^T \\mid x_1 \\ge 0\\}$',
          ],
          correctIndex: 2,
          explanation:
            '$W_3$ 是齐次线性方程的解空间，对加法与数乘封闭。$W_1$ 不含零向量；$W_2$ 对加法不封闭（如 $(1,0,0)^T+(0,1,0)^T=(1,1,0)^T\\notin W_2$）；$W_4$ 对乘 $-1$ 不封闭。',
          keyPoint: '子空间封闭性判别',
        },
        {
          id: 'la-q-4-1-2',
          prompt: '子空间 $W = \\{(x_1, x_2, x_3, x_4)^T \\in \\mathbb{R}^4 \\mid x_1 + x_2 = 0,\\; x_3 - x_4 = 0\\}$ 的维数为：',
          options: ['$1$', '$2$', '$3$', '$4$'],
          correctIndex: 1,
          explanation: '方程组系数矩阵 $\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & -1 \\end{pmatrix}$ 的秩为 $2$，故解空间维数 $\\dim W = 4 - 2 = 2$。',
          keyPoint: '齐次方程解空间维数',
        },
        {
          id: 'la-q-4-1-3',
          prompt: '设 $3$ 维向量 $\\beta$ 在基 $\\alpha_1, \\alpha_2, \\alpha_3$ 下的坐标为 $(1, 2, 1)^T$，则 $\\beta$ 在新基 $\\alpha_1+\\alpha_2,\\; \\alpha_1+\\alpha_2+\\alpha_3,\\; \\alpha_1-\\alpha_2$ 下的坐标为：',
          options: [
            '$\\left(\\frac{1}{2}, 1, -\\frac{1}{2}\\right)^T$',
            '$(1, 1, -1)^T$',
            '$\\left(\\frac{3}{2}, 1, -\\frac{1}{2}\\right)^T$',
            '$(1, 2, 0)^T$',
          ],
          correctIndex: 0,
          explanation:
            '武大 21-22 期末填空原题！设新坐标为 $(y_1, y_2, y_3)^T$，则 $\\beta = \\alpha_1 + 2\\alpha_2 + \\alpha_3 = y_1(\\alpha_1+\\alpha_2) + y_2(\\alpha_1+\\alpha_2+\\alpha_3) + y_3(\\alpha_1-\\alpha_2)$。比对系数得 $y_2 = 1$，$y_1 + y_3 = 0$，$y_1 - y_3 = 1$，解得 $y_1 = \\frac{1}{2},\\; y_2 = 1,\\; y_3 = -\\frac{1}{2}$。',
          keyPoint: '坐标变换公式与待定系数法',
        },
        {
          id: 'la-q-4-1-4',
          prompt: '次数不超过 $4$ 的全体实系数多项式构成的线性空间 $P_5$ 的维数是：',
          options: ['$3$', '$4$', '$5$', '$6$'],
          correctIndex: 2,
          explanation: '一组基为 $1, x, x^2, x^3, x^4$，共 $5$ 个向量，故维数为 $5$。',
          keyPoint: '多项式线性空间的维数',
        },
      ],
    },
    {
      id: 'la-q-4-2',
      levelNumber: 2,
      title: '内积与正交阵关',
      subtitle: '正交性、施密特正交化与正交矩阵性质',
      difficulty: '进阶',
      description: '熟练计算向量内积、正交化投影并判定正交矩阵。',
      badgeColor: 'amber',
      questions: [
        {
          id: 'la-q-4-2-1',
          prompt: '已知向量 $\\alpha = (1, 2, -1)^T$ 与 $\\beta = (k, 1, 3)^T$ 正交，则 $k =$：',
          options: ['$1$', '$-1$', '$5$', '$-5$'],
          correctIndex: 0,
          explanation: '正交充要条件为内积 $[\\alpha, \\beta] = k + 2 - 3 = 0$，解得 $k = 1$。',
          keyPoint: '向量正交的内积条件',
        },
        {
          id: 'la-q-4-2-2',
          prompt: '下列矩阵中是正交矩阵的是：',
          options: [
            '$\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$',
            '$\\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$',
            '$\\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$',
            '$\\begin{pmatrix} \\cos\\theta & \\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$',
          ],
          correctIndex: 1,
          explanation: '验证列向量单位且正交：B 的两列模长均为 $\\frac{\\sqrt{1+1}}{\\sqrt{2}} = 1$，内积为 $\\frac{1-1}{2} = 0$，故 B 为正交矩阵。D 的两列内积为 $2\\sin\\theta\\cos\\theta$，一般不为 $0$。',
          keyPoint: '正交矩阵的列标准正交判据',
        },
        {
          id: 'la-q-4-2-3',
          prompt: '对 $\\alpha_1 = (1, 1, 1)^T$ 和 $\\alpha_2 = (1, 2, 3)^T$ 进行施密特正交化，取 $\\beta_1 = \\alpha_1$，则 $\\beta_2 =$：',
          options: [
            '$(-1, 0, 1)^T$',
            '$(1, 0, -1)^T$',
            '$(0, 1, 2)^T$',
            '$(-1, 1, 0)^T$',
          ],
          correctIndex: 0,
          explanation: '$[\\beta_1, \\beta_1] = 3$，$[\\alpha_2, \\beta_1] = 1+2+3 = 6$，故 $\\beta_2 = (1,2,3)^T - \\frac{6}{3}(1,1,1)^T = (-1, 0, 1)^T$。',
          keyPoint: '施密特正交化计算',
        },
        {
          id: 'la-q-4-2-4',
          prompt: '设 $Q$ 为 $n$ 阶正交矩阵，则下列结论**不一定成立**的是：',
          options: [
            '$Q^T$ 是正交矩阵',
            '$Q^{-1}$ 是正交矩阵',
            '$|Q| = 1$',
            '$Q^2$ 是正交矩阵',
          ],
          correctIndex: 2,
          explanation: '正交矩阵的行列式满足 $|Q| = \\pm 1$，完全可以等于 $-1$（例如镜面反射矩阵 $\\operatorname{diag}(1, -1)$）。',
          keyPoint: '正交矩阵行列式性质',
        },
      ],
    },
    {
      id: 'la-q-4-3',
      levelNumber: 3,
      title: '线性变换综合 Boss 关',
      subtitle: '变换矩阵、换基相似与核像维数定理',
      difficulty: 'Boss',
      description: '打通抽象线性变换与矩阵相似之间的桥梁。',
      badgeColor: 'rose',
      questions: [
        {
          id: 'la-q-4-3-1',
          prompt: '定义 $\\mathbb{R}^2$ 上的线性变换 $T(x_1, x_2)^T = (2x_1 - x_2,\\; x_1 + 3x_2)^T$，则 $T$ 在标准基 $e_1, e_2$ 下的矩阵是：',
          options: [
            '$\\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}$',
            '$\\begin{pmatrix} 2 & 1 \\\\ -1 & 3 \\end{pmatrix}$',
            '$\\begin{pmatrix} 3 & -1 \\\\ 1 & 2 \\end{pmatrix}$',
            '$\\begin{pmatrix} -1 & 2 \\\\ 3 & 1 \\end{pmatrix}$',
          ],
          correctIndex: 0,
          explanation: '$T(e_1) = (2, 1)^T$ 放第 $1$ 列，$T(e_2) = (-1, 3)^T$ 放第 $2$ 列，得 $\\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}$。',
          keyPoint: '线性变换在标准基下的矩阵',
        },
        {
          id: 'la-q-4-3-2',
          prompt: '设线性变换 $T$ 在基 $\\alpha_1, \\alpha_2$ 下的矩阵为 $A$，由基 $\\alpha_1, \\alpha_2$ 到基 $\\beta_1, \\beta_2$ 的过渡矩阵为 $P$，则 $T$ 在基 $\\beta_1, \\beta_2$ 下的矩阵为：',
          options: ['$P A P^{-1}$', '$P^{-1} A P$', '$P^T A P$', '$A P$'],
          correctIndex: 1,
          explanation: '由 $T([\\beta]) = T([\\alpha]P) = [\\alpha]AP = [\\beta]P^{-1}AP$，知新基下矩阵为 $P^{-1}AP$。',
          keyPoint: '同一线性变换的换基相似公式',
        },
        {
          id: 'la-q-4-3-3',
          prompt: '设 $T$ 是 $\\mathbb{R}^4$ 上的线性变换，其在某基下的矩阵 $A$ 的秩为 $3$，则 $\\dim(\\ker T)$ 等于：',
          options: ['$0$', '$1$', '$3$', '$4$'],
          correctIndex: 1,
          explanation: '由秩-零化度定理 $\\dim(\\ker T) + \\dim(\\operatorname{Im} T) = 4$，且 $\\dim(\\operatorname{Im} T) = R(A) = 3$，故 $\\dim(\\ker T) = 1$。',
          keyPoint: '核空间与像空间维数公式',
        },
        {
          id: 'la-q-4-3-4',
          prompt: '在 $\\mathbb{R}^2$ 中，设 $T$ 为绕原点逆时针旋转 $\\frac{\\pi}{2}$ 的线性变换，则 $T$ 在标准基下的矩阵为：',
          options: [
            '$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$',
            '$\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$',
            '$\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$',
            '$\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$',
          ],
          correctIndex: 0,
          explanation: '逆时针旋转 $\\theta$ 的矩阵为 $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$。代入 $\\theta = \\frac{\\pi}{2}$ 得 $T(e_1) = e_2 = (0,1)^T$，$T(e_2) = -e_1 = (-1,0)^T$，即 $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$。',
          keyPoint: '平面旋转变换矩阵',
        },
      ],
    },
  ],
}

// ============================================================================
// 第 5 章：相似矩阵及二次型
// ============================================================================
export const LINALG_CH5_CONTENT: LinalgChapterContent = {
  id: 5,
  code: '第 5 章',
  title: '相似矩阵及二次型',
  subtitle: '特征值与特征向量、相似对角化、实对称矩阵、二次型标准形与正定性',
  keyFormula:
    'A \\xi = \\lambda \\xi, \\qquad Q^T A Q = \\Lambda = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n), \\qquad f(x) = x^T A x',
  sections: [
    { code: '全部', title: '全部 6 节' },
    { code: '5.1', title: '特征值与特征向量' },
    { code: '5.2', title: '相似矩阵与对角化条件' },
    { code: '5.3', title: '实对称矩阵的正交对角化' },
    { code: '5.4', title: '二次型及其矩阵表示' },
    { code: '5.5', title: '化二次型为标准形与惯性定理' },
    { code: '5.6', title: '正定二次型与正定矩阵' },
  ],
  knowledge: [
    {
      id: 'la-k-5-1',
      section: '5.1',
      sectionTitle: '特征值与特征向量',
      title: '特征值、特征向量与迹/行列式恒等式',
      tag: '核心定义',
      summary:
        '若 $n$ 阶方阵 $A$ 存在数 $\\lambda$ 和**非零**向量 $\\xi$ 使 $A\\xi = \\lambda \\xi$，则称 $\\lambda$ 为特征值，$\\xi$ 为对应特征向量。特征值是特征方程 $|\\lambda E - A| = 0$ 的根，且全部特征值之和等于迹 $\\operatorname{tr}(A)$，之积等于行列式 $|A|$。',
      formula:
        '\\sum_{i=1}^{n} \\lambda_i = \\sum_{i=1}^{n} a_{ii} = \\operatorname{tr}(A), \\qquad \\prod_{i=1}^{n} \\lambda_i = |A|',
      intuition:
        '特征向量是在变换 $A$ 作用下“方向不变、只做伸缩”的特殊轴线，特征值 $\\lambda$ 就是沿这条轴线的伸缩倍数。',
      pitfall:
        '零向量**绝不是**特征向量！但特征值 $\\lambda$ 可以等于 $0$（当且仅当 $|A|=0$，即 $A$ 不可逆）。',
    },
    {
      id: 'la-k-5-2',
      section: '5.1',
      sectionTitle: '特征值与特征向量',
      title: '衍生矩阵（$f(A), A^{-1}, A^*$）的特征值规律',
      tag: '高频考点',
      summary:
        '若 $A\\xi = \\lambda \\xi$，则对任意多项式 $f(x)$ 有 $f(A)\\xi = f(\\lambda)\\xi$；若 $A$ 可逆，则 $A^{-1}$ 的特征值为 $\\lambda^{-1}$，$A^*$ 的特征值为 $\\frac{|A|}{\\lambda}$，且它们共享同一个特征向量 $\\xi$！此外 $A^T$ 与 $A$ 具有完全相同的特征值。',
      formula:
        'A \\mapsto \\lambda \\implies \\begin{cases} f(A) \\mapsto f(\\lambda) \\\\ A^{-1} \\mapsto \\frac{1}{\\lambda} \\\\ A^* \\mapsto \\frac{|A|}{\\lambda} \\end{cases} \\quad (\\text{特征向量仍为 } \\xi)',
      intuition:
        '要求 $|A^{-1} + 3A - 2E|$ 这类行列式时，根本不需要算矩阵本身，直接把每个特征值 $\\lambda_i$ 代入 $\\frac{1}{\\lambda_i} + 3\\lambda_i - 2$ 全部乘起来就秒杀了！',
      pitfall:
        '注意 $A^T$ 与 $A$ 虽然特征值相同，但**特征向量一般不同**！另外，属于不同特征值的特征向量必线性无关。',
    },
    {
      id: 'la-k-5-3',
      section: '5.2',
      sectionTitle: '相似矩阵与对角化条件',
      title: '矩阵相似的不变量与可对角化充要条件',
      tag: '核心定理',
      summary:
        '若存在可逆阵 $P$ 使 $P^{-1}AP = B$，称 $A \\sim B$。相似矩阵有相同的特征多项式、特征值、迹、行列式和秩。$n$ 阶矩阵 $A$ 可相似对角化 $\\iff A$ 有 $n$ 个线性无关的特征向量 $\\iff$ 对每个 $k$ 重特征值 $\\lambda_i$，均有 $n - R(\\lambda_i E - A) = k$（几何重数等于代数重数）。',
      formula:
        'A \\sim \\Lambda \\iff \\text{对每个 } k \\text{ 重特征值 } \\lambda_i,\\; R(\\lambda_i E - A) = n - k',
      intuition:
        '拥有 $n$ 个互不相同的特征值是可对角化的**充分非必要条件**（武大 21-22 期末选择原题）：比如单位阵 $E$ 只有 $1$ 个 $n$ 重特征值，但它本来就是对角阵！',
      pitfall:
        '两个矩阵有相同的特征值、迹、行列式和秩，依然**不能推出**它们相似（例如 $\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$ 与 $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ 特征值均为 $1,1$ 但不相似）！',
    },
    {
      id: 'la-k-5-4',
      section: '5.3',
      sectionTitle: '实对称矩阵的正交对角化',
      title: '实对称矩阵的三大黄金定理',
      tag: '高频考点',
      summary:
        '若 $A$ 为实对称矩阵（$A^T = A$），则：① 特征值必全为实数；② 属于**不同**特征值的特征向量必**正交**；③ 必存在**正交矩阵** $Q$ 使得 $Q^{-1}AQ = Q^T A Q = \\Lambda$。',
      formula:
        'A^T = A \\implies \\exists \\text{ 正交阵 } Q,\\; Q^T A Q = \\operatorname{diag}(\\lambda_1, \\lambda_2, \\dots, \\lambda_n)',
      intuition:
        '实对称矩阵是线性代数里最完美的矩阵：它永远可以对角化，而且它的特征轴天然相互垂直，只需对重特征值内部做施密特正交化再全部单位化就拼出正交阵 $Q$！',
      pitfall:
        '构造 $Q$ 时，特征向量在 $Q$ 中的列顺序必须与对角阵 $\\Lambda$ 中特征值的顺序**严格一一对应**；且属于不同特征值的特征向量天然正交，只需单位化，**只需要对重特征值对应的线性无关特征向量做施密特正交化**！',
    },
    {
      id: 'la-k-5-5',
      section: '5.4',
      sectionTitle: '二次型及其矩阵表示',
      title: '二次型的唯一实对称矩阵表示与矩阵合同',
      tag: '核心定义',
      summary:
        '实二次齐次多项式 $f(x_1,\\dots,x_n) = \\sum_{i,j=1}^n a_{ij} x_i x_j = x^T A x$ 唯一对应一个实对称矩阵 $A$：平方项系数 $a_{ii}$ 放主对角线，交叉项 $2a_{ij} x_i x_j$ 的系数**平分一半**放在 $(i,j)$ 和 $(j,i)$ 位置。做可逆线性变换 $x = Cy$ 后，新矩阵为 $B = C^T A C$，称 $A$ 与 $B$ 合同（$A \\simeq B$）。',
      formula:
        'x = C y \\implies f(x) = y^T (C^T A C) y, \\qquad A \\simeq B \\iff \\exists \\text{ 可逆阵 } C,\\; C^T A C = B',
      intuition:
        '记住“平方放对角，交叉砍一半”就能 1 秒写出二次型矩阵 $A$。特别注意正交变换 $x=Qy$ 中 $Q^{-1}=Q^T$，所以 $Q^TAQ = Q^{-1}AQ$ 既是合同变换又是相似变换！',
      pitfall:
        '二次型的秩就是其对称矩阵 $A$ 的秩 $R(A)$；合同变换保持矩阵的秩和对称性，且**不改变正、负惯性指数**，但一般会改变特征值（除非是正交变换）！',
    },
    {
      id: 'la-k-5-6',
      section: '5.5',
      sectionTitle: '化二次型为标准形与惯性定理',
      title: '标准形、规范形与西尔维斯特惯性定理',
      tag: '核心定理',
      summary:
        '只含平方项的二次型称为标准形；系数只取 $1, -1, 0$ 的标准形称为规范形。**惯性定理**指出：无论用何种可逆实线性变换（配方法或正交变换法）化为标准形，正平方项个数 $p$（正惯性指数）与负平方项个数 $q$（负惯性指数）均唯一确定，且 $p + q = R(A)$。',
      formula:
        '\\text{实对称矩阵 } A \\simeq B \\iff p(A) = p(B) \\text{ 且 } q(A) = q(B) \\;(\\text{等价于正、负特征值个数相同})',
      intuition:
        '标准形不是唯一的（配方法得到的系数通常不是特征值），但规范形是绝对唯一的！判断两实对称阵是否合同，只需数一下它们各有几个正特征值、几个负特征值。',
      pitfall:
        '注意辨析相似与合同（武大 20-21 期末选择原题）：两实对称阵相似 $\\iff$ 特征值完全相同；两实对称阵合同 $\\iff$ 正、负特征值**个数**分别相同。故实对称阵相似必合同，但合同未必相似！',
    },
    {
      id: 'la-k-5-7',
      section: '5.6',
      sectionTitle: '正定二次型与正定矩阵',
      title: '正定二次型与正定矩阵的六大等价充要条件',
      tag: '高频考点',
      summary:
        '若对一切非零实向量 $x \\neq 0$ 恒有 $f(x) = x^T A x > 0$，称 $f$ 为正定二次型，对称阵 $A$ 为正定矩阵。判定正定性有六大核心充要条件，考场上可根据具体/抽象题型灵活切换。',
      formula:
        'A \\text{ 正定} \\iff \\text{所有特征值 } \\lambda_i > 0 \\iff \\text{各阶顺序主子式 } \\Delta_k > 0 \\iff p = n \\iff A \\simeq E \\iff A = C^T C\\;(C \\text{ 可逆})',
      intuition:
        '几何上正定二次型 $x^T A x = 1$ 代表一个闭合椭球面，原点是严格极小值点。具体数字矩阵用顺序主子式最快，抽象证明题用定义 $x^T A x > 0$ 或 $A = C^T C$ 最快！',
      pitfall:
        '千万别忘两个必要条件（可用于快速秒杀排除选项）：正定矩阵必满足①所有主对角元 $a_{ii} > 0$；②行列式 $|A| > 0$！但只有这两个条件不够充分，必须验证全部顺序主子式 $\\Delta_1, \\dots, \\Delta_n > 0$。',
    },
  ],
  techniques: [
    {
      id: 'la-tech-5-1',
      badge: '必杀技 01',
      title: '正交变换化二次型为标准形“五步满分模板”',
      scenario: '给定三元二次型 $f(x_1, x_2, x_3)$，求正交变换 $x = Qy$ 化为标准形（武大线代 A 几乎年年必考的 12 分压轴题！）。',
      steps: [
        '写矩阵：按“平方放对角、交叉砍一半”写出实对称矩阵 $A$。',
        '求特征值：展开 $|\\lambda E - A| = 0$（先用行/列变换凑出公因式 $(\\lambda - c)$ 再展开，绝不硬算三阶展开！），并用 $\\sum \\lambda_i = \\operatorname{tr}(A)$ 验算。',
        '求特征向量：对每个 $\\lambda_i$ 解 $(\\lambda_i E - A)x = 0$，求出基础解系（注意重特征值对应的基础解系个数必等于重数！）。',
        '正交单位化：不同特征值的特征向量已自动正交（可口算点积验算）；对重特征值的特征向量做施密特正交化，然后全部单位化为 $q_1, q_2, q_3$。',
        '写结论：拼正交阵 $Q = (q_1, q_2, q_3)$，写出“经正交变换 $x = Qy$，二次型化为标准形 $f = \\lambda_1 y_1^2 + \\lambda_2 y_2^2 + \\lambda_3 y_3^2$”。',
      ],
      keyFormula:
        'x = Q y \\implies f(x) = y^T (Q^T A Q) y = \\lambda_1 y_1^2 + \\lambda_2 y_2^2 + \\lambda_3 y_3^2',
      exampleTitle: '【武大 2023-2024 期末压轴真题】用正交变换化 $f = x_1^2 + 3x_2^2 + 3x_3^2 - 2x_1 x_2 + 2x_1 x_3 - 4x_2 x_3$ 为标准形',
      exampleSteps: [
        '写对称阵 $A = \\begin{pmatrix} 1 & -1 & 1 \\\\ -1 & 3 & -2 \\\\ 1 & -2 & 3 \\end{pmatrix}$，验算 $\\operatorname{tr}(A) = 7$。',
        '算 $|\\lambda E - A|$：将第 $2$ 行加到第 $3$ 行可立刻提出公因式 $(\\lambda - 1)$，因式分解得 $(\\lambda - 1)(\\lambda^2 - 6\\lambda) = \\lambda(\\lambda - 1)(\\lambda - 6) = 0$，验算 $0 + 1 + 6 = 7$！',
        '分别求三个特征向量并单位化，拼成正交阵 $Q$，即得标准形 $f = y_2^2 + 6y_3^2$（或按对应顺序写出）。',
      ],
      warning: '每算完特征值就验算迹 $\\sum\\lambda_i = \\operatorname{tr}(A)$，每算完特征向量就验算不同特征值间内积是否为 $0$——一旦内积不为 $0$ 说明前面必有算术笔误，立刻自查！',
    },
    {
      id: 'la-tech-5-2',
      badge: '必杀技 02',
      title: '配方法（含无平方项情形）化二次型为标准形',
      scenario: '题目要求用可逆线性变换（不限定正交变换）化二次型为标准形，或直接判定正负惯性指数。',
      steps: [
        '有平方项情形：挑一个含 $x_1^2$ 的项，把所有含 $x_1$ 的项全部归拢在一起配成完全平方，余下不含 $x_1$ 的部分继续对 $x_2$ 配方。',
        '无平方项情形（如 $f = 2x_1 x_2 + 2x_1 x_3 - 6x_2 x_3$）：先做可逆变换 $x_1 = y_1 + y_2,\\; x_2 = y_1 - y_2,\\; x_3 = y_3$，把 $2x_1 x_2$ 变成 $2y_1^2 - 2y_2^2$ 造出平方项，再按第一步继续配方！',
        '反解坐标关系：把 $y = Dx$ 反解成 $x = Cy$，确认 $|C|\\neq 0$，即得标准形与变换矩阵 $C$。',
      ],
      keyFormula:
        '\\text{无平方项必杀变换：} \\begin{cases} x_1 = y_1 + y_2 \\\\ x_2 = y_1 - y_2 \\\\ x_3 = y_3 \\end{cases} \\implies 2x_1 x_2 = 2y_1^2 - 2y_2^2',
      exampleTitle: '【经典模型】配方法化 $f = 2x_1 x_2 + 4x_1 x_3 - 2x_2 x_3$ 为标准形并求正负惯性指数',
      exampleSteps: [
        '令 $x_1 = y_1 + y_2,\\; x_2 = y_1 - y_2,\\; x_3 = y_3$，代入得 $f = 2(y_1^2 - y_2^2) + 2y_1 y_3 + 6y_2 y_3$。',
        '分别对 $y_1, y_2$ 配方：$f = 2\\left(y_1 + \\frac{1}{2}y_3\\right)^2 - 2\\left(y_2 - \\frac{3}{2}y_3\\right)^2 + 4y_3^2$。',
        '令 $z_1 = y_1 + \\frac{1}{2}y_3,\\; z_2 = y_2 - \\frac{3}{2}y_3,\\; z_3 = y_3$，得标准形 $f = 2z_1^2 - 2z_2^2 + 4z_3^2$，立得 $p = 2,\\; q = 1$！',
      ],
      warning: '配方法结束后必须把所有变量 $y_1, y_2, y_3$ 凑齐成满秩（可逆）替换，防止漏掉未出现的变量导致变换不可逆！',
    },
    {
      id: 'la-tech-5-3',
      badge: '必杀技 03',
      title: '秩 1 矩阵与特殊行和矩阵“特征值秒杀术”',
      scenario: '矩阵为 $A = \\alpha \\beta^T$（秩为 $1$）或各行元素之和恒等于常数 $c$（武大 23-24 期末第八题原题）。',
      steps: [
        '秩 $1$ 矩阵 $A = \\alpha \\beta^T$：由于 $R(A) = 1$，特征值 $0$ 至少是 $n - 1$ 重（对应解空间 $\\beta^T x = 0$ 的 $n-1$ 个无关特征向量）；最后一个特征值由迹直接得 $\\lambda_n = \\operatorname{tr}(A) = \\beta^T \\alpha$，对应特征向量恰为 $\\alpha$！',
        '行和相等矩阵：若 $A$ 每行之和均为 $c$，则 $A (1, 1, \\dots, 1)^T = c(1, 1, \\dots, 1)^T$，直接秒出特征值 $c$ 与特征向量 $(1,1,\\dots,1)^T$！',
        '结合对称性：若该行和相等阵还对称，其余特征向量必与 $(1,1,\\dots,1)^T$ 正交（分量和为 $0$）。',
      ],
      keyFormula:
        'A = \\alpha \\alpha^T \\;(\\alpha \\neq 0) \\implies \\text{特征值为 } \\|\\alpha\\|^2 \\text{（1重）与 } 0 \\text{（} n-1 \\text{重）}',
      exampleTitle: '【武大 2023-2024 期末真题】设 $\\alpha = (a_1,\\dots,a_n)^T \\neq 0$，$A = \\alpha \\alpha^T$，求 $A$ 的全部特征值与非零特征值对应的特征向量',
      exampleSteps: [
        '因 $R(A) = 1$，故 $Ax=0$ 的基础解系含 $n-1$ 个无关向量，即 $0$ 至少是 $n-1$ 重特征值。',
        '由特征值之和等于迹：$\\lambda_n + 0 + \\dots + 0 = \\operatorname{tr}(\\alpha\\alpha^T) = \\sum_{i=1}^n a_i^2 = \\alpha^T\\alpha > 0$。',
        '验证 $A\\alpha = (\\alpha\\alpha^T)\\alpha = (\\alpha^T\\alpha)\\alpha$，故非零特征值 $\\alpha^T\\alpha$ 的特征向量为 $k\\alpha\\;(k\\neq 0)$。',
      ],
      warning: '若 $\\beta^T \\alpha = 0$，则秩 $1$ 矩阵 $A = \\alpha\\beta^T$ 的全部 $n$ 个特征值都为 $0$，此时 $A \\neq O$ 故**不可相似对角化**！',
    },
    {
      id: 'la-tech-5-4',
      badge: '必杀技 04',
      title: '含参正定性判定“顺序主子式不等式组法”',
      scenario: '确定参数 $t$（或 $c$）的取值范围，使给定对称阵 $A$ 或二次型 $f$ 正定（武大 20-21 期末填空原题）。',
      steps: [
        '先确保矩阵 $A$ 是对称矩阵（若给二次型先按“平方放对角、交叉砍一半”写出 $A$）。',
        '依次写出 $1$ 阶、$2$ 阶、$\\dots$、$n$ 阶顺序主子式 $\\Delta_1, \\Delta_2, \\dots, \\Delta_n$（从左上角开始取 $k\\times k$ 子阵的行列式）。',
        '解不等式组 $\\Delta_1 > 0,\\; \\Delta_2 > 0,\\; \\dots,\\; \\Delta_n > 0$，取交集即为参数的充要范围！',
      ],
      keyFormula:
        'A \\text{ 正定} \\iff \\Delta_1 = a_{11} > 0,\\quad \\Delta_2 = \\begin{vmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\end{vmatrix} > 0,\\quad \\dots,\\quad \\Delta_n = |A| > 0',
      exampleTitle: '【武大 2020-2021 期末填空真题】若 $A = \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & c+2 & 0 \\\\ 1 & 0 & 5-c \\end{pmatrix}$ 正定，求 $c$ 的范围',
      exampleSteps: [
        '$\\Delta_1 = 1 > 0$ 恒成立。',
        '$\\Delta_2 = \\begin{vmatrix} 1 & 0 \\\\ 0 & c+2 \\end{vmatrix} = c + 2 > 0 \\implies c > -2$。',
        '$\\Delta_3 = (c+2)\\begin{vmatrix} 1 & 1 \\\\ 1 & 5-c \\end{vmatrix} = (c+2)(4 - c) > 0$，结合 $c > -2$ 得 $4 - c > 0 \\implies c < 4$。综上 $-2 < c < 4$。',
      ],
      warning: '必须检验**全部**顺序主子式都严格大于 $0$，切忌只算 $|A| > 0$（如 $\\operatorname{diag}(-1,-1)$ 满足 $|A|=1>0$ 却是负定矩阵）！',
    },
  ],
  flashcards: [
    {
      id: 'la-fc-5-1',
      category: '核心公式',
      frontTitle: '特征值与迹、行列式的关系？',
      frontBody: '设 $n$ 阶方阵 $A$ 的特征值为 $\\lambda_1, \\dots, \\lambda_n$，写出 $\\sum \\lambda_i$ 和 $\\prod \\lambda_i$。',
      backTitle: '$\\sum_{i=1}^n \\lambda_i = \\operatorname{tr}(A)$，$\\prod_{i=1}^n \\lambda_i = |A|$',
      backBody: '由特征多项式 $|\\lambda E - A| = \\lambda^n - \\operatorname{tr}(A)\\lambda^{n-1} + \\dots + (-1)^n |A|$ 及韦达定理即得。',
      mnemonic: '口诀：特征值之和等于迹，特征值之积等于行列式。',
    },
    {
      id: 'la-fc-5-2',
      category: '高频公式',
      frontTitle: '已知 $A$ 的特征值为 $\\lambda$，求 $A^{-1}, A^*, f(A)$ 的特征值？',
      frontBody: '设 $A$ 可逆，特征值为 $\\lambda$，写出 $A^{-1}$、$A^*$ 及 $A^2 + 3A - 2E$ 对应的特征值。',
      backTitle: '$\\frac{1}{\\lambda}$、$\\frac{|A|}{\\lambda}$、$\\lambda^2 + 3\\lambda - 2$',
      backBody: '所有这些矩阵都共享原来的特征向量 $\\xi$！利用这一性质可直接把多项式矩阵行列式化为特征值乘积。',
      mnemonic: '口诀：矩阵怎么算，特征值就怎么算（伴随就是行列式除以特征值）。',
    },
    {
      id: 'la-fc-5-3',
      category: '概念辨析',
      frontTitle: '“$A$ 有 $n$ 个不同特征值”与“$A$ 可相似对角化”是什么条件？',
      frontBody: '充分必要、充分非必要，还是必要非充分？',
      backTitle: '充分非必要条件',
      backBody: '不同特征值的特征向量必线性无关，故有 $n$ 个不同特征值必可对角化；反之不然，如单位阵 $E$ 只有 $1$ 个特征值 $1$ 但已是对角阵。',
      mnemonic: '口诀：全异必可对角，重根看几何重数够不够。',
    },
    {
      id: 'la-fc-5-4',
      category: '核心定理',
      frontTitle: '实对称矩阵为什么必可正交对角化？不同特征值特征向量何关系？',
      frontBody: '概括实对称矩阵关于特征值和特征向量的三大性质。',
      backTitle: '特征值全实数；异值特征向量必正交；必存在正交阵 $Q$ 使 $Q^TAQ=\\Lambda$',
      backBody: '正交变换中 $Q^{-1}=Q^T$，所以对实对称阵而言，正交对角化同时完成了相似对角化和合同对角化！',
      mnemonic: '口诀：实对称真听话，实根正交必对角。',
    },
    {
      id: 'la-fc-5-5',
      category: '易错辨析',
      frontTitle: '两个实对称矩阵“相似”与“合同”谁推谁？',
      frontBody: '设 $A, B$ 为 $n$ 阶实对称矩阵，判断相似与合同的逻辑关系。',
      backTitle: '相似 $\\implies$ 合同；合同 $\\not\\implies$ 相似',
      backBody: '相似要求全部特征值**数值**完全相同；合同只要求正、负特征值的**个数**分别相同。例如 $\\operatorname{diag}(1,2)$ 与 $\\operatorname{diag}(1,3)$ 合同但不相似。',
      mnemonic: '口诀：相似看数值，合同看正负个数；实对称相似必合同。',
    },
    {
      id: 'la-fc-5-6',
      category: '核心定理',
      frontTitle: '一般方阵满足 $A \\sim B$ 能推出哪些不变量相等？',
      frontBody: '列举相似矩阵必相等的五大核心不变量。',
      backTitle: '特征多项式、特征值、迹 $\\operatorname{tr}$、行列式 $|\\cdot|$、秩 $R$',
      backBody: '不仅 $R(A)=R(B)$，对任意常数 $k$ 都有 $R(kE - A) = R(kE - B)$！反过来，五大不变量都相等仍未必相似。',
      mnemonic: '口诀：特征、迹、行列式、秩，相似全守恒。',
    },
    {
      id: 'la-fc-5-7',
      category: '高频考点',
      frontTitle: '如何一秒写出二次型 $f(x_1, x_2, x_3)$ 对应的实对称矩阵？',
      frontBody: '二次型 $f = 2x_1^2 - x_2^2 + 4x_1 x_2 - 6x_2 x_3$ 对应的矩阵 $A$ 是什么？',
      backTitle: '$\\begin{pmatrix} 2 & 2 & 0 \\\\ 2 & -1 & -3 \\\\ 0 & -3 & 0 \\end{pmatrix}$',
      backBody: '平方项系数 $2, -1, 0$ 放在主对角线；交叉项 $4x_1x_2$ 砍半放 $(1,2),(2,1)$，$-6x_2x_3$ 砍半放 $(2,3),(3,2)$。',
      mnemonic: '口诀：平方放对角，交叉砍一半，缺项补为零。',
    },
    {
      id: 'la-fc-5-8',
      category: '核心定理',
      frontTitle: '判定实对称矩阵 $A$ 正定的最常用三大充要条件？',
      frontBody: '写出计算题和证明题中最常用的三种正定判别法。',
      backTitle: '① 特征值全 $> 0$；② 各阶顺序主子式全 $> 0$；③ 存在可逆阵 $C$ 使 $A = C^T C$',
      backBody: '此外还等价于正惯性指数 $p = n$，以及 $A$ 与单位阵 $E$ 合同（$A \\simeq E$）。',
      mnemonic: '口诀：特征全正、主子全正、可写 $C^TC$、合同单位阵。',
    },
    {
      id: 'la-fc-5-9',
      category: '重要结论',
      frontTitle: '幂等矩阵（$A^2=A$）和对合矩阵（$A^2=E$）的特征值只能取哪些值？',
      frontBody: '利用多项式特征值映射，快速求 $A^2=A$ 和 $A^2=E$ 的可能特征值。',
      backTitle: '$A^2=A$ 只能取 $0$ 或 $1$；$A^2=E$ 只能取 $1$ 或 $-1$',
      backBody: '若 $A\\xi = \\lambda\\xi$，则 $A^2\\xi = \\lambda^2\\xi$。由 $A^2=A$ 得 $\\lambda^2 = \\lambda \\implies \\lambda \\in \\{0, 1\\}$；由 $A^2=E$ 得 $\\lambda^2 = 1 \\implies \\lambda \\in \\{1, -1\\}$。且二者均必可相似对角化！',
      mnemonic: '口诀：方程代特征值，直接解出所有可能值。',
    },
    {
      id: 'la-fc-5-10',
      category: '重要性质',
      frontTitle: '若 $A$ 为正定矩阵，则 $A^{-1}$、$A^*$、$A^k$ 正定吗？',
      frontBody: '判断正定矩阵的逆、伴随与正整数次幂是否仍为正定矩阵。',
      backTitle: '全都是正定矩阵！',
      backBody: '三者均为实对称矩阵，且若 $A$ 的特征值 $\\lambda_i > 0$，则 $A^{-1}$ 特征值 $\\frac{1}{\\lambda_i} > 0$，$A^*$ 特征值 $\\frac{|A|}{\\lambda_i} > 0$，$A^k$ 特征值 $\\lambda_i^k > 0$，故全正定！',
      mnemonic: '口诀：正定矩阵的逆、伴随、高次幂，依然全正定。',
    },
  ],
  quests: [
    {
      id: 'la-q-5-1',
      levelNumber: 1,
      title: '特征值与迹快速关',
      subtitle: '特征值计算、多项式矩阵行列式与基本性质',
      difficulty: '入门',
      description: '秒算矩阵特征值及衍生矩阵行列式，打牢第五章根基。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'la-q-5-1-1',
          prompt: '设 $3$ 阶矩阵 $A$ 的特征值为 $1, -1, 2$，则行列式 $|A^{-1} + 3A - 2E|$ 的值为：',
          options: ['$-54$', '$54$', '$-27$', '$27$'],
          correctIndex: 0,
          explanation:
            '武大 21-22 期末填空原题！令 $g(\\lambda) = \\frac{1}{\\lambda} + 3\\lambda - 2$，依次代入特征值 $1, -1, 2$ 得 $g(1) = 1 + 3 - 2 = 2$，$g(-1) = -1 - 3 - 2 = -6$，$g(2) = \\frac{1}{2} + 6 - 2 = \\frac{9}{2}$，故行列式为特征值之积 $2 \\times (-6) \\times \\frac{9}{2} = -54$。',
          keyPoint: '衍生矩阵特征值与行列式',
        },
        {
          id: 'la-q-5-1-2',
          prompt: '设 $A = \\begin{pmatrix} 2 & 2 & 2 \\\\ 2 & 2 & 2 \\\\ 2 & 2 & 2 \\end{pmatrix}$，则 $A$ 的全部特征值为：',
          options: ['$6, 0, 0$', '$2, 2, 2$', '$6, 2, 0$', '$3, 0, 0$'],
          correctIndex: 0,
          explanation: '$R(A) = 1$，故 $0$ 至少是 $2$ 重特征值；再由 $\\operatorname{tr}(A) = 2+2+2 = 6$，得三个特征值为 $6, 0, 0$。',
          keyPoint: '秩 1 矩阵特征值秒杀',
        },
        {
          id: 'la-q-5-1-3',
          prompt: '已知 $3$ 阶矩阵 $A$ 满足 $|A + E| = 0$，$|A - 2E| = 0$，且 $\\operatorname{tr}(A) = 4$，则 $|A|$ 等于：',
          options: ['$-6$', '$6$', '$-4$', '$4$'],
          correctIndex: 0,
          explanation: '由已知得两个特征值为 $\\lambda_1 = -1,\\; \\lambda_2 = 2$；由 $\\lambda_1 + \\lambda_2 + \\lambda_3 = \\operatorname{tr}(A) = 4$ 得 $\\lambda_3 = 3$，故 $|A| = (-1)\\times 2 \\times 3 = -6$。',
          keyPoint: '迹与行列式的特征值恒等式',
        },
        {
          id: 'la-q-5-1-4',
          prompt: '$n$ 阶方阵 $A$ 具有 $n$ 个互不相同的特征值是 $A$ 与对角矩阵相似的：',
          options: [
            '充分必要条件',
            '充分而非必要条件',
            '必要而非充分条件',
            '既非充分也非必要条件',
          ],
          correctIndex: 1,
          explanation: '武大 21-22 期末选择原题！有 $n$ 个不同特征值必可相似对角化（充分）；但有重特征值的矩阵（如单位阵 $E$）也可对角化（非必要）。',
          keyPoint: '可对角化的充分非必要条件',
        },
      ],
    },
    {
      id: 'la-q-5-2',
      levelNumber: 2,
      title: '相似与合同辨析关',
      subtitle: '可对角化判别、实对称矩阵与合同判定',
      difficulty: '进阶',
      description: '理清相似、合同与实对称矩阵正交对角化的核心逻辑。',
      badgeColor: 'amber',
      questions: [
        {
          id: 'la-q-5-2-1',
          prompt: '设 $A = \\begin{pmatrix} 2 & 2 & 2 \\\\ 2 & 2 & 2 \\\\ 2 & 2 & 2 \\end{pmatrix}$，$B = \\begin{pmatrix} 6 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$，则 $A$ 与 $B$ 的关系是：',
          options: [
            '既相似又合同',
            '相似但不合同',
            '合同但不相似',
            '既不相似也不合同',
          ],
          correctIndex: 0,
          explanation:
            '武大 20-21 期末选择原题！$A$ 是实对称矩阵，特征值为 $6,0,0$，必存在正交阵 $Q$ 使 $Q^{-1}AQ = Q^TAQ = B$，故既相似又合同！',
          keyPoint: '实对称矩阵相似与合同的关系',
        },
        {
          id: 'la-q-5-2-2',
          prompt: '已知 $A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\end{pmatrix}$，则下列判断正确的是：',
          options: [
            '$A$ 可相似对角化',
            '$A$ 不可相似对角化',
            '$A$ 是实对称矩阵',
            '$A$ 不可逆',
          ],
          correctIndex: 1,
          explanation: '$A$ 的特征值为 $2, 2, 3$。对 $2$ 重特征值 $\\lambda=2$，算 $R(2E - A) = R\\begin{pmatrix} 0 & -1 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & -1 \\end{pmatrix} = 2$，故几何重数 $3 - 2 = 1 < 2$，不可相似对角化！',
          keyPoint: '重特征值几何重数判别对角化',
        },
        {
          id: 'la-q-5-2-3',
          prompt: '已知实对称矩阵 $A$ 的特征值 $\\lambda_1 = 1$ 对应特征向量 $\\xi_1 = (1, 1, 0)^T$，$\\lambda_2 = 3$ 对应特征向量 $\\xi_2 = (1, k, 2)^T$，则 $k =$：',
          options: ['$1$', '$-1$', '$2$', '$-2$'],
          correctIndex: 1,
          explanation: '实对称矩阵属于不同特征值的特征向量必正交：$[\\xi_1, \\xi_2] = 1 + k + 0 = 0 \\implies k = -1$。',
          keyPoint: '实对称矩阵异值特征向量正交性',
        },
        {
          id: 'la-q-5-2-4',
          prompt: '若矩阵 $A = \\begin{pmatrix} 1 & a \\\\ 0 & 1 \\end{pmatrix}$ 可相似对角化，则实数 $a$ 必须满足：',
          options: ['$a = 0$', '$a \\neq 0$', '$a = 1$', '$a$ 为任意实数'],
          correctIndex: 0,
          explanation: '特征值为 $1, 1$（$2$ 重），可对角化充要条件为 $R(E - A) = 2 - 2 = 0$，即 $E - A = O \\implies a = 0$。',
          keyPoint: '含参矩阵可对角化条件',
        },
      ],
    },
    {
      id: 'la-q-5-3',
      levelNumber: 3,
      title: '二次型与正定 Boss 关',
      subtitle: '二次型矩阵、惯性指数与正定性判别',
      difficulty: 'Boss',
      description: '彻底攻克二次型规范形、合同判定与正定矩阵压轴题。',
      badgeColor: 'rose',
      questions: [
        {
          id: 'la-q-5-3-1',
          prompt: '二次型 $f(x_1, x_2, x_3) = x_1^2 + 2x_2^2 + 3x_3^2 - 4x_1 x_2 + 2x_2 x_3$ 的矩阵是：',
          options: [
            '$\\begin{pmatrix} 1 & -2 & 0 \\\\ -2 & 2 & 1 \\\\ 0 & 1 & 3 \\end{pmatrix}$',
            '$\\begin{pmatrix} 1 & -4 & 0 \\\\ -4 & 2 & 2 \\\\ 0 & 2 & 3 \\end{pmatrix}$',
            '$\\begin{pmatrix} 1 & -2 & 1 \\\\ -2 & 2 & 0 \\\\ 1 & 0 & 3 \\end{pmatrix}$',
            '$\\begin{pmatrix} 1 & 2 & 0 \\\\ 2 & 2 & -1 \\\\ 0 & -1 & 3 \\end{pmatrix}$',
          ],
          correctIndex: 0,
          explanation: '平方项放主对角线 $(1, 2, 3)$，交叉项 $-4x_1x_2$ 砍半得 $a_{12}=a_{21}=-2$，$2x_2x_3$ 砍半得 $a_{23}=a_{32}=1$，缺 $x_1x_3$ 项故 $a_{13}=a_{31}=0$。',
          keyPoint: '二次型的实对称矩阵表示',
        },
        {
          id: 'la-q-5-3-2',
          prompt: '若对称矩阵 $A = \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & c+2 & 0 \\\\ 1 & 0 & 5-c \\end{pmatrix}$ 是正定矩阵，则实数 $c$ 的取值范围是：',
          options: ['$-2 < c < 4$', '$c > -2$', '$c < 4$', '$-2 \\le c \\le 4$'],
          correctIndex: 0,
          explanation: '武大 20-21 期末填空原题！顺序主子式 $\\Delta_1 = 1 > 0$，$\\Delta_2 = c+2 > 0 \\implies c > -2$，$\\Delta_3 = (c+2)(4-c) > 0 \\implies -2 < c < 4$。',
          keyPoint: '顺序主子式判定含参正定矩阵',
        },
        {
          id: 'la-q-5-3-3',
          prompt: '二次型 $f(x_1, x_2, x_3) = (x_1 + x_2)^2 + (x_2 - x_3)^2 - (x_1 + x_3)^2$ 的规范形是：',
          options: [
            '$z_1^2 + z_2^2 - z_3^2$',
            '$z_1^2 - z_2^2$',
            '$z_1^2 + z_2^2$',
            '$z_1^2$',
          ],
          correctIndex: 1,
          explanation:
            '千万别直接数括号！注意 $(x_1+x_2) - (x_2-x_3) = x_1 + x_3$，三个线性表达式线性相关！展开化简得 $f = (x_1+x_2)^2 + (x_2-x_3)^2 - [(x_1+x_2)-(x_2-x_3)]^2 = 2(x_1+x_2)(x_2-x_3)$，令 $u=x_1+x_2,\\; v=x_2-x_3$ 得 $2uv = \\frac{1}{2}(u+v)^2 - \\frac{1}{2}(u-v)^2$，故正负惯性指数均为 $1$，规范形为 $z_1^2 - z_2^2$！',
          keyPoint: '线性相关平方和的惯性指数陷阱',
        },
        {
          id: 'la-q-5-3-4',
          prompt: '设 $A$ 为 $n$ 阶实对称正定矩阵，则下列矩阵中**不一定**正定的是：',
          options: ['$A^{-1}$', '$A^*$', '$A^2 + E$', '$A - E$'],
          correctIndex: 3,
          explanation: '$A$ 特征值全大于 $0$，故 $A^{-1}, A^*, A^2+E$ 特征值均全大于 $0$ 必正定；而 $A - E$ 的特征值为 $\\lambda_i - 1$，当存在 $0 < \\lambda_i \\le 1$ 时非正定！',
          keyPoint: '正定矩阵的封闭运算判定',
        },
      ],
    },
  ],
}
