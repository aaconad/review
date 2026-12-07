import type {
  MathKnowledgeItem,
  MathTechniqueItem,
  MathFlashcardItem,
  MathQuestLevel,
} from '../../types/learning'

export interface LinalgChapterContent {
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

// ============================================================================
// 第 1 章：行列式
// ============================================================================
export const LINALG_CH1_CONTENT: LinalgChapterContent = {
  id: 1,
  code: '第 1 章',
  title: '行列式',
  subtitle: '排列逆序、行列式性质、展开降阶、特殊行列式与克拉默法则',
  keyFormula:
    '\\det(A) = \\sum_{(j_1 j_2 \\cdots j_n)} (-1)^{\\tau(j_1 j_2 \\cdots j_n)} a_{1 j_1} a_{2 j_2} \\cdots a_{n j_n}',
  sections: [
    { code: '全部', title: '全部 6 节' },
    { code: '1.1', title: '二阶与三阶行列式' },
    { code: '1.2', title: '全排列与逆序数' },
    { code: '1.3', title: 'n阶行列式的定义' },
    { code: '1.4', title: '行列式的性质' },
    { code: '1.5', title: '行列式按行(列)展开' },
    { code: '1.6', title: '克拉默法则与特殊行列式' },
  ],
  knowledge: [
    {
      id: 'la-k-1-1',
      section: '1.2',
      sectionTitle: '全排列与逆序数',
      title: '排列的逆序数与对换定理',
      tag: '核心定义',
      summary:
        '在 $1,2,\\dots,n$ 的一个排列 $i_1 i_2 \\cdots i_n$ 中，若排在前面的数大于排在后面的数（即 $i_s > i_t$ 且 $s < t$），则构成一个逆序；所有逆序的总数称为该排列的逆序数，记为 $\\tau(i_1 i_2 \\cdots i_n)$。逆序数为偶数称为偶排列，为奇数称为奇排列。',
      formula:
        '\\tau(n, n-1, \\dots, 2, 1) = \\frac{n(n-1)}{2}, \\qquad \\text{任意一次对换必改变排列的奇偶性}',
      intuition:
        '把排列想象成冒泡排序：逆序数恰好等于把该排列排回自然顺序 $1,2,\\dots,n$ 所需的最少相邻交换次数。',
      pitfall:
        '计算多项式项 $(-1)^{\\tau(i_1\\cdots i_n)+\\tau(j_1\\cdots j_n)} a_{i_1 j_1}\\cdots a_{i_n j_n}$ 的符号时，若行标未按自然序排列，必须同时加上行标排列的逆序数！',
    },
    {
      id: 'la-k-1-2',
      section: '1.3',
      sectionTitle: 'n阶行列式的定义',
      title: '$n$ 阶行列式的完全展开与三角行列式',
      tag: '核心定义',
      summary:
        '$n$ 阶行列式是所有取自不同行、不同列的 $n$ 个元素乘积的代数和，共有 $n!$ 项；上三角、下三角及对角行列式的值等于主对角线元素之积，副对角线三角行列式需乘符号因子 $(-1)^{\\frac{n(n-1)}{2}}$。',
      formula:
        '\\begin{vmatrix} a_{11} & \\cdots & a_{1n} \\\\ \\vdots & \\ddots & \\vdots \\\\ a_{n1} & \\cdots & a_{nn} \\end{vmatrix} = \\sum_{(j_1\\cdots j_n)} (-1)^{\\tau(j_1\\cdots j_n)} a_{1 j_1}\\cdots a_{n j_n}, \\quad \\begin{vmatrix} & & a_1 \\\\ & \\reflectbox{$\\ddots$} & \\\\ a_n & & \\end{vmatrix} = (-1)^{\\frac{n(n-1)}{2}} a_1 a_2 \\cdots a_n',
      intuition:
        '在几何上，$2$ 阶行列式是平面平行四边形的有向面积，$3$ 阶行列式是空间平行六面体的有向体积；行列式为 $0$ 意味着图形被压扁降维。',
      pitfall:
        '副对角线行列式的符号是 $(-1)^{\\frac{n(n-1)}{2}}$，不是 $(-1)^n$！当 $n=2,3$ 时为负，当 $n=4,5$ 时为正，周期为 $4$。',
    },
    {
      id: 'la-k-1-3',
      section: '1.4',
      sectionTitle: '行列式的性质',
      title: '行列式的六大基本性质与倍加不变性',
      tag: '核心定理',
      summary:
        '转置不改值（$|A^T|=|A|$）；互换两行（列）变号；某行（列）公因子 $k$ 可提到行列式外；两行（列）相同或成比例则行列式为 $0$；某行（列）为两数之和可拆成两个行列式之和；把某行（列）的 $k$ 倍加到另一行（列），行列式的值不变。',
      formula:
        '|A^T| = |A|, \\qquad |kA| = k^n |A| \\;(A \\text{ 为 } n \\text{ 阶方阵}), \\qquad D(r_i + k r_j) = D',
      intuition:
        '倍加变换对应几何上的“剪切变形”（如把矩形推成同底等高的平行四边形），所以有向体积绝对不变；数乘某一行相当于沿该轴拉伸 $k$ 倍，数乘整个 $n$ 阶矩阵则沿 $n$ 个轴同时拉伸，体积放大 $k^n$ 倍。',
      pitfall:
        '切忌混淆矩阵数乘与行列式数乘：$|kA| = k^n |A|$ 而非 $k|A|$；另外 $|A+B| \\neq |A| + |B|$，拆分只能在**单行或单列**进行！',
    },
    {
      id: 'la-k-1-4',
      section: '1.5',
      sectionTitle: '行列式按行(列)展开',
      title: '余子式、代数余子式与异乘变零定理',
      tag: '高频考点',
      summary:
        '划去 $a_{ij}$ 所在的第 $i$ 行和第 $j$ 列余下的 $n-1$ 阶行列式称为余子式 $M_{ij}$，代数余子式 $A_{ij} = (-1)^{i+j} M_{ij}$。行列式等于任一行（列）元素与其对应代数余子式乘积之和；若与另一行（列）的代数余子式相乘再求和，则恒等于 $0$。',
      formula:
        '\\sum_{k=1}^{n} a_{ik} A_{jk} = D \\cdot \\delta_{ij} = \\begin{cases} D, & i = j \\\\ 0, & i \\neq j \\end{cases}, \\qquad A_{ij} = (-1)^{i+j} M_{ij}',
      intuition:
        '异乘变零的本质是把第 $j$ 行元素替换成第 $i$ 行元素，造出一个有两行完全相同的行列式，其值必为 $0$。求 $\\sum c_k A_{jk}$ 时只需把第 $j$ 行换成 $(c_1,\\dots,c_n)$ 再算新行列式！',
      pitfall:
        '武大高频考法常同时给出余子式 $M_{ij}$ 和代数余子式 $A_{ij}$，务必先按 $M_{ij} = (-1)^{i+j} A_{ij}$ 统一符号，切勿漏掉 $(-1)^{i+j}$！',
    },
    {
      id: 'la-k-1-5',
      section: '1.6',
      sectionTitle: '克拉默法则与特殊行列式',
      title: '范德蒙德（Vandermonde）行列式',
      tag: '重要公式',
      summary:
        '以首行全为 $1$、第 $i$ 行为 $x_1^{i-1}, \\dots, x_n^{i-1}$ 构成的行列式称为范德蒙德行列式，其值等于所有“大下标减下标”差值之积。',
      formula:
        'V_n(x_1, \\dots, x_n) = \\begin{vmatrix} 1 & 1 & \\cdots & 1 \\\\ x_1 & x_2 & \\cdots & x_n \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ x_1^{n-1} & x_2^{n-1} & \\cdots & x_n^{n-1} \\end{vmatrix} = \\prod_{1 \\le j < i \\le n} (x_i - x_j)',
      intuition:
        '若任意两个 $x_i = x_j$，两列相同行列式为 $0$，说明 $(x_i - x_j)$ 必是因式；比对次数和首项系数即得全部乘积公式。',
      pitfall:
        '注意连乘方向是“右减左” $x_i - x_j\\;(i>j)$（或转置后的“下减上”）；若题目缺少某一行（如缺 $x^{n-1}$ 行），可通过加边成 $n+1$ 阶范德蒙德行列式并比对 $x^{n-1}$ 的系数求解。',
    },
    {
      id: 'la-k-1-6',
      section: '1.6',
      sectionTitle: '克拉默法则与特殊行列式',
      title: '拉普拉斯（分块三角）展开定理',
      tag: '重要公式',
      summary:
        '若 $A$ 为 $m$ 阶方阵、$B$ 为 $n$ 阶方阵，则分块上/下三角行列式等于主对角块行列式之积；分块副对角三角行列式等于 $(-1)^{mn}|A||B|$。',
      formula:
        '\\begin{vmatrix} A & C \\\\ O & B \\end{vmatrix} = \\begin{vmatrix} A & O \\\\ C & B \\end{vmatrix} = |A||B|, \\qquad \\begin{vmatrix} O & A \\\\ B & C \\end{vmatrix} = \\begin{vmatrix} C & A \\\\ B & O \\end{vmatrix} = (-1)^{mn}|A||B|',
      intuition:
        '将分块副对角行列式还原为主对角形式，需要把底部的 $n$ 行逐一跨越顶部的 $m$ 行，共发生 $m \\times n$ 次相邻行互换，因此产生符号 $(-1)^{mn}$。',
      pitfall:
        '只有当 $A, B$ 均为**方阵**且存在整块零矩阵 $O$ 时才能用此公式；当 $A,B$ 均非零块且位置为 $\\begin{vmatrix} A & B \\\\ C & D \\end{vmatrix}$ 时，一般不等于 $|A||D|-|B||C|$！',
    },
    {
      id: 'la-k-1-7',
      section: '1.6',
      sectionTitle: '克拉默法则与特殊行列式',
      title: '克拉默（Cramer）法则与齐次方程非零解判据',
      tag: '核心定理',
      summary:
        '对于 $n$ 个方程 $n$ 个未知量的线性方程组 $Ax = b$，若系数行列式 $D = |A| \\neq 0$，则方程组有唯一解 $x_j = \\frac{D_j}{D}$；特别地，齐次方程组 $Ax = 0$ 有非零解的充要条件是系数行列式 $|A| = 0$。',
      formula:
        'x_j = \\frac{D_j}{D} \\;(j=1,2,\\dots,n), \\qquad Ax = 0 \\text{ 有非零解} \\iff |A| = 0',
      intuition:
        '当 $|A| \\neq 0$ 时，线性变换保持空间不坍缩，每个目标 $b$ 都有唯一原像；一旦 $|A|=0$，空间被压扁，就有非零方向被压到原点 $0$。',
      pitfall:
        '克拉默法则仅适用于**方程个数等于未知量个数**的方阵方程组；当 $D=0$ 时，非齐次方程组可能无解也可能有无穷多解，不能直接断定无解！',
    },
  ],
  techniques: [
    {
      id: 'la-tech-1-1',
      badge: '必杀技 01',
      title: '行和/列和相等型“全加提公因子法”',
      scenario: '行列式每一行（或每一列）的元素之和完全相同（武大 23-24 期末第一题原题模型）。',
      steps: [
        '将第 $2,3,\\dots,n$ 列全部加到第 $1$ 列，使第 $1$ 列每个元素都等于相同的行和 $S$。',
        '把公因子 $S$ 提到行列式外，此时第 $1$ 列全为 $1$。',
        '用第 $1$ 行的 $(-1)$ 倍（或适当倍数）加到其余各行，化为上三角或对角行列式直接写出答案。',
      ],
      keyFormula:
        '\\begin{vmatrix} a & b & \\cdots & b \\\\ b & a & \\cdots & b \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ b & b & \\cdots & a \\end{vmatrix}_n = [a + (n-1)b](a - b)^{n-1}',
      exampleTitle: '【武大 2023-2024 期末真题】计算主对角线为 $0$、其余全为 $x$ 的 $n$ 阶行列式 $D_n$',
      exampleSteps: [
        '观察各行元素之和均为 $(n-1)x$，将第 $2,3,\\dots,n$ 列加到第 $1$ 列，提出 $(n-1)x$ 得第 $1$ 列全为 $1$。',
        '将第 $1$ 列乘以 $(-x)$ 加到第 $2,3,\\dots,n$ 列，化为下三角矩阵：主对角线首元素为 $1$，其余 $n-1$ 个主对角元均为 $-x$。',
        '乘积得 $D_n = (n-1)x \\cdot (-x)^{n-1} = (-1)^{n-1}(n-1)x^n$。',
      ],
      warning: '提取公因子后务必检查剩余主对角元是 $a-b$ 还是 $-x$，注意 $(-1)^{n-1}$ 的幂次！',
    },
    {
      id: 'la-tech-1-2',
      badge: '必杀技 02',
      title: '爪形（箭形）行列式“消边化三角法”',
      scenario: '除第 $1$ 行、第 $1$ 列和主对角线外其余元素全为 $0$ 的行列式。',
      steps: [
        '确认主对角元 $a_2, a_3, \\dots, a_n$ 非零（若含参数则先讨论非零情形，再由连续性推广）。',
        '将第 $i$ 列乘以 $-\\frac{b_i}{a_i}$ 加到第 $1$ 列（$i=2,\\dots,n$），消去第 $1$ 列下方所有非零元 $b_2,\\dots,b_n$。',
        '此时行列式化为上三角形式，直接将主对角线元素相乘得结论。',
      ],
      keyFormula:
        '\\begin{vmatrix} a_1 & c_2 & \\cdots & c_n \\\\ b_2 & a_2 & & \\\\ \\vdots & & \\ddots & \\\\ b_n & & & a_n \\end{vmatrix} = a_2 a_3 \\cdots a_n \\left(a_1 - \\sum_{i=2}^{n} \\frac{b_i c_i}{a_i}\\right)',
      exampleTitle: '【经典模型】计算主对角线为 $1, 1, 2, \\dots, n-1$、首行首列全为 $1$ 的爪形行列式',
      exampleSteps: [
        '记 $a_1=1$，其余主对角元 $a_k = k-1\\;(k=2,\\dots,n)$，边元素 $b_k=c_k=1$。',
        '将第 $k$ 列的 $-\\frac{1}{k-1}$ 倍加到第 $1$ 列（$k=2,\\dots,n$），首行首列位置变为 $1 - \\sum_{k=2}^{n} \\frac{1}{k-1}$。',
        '化为上三角后得 $D_n = (n-1)!\\left(1 - \\sum_{m=1}^{n-1} \\frac{1}{m}\\right)$。',
      ],
      warning: '绝对不要直接按第一行展开把爪形破坏成多个难以处理的低阶行列式；用对角元消边一步就能化上三角！',
    },
    {
      id: 'la-tech-1-3',
      badge: '必杀技 03',
      title: '加边法与降阶递推法',
      scenario: '矩阵各行（列）有大量相同或成等差规律的元素（如 $a_i + b_j$ 型、三对角型 $D_n = a D_{n-1} - b D_{n-2}$）。',
      steps: [
        '加边法：在原行列式左上方补 $1$ 行 $1$ 列，首元为 $1$，补行（列）全为 $0$，另一边填特征值，通过消元转化为爪形行列式。',
        '递推法：对三对角行列式直接按第 $1$ 行展开，建立二阶线性递推式 $D_n = p D_{n-1} + q D_{n-2}$。',
        '解特征方程 $r^2 - pr - q = 0$，分 $r_1 \\neq r_2$ 与重根 $r_1 = r_2$ 代入初值 $D_1, D_2$ 求出通项。',
      ],
      keyFormula:
        'D_n = (\\alpha + \\beta) D_{n-1} - \\alpha\\beta D_{n-2} \\implies D_n - \\alpha D_{n-1} = \\beta(D_{n-1} - \\alpha D_{n-2})',
      exampleTitle: '【武大 2021-2022 / 2023-2024 期末真题】计算 $a_{ij} = j + a_i\\delta_{ij}$ 型行列式',
      exampleSteps: [
        '如首行为 $1+a_1, 2, 3, \\dots, n$，第 $i$ 行为 $1, 2, \\dots, i+a_i, \\dots, n$。',
        '加边为 $n+1$ 阶：第 $1$ 行为 $(1, 1, 2, \\dots, n)$，第 $1$ 列其余为 $0$。',
        '用第 $1$ 行 $(-1)$ 倍加到第 $2,\\dots,n+1$ 行，立刻化为标准爪形行列式，一步出结果 $a_1 a_2 \\cdots a_n\\left(1 + \\sum_{i=1}^n \\frac{i}{a_i}\\right)$。',
      ],
      warning: '加边时必须确保新加的那一行或那一列除首元 $1$ 外全为 $0$，这样按该行/列展开才与原行列式严格相等！',
    },
    {
      id: 'la-tech-1-4',
      badge: '必杀技 04',
      title: '代数余子式线性组合“替换行法”',
      scenario: '已知行列式 $D$ 的全部元素，要求计算 $c_1 A_{k1} + c_2 A_{k2} + \\dots + c_n A_{kn}$ 或含 $M_{kj}$ 的线性组合。',
      steps: [
        '若题干出现余子式 $M_{kj}$，先全部转化为 $M_{kj} = (-1)^{k+j} A_{kj}$，得到关于 $A_{kj}$ 的系数 $c_1, \\dots, c_n$。',
        '意识到 $A_{k1}, \\dots, A_{kn}$ 的值完全与原行列式第 $k$ 行元素无关！',
        '将原行列式的第 $k$ 行直接替换为 $(c_1, c_2, \\dots, c_n)$，计算新行列式的值即为所求。',
      ],
      keyFormula:
        '\\sum_{j=1}^{n} c_j A_{kj} = \\begin{vmatrix} a_{11} & \\cdots & a_{1n} \\\\ \\vdots & & \\vdots \\\\ c_1 & \\cdots & c_n \\\\ \\vdots & & \\vdots \\\\ a_{n1} & \\cdots & a_{nn} \\end{vmatrix} \\;(\\text{替换第 } k \\text{ 行})',
      exampleTitle: '【武大 2020-2021 期末真题】已知 $D = \\begin{vmatrix} 3 & -1 & 2 \\\\ -2 & 3 & 1 \\\\ 0 & -1 & 4 \\end{vmatrix}$，求 $2A_{12} + A_{22} - 4A_{32}$',
      exampleSteps: [
        '所求是第 $2$ 列代数余子式的线性组合，系数列为 $(2, 1, -4)^T$。',
        '将原行列式第 $2$ 列替换为 $(2, 1, -4)^T$，构造新行列式 $D\' = \\begin{vmatrix} 3 & 2 & 2 \\\\ -2 & 1 & 1 \\\\ 0 & -4 & 4 \\end{vmatrix}$。',
        '将第 $3$ 列减第 $2$ 列得 $\\begin{vmatrix} 3 & 2 & 0 \\\\ -2 & 1 & 0 \\\\ 0 & -4 & 8 \\end{vmatrix} = 8(3+4) = 56$（若系数恰与第 $3$ 列成比例则直接为 $0$！）。',
      ],
      warning: '先看清下标是同一行（第一下标相同）还是同一列（第二下标相同），切勿行、列替换搞反！',
    },
  ],
  flashcards: [
    {
      id: 'la-fc-1-1',
      category: '基础概念',
      frontTitle: '逆序数与对换的核心结论？',
      frontBody: '对换排列中任意两个元素（不必相邻），排列的奇偶性如何变化？$n, n-1, \\dots, 1$ 的逆序数是多少？',
      backTitle: '必变奇偶，逆序数为 $\\frac{n(n-1)}{2}$',
      backBody: '任意一次对换都改变排列的奇偶性。完全倒序排列 $n, n-1, \\dots, 1$ 的逆序数为 $(n-1)+(n-2)+\\dots+1 = \\frac{n(n-1)}{2}$。',
      mnemonic: '口诀：一对换一变号，倒序数对 $\\binom{n}{2}$。',
    },
    {
      id: 'la-fc-1-2',
      category: '重要公式',
      frontTitle: '副对角线行列式的符号因子？',
      frontBody: '设 $n$ 阶矩阵仅副对角线有元素 $a_1, a_2, \\dots, a_n$（其余为 $0$），其行列式的值是多少？',
      backTitle: '$(-1)^{\\frac{n(n-1)}{2}} a_1 a_2 \\cdots a_n$',
      backBody: '列标排列为 $n, n-1, \\dots, 1$，逆序数为 $\\frac{n(n-1)}{2}$。记住前几阶符号：$n=2$ 负，$n=3$ 负，$n=4$ 正，$n=5$ 正。',
      mnemonic: '口诀：二三负、四五正，每四阶一轮回。',
    },
    {
      id: 'la-fc-1-3',
      category: '易错辨析',
      frontTitle: '$|kA|$ 与 $k|A|$ 的区别？',
      frontBody: '设 $A$ 为 $n$ 阶方阵，$k$ 为常数，$|kA|$ 等于什么？$|-A|$ 何时等于 $|A|$？',
      backTitle: '$|kA| = k^n |A|$',
      backBody: '数乘矩阵是给**每一行**都乘以 $k$，提取公因子 $n$ 次得 $k^n |A|$。特别地 $|-A| = (-1)^n |A|$，当且仅当 $n$ 为偶数（或 $|A|=0$）时 $|-A|=|A|$。',
      mnemonic: '口诀：行列式提公因一行一次，矩阵数乘提 $n$ 次。',
    },
    {
      id: 'la-fc-1-4',
      category: '核心定理',
      frontTitle: '奇数阶反对称矩阵的行列式？',
      frontBody: '若 $n$ 阶方阵 $A$ 满足 $A^T = -A$ 且 $n$ 为奇数，$|A|$ 必等于多少？',
      backTitle: '恒等于 $0$',
      backBody: '由 $|A| = |A^T| = |-A| = (-1)^n |A|$，当 $n$ 为奇数时 $|A| = -|A|$，故 $2|A| = 0 \\implies |A| = 0$。',
      mnemonic: '口诀：奇反对称行列式必为零！',
    },
    {
      id: 'la-fc-1-5',
      category: '高频考点',
      frontTitle: '余子式 $M_{ij}$ 与代数余子式 $A_{ij}$ 的换算？',
      frontBody: '两者差什么因子？计算 $\\sum_{j=1}^n a_{ij} A_{kj}\\;(i\\neq k)$ 等于什么？',
      backTitle: '$A_{ij} = (-1)^{i+j} M_{ij}$，异乘变零',
      backBody: '代数余子式自带棋盘符号 $(-1)^{i+j}$。某行元素乘**另一行**代数余子式求和恒为 $0$，因为等价于两行相同的行列式。',
      mnemonic: '口诀：同乘得 $D$，异乘归零，见到 $M$ 先补 $(-1)^{i+j}$。',
    },
    {
      id: 'la-fc-1-6',
      category: '重要公式',
      frontTitle: '范德蒙德行列式 $V_n(x_1,\\dots,x_n)$ 的结果？',
      frontBody: '如何快速判断 $V_n(x_1,\\dots,x_n) = 0$？',
      backTitle: '$\\prod_{1\\le j < i \\le n}(x_i - x_j)$',
      backBody: '范德蒙德行列式为 $0$ 当且仅当 $x_1,\\dots,x_n$ 中至少有两个相等。所有因子都是“大指标减去小指标”。',
      mnemonic: '口诀：大下标减下标，全部差值连乘起。',
    },
    {
      id: 'la-fc-1-7',
      category: '重要公式',
      frontTitle: '分块副对角行列式 $\\begin{vmatrix} O & A \\\\ B & O \\end{vmatrix}$ 的值？',
      frontBody: '设 $A$ 为 $m$ 阶方阵，$B$ 为 $n$ 阶方阵，写出该分块行列式的值。',
      backTitle: '$(-1)^{mn}|A||B|$',
      backBody: '将下方 $n$ 行逐行上移越过上方 $m$ 行，共做 $mn$ 次行对换，因此出现 $(-1)^{mn}$。注意必须是 $A,B$ 均为方阵。',
      mnemonic: '口诀：分块副对角，符号 $(-1)^{mn}$。',
    },
    {
      id: 'la-fc-1-8',
      category: '解题套路',
      frontTitle: '行和相等行列式公式？',
      frontBody: '主对角线全为 $a$、其余全为 $b$ 的 $n$ 阶行列式等于什么？',
      backTitle: '$[a + (n-1)b](a-b)^{n-1}$',
      backBody: '把后 $n-1$ 列全加到第 $1$ 列，提出行和 $a+(n-1)b$，再用第 $1$ 列 $(-b)$ 倍消去其余各列即化为下三角。',
      mnemonic: '口诀：行和乘以 $(a-b)^{n-1}$。',
    },
    {
      id: 'la-fc-1-9',
      category: '核心定理',
      frontTitle: '克拉默法则判定齐次方程组非零解？',
      frontBody: '$n$ 个方程 $n$ 个未知数的齐次线性方程组 $Ax=0$ 有非零解的充要条件是什么？',
      backTitle: '$|A| = 0$',
      backBody: '当 $|A|\\neq 0$ 时由克拉默法则有唯一解（必为零解）；因此有非零解的充要条件是系数行列式 $|A|=0$。',
      mnemonic: '口诀：方阵齐次非零解，等价于 $|A|=0$。',
    },
    {
      id: 'la-fc-1-10',
      category: '易错辨析',
      frontTitle: '$|A+B| = |A| + |B|$ 成立吗？$|AB|$ 呢？',
      frontBody: '判断行列式对矩阵加法和矩阵乘法的运算性质。',
      backTitle: '乘法可拆 $|AB|=|A||B|$，加法不可拆！',
      backBody: '行列式满足乘积公式 $|AB|=|A||B|$（同阶方阵），但 $|A+B|$ 一般不等于 $|A|+|B|$（例如 $|E+E|=2^n \\neq 1+1$）。',
      mnemonic: '口诀：乘法随便拆，加法千万别拆。',
    },
  ],
  quests: [
    {
      id: 'la-q-1-1',
      levelNumber: 1,
      title: '逆序与性质关',
      subtitle: '排列逆序数、行列式定义与基本性质',
      difficulty: '入门',
      description: '掌握行列式项的符号判定与数乘、转置、互换等基础性质。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'la-q-1-1-1',
          prompt: '在 $5$ 阶行列式中，项 $a_{13}a_{25}a_{31}a_{44}a_{52}$ 前面所带的符号是：',
          options: ['正号 $+$', '负号 $-$', '与元素取值有关', '该项不出现在行列式展开中'],
          correctIndex: 0,
          explanation:
            '行标已是自然序 $12345$，列标排列为 $35142$。逆序对有 $(3,1),(3,2),(5,1),(5,4),(5,2),(4,2)$，共 $6$ 个逆序，为偶排列，故 $(-1)^6 = +1$。',
          keyPoint: '行列式展开项符号与逆序数',
        },
        {
          id: 'la-q-1-1-2',
          prompt: '设 $A$ 为 $3$ 阶方阵且 $|A| = 2$，则 $|-2A^T|$ 的值为：',
          options: ['$-4$', '$-16$', '$16$', '$-12$'],
          correctIndex: 1,
          explanation:
            '利用 $|kA| = k^n |A|$ 与 $|A^T| = |A|$，得 $|-2A^T| = (-2)^3 |A^T| = -8 \\times 2 = -16$。',
          keyPoint: '数乘矩阵与转置的行列式性质',
        },
        {
          id: 'la-q-1-1-3',
          prompt: '将 $n$ 阶行列式 $D$ 的第 $1$ 行与第 $2$ 行互换，再将第 $1$ 列乘以 $3$ 加到第 $3$ 列，所得新行列式的值为：',
          options: ['$-3D$', '$3D$', '$-D$', '$D$'],
          correctIndex: 2,
          explanation: '互换两行行列式变号得 $-D$；将某列的倍数加到另一列行列式值不变，故最终为 $-D$。',
          keyPoint: '初等行/列变换对行列式的影响',
        },
        {
          id: 'la-q-1-1-4',
          prompt: '设 $A$ 为 $5$ 阶实矩阵且满足 $A^T = -A$，则 $|A|$ 必等于：',
          options: ['$-1$', '$1$', '$0$', '无法确定'],
          correctIndex: 2,
          explanation: '由 $|A| = |A^T| = |-A| = (-1)^5 |A| = -|A|$，得 $2|A| = 0$，故 $|A| = 0$。',
          keyPoint: '奇数阶反对称矩阵的行列式',
        },
      ],
    },
    {
      id: 'la-q-1-2',
      levelNumber: 2,
      title: '展开与余子式关',
      subtitle: '按行展开、异乘变零与分块行列式',
      difficulty: '进阶',
      description: '熟练运用代数余子式替换行法与拉普拉斯分块公式快速降阶。',
      badgeColor: 'amber',
      questions: [
        {
          id: 'la-q-1-2-1',
          prompt: '已知 $D = \\begin{vmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 10 \\end{vmatrix}$，设 $A_{ij}$ 为 $a_{ij}$ 的代数余子式，则 $A_{11} + 2A_{12} + 3A_{13}$ 等于：',
          options: ['$0$', '$-3$', '$3$', '$6$'],
          correctIndex: 1,
          explanation:
            '所求恰为按第 $1$ 行展开的 $D$ 本身。计算 $D$：将第 $1$ 行 $(-4)$ 倍加到第 $2$ 行、$(-7)$ 倍加到第 $3$ 行得 $\\begin{vmatrix} 1 & 2 & 3 \\\\ 0 & -3 & -6 \\\\ 0 & -6 & -11 \\end{vmatrix} = 33 - 36 = -3$。',
          keyPoint: '按行展开公式',
        },
        {
          id: 'la-q-1-2-2',
          prompt: '已知 $D = \\begin{vmatrix} 2 & -1 & 3 & 0 \\\\ 1 & 0 & 4 & -2 \\\\ 5 & 2 & -1 & 3 \\\\ 1 & 1 & 1 & 1 \\end{vmatrix}$，则 $2A_{41} - A_{42} + 3A_{43} + 0\\cdot A_{44}$ 的值为：',
          options: ['$0$', '$1$', '$-1$', '$D$'],
          correctIndex: 0,
          explanation: '系数 $(2,-1,3,0)$ 恰好是第 $1$ 行的元素，乘以第 $4$ 行的代数余子式求和，由异乘变零定理恒等于 $0$。',
          keyPoint: '异乘变零定理',
        },
        {
          id: 'la-q-1-2-3',
          prompt: '设 $A$ 为 $2$ 阶矩阵且 $|A|=3$，$B$ 为 $3$ 阶矩阵且 $|B|=-2$，则分块行列式 $\\begin{vmatrix} O & A \\\\ B & O \\end{vmatrix}$ 等于：',
          options: ['$-6$', '$6$', '$-12$', '$12$'],
          correctIndex: 0,
          explanation: '由分块副对角行列式公式，原式 $= (-1)^{2\\times 3}|A||B| = (-1)^6 \\cdot 3 \\cdot (-2) = -6$。',
          keyPoint: '拉普拉斯分块行列式',
        },
        {
          id: 'la-q-1-2-4',
          prompt: '行列式 $D = \\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{vmatrix}$ 的值为：',
          options: ['$1$', '$2$', '$-2$', '$6$'],
          correctIndex: 1,
          explanation: '此为 $3$ 阶范德蒙德行列式 $V_3(1,2,3) = (2-1)(3-1)(3-2) = 1 \\times 2 \\times 1 = 2$。',
          keyPoint: '范德蒙德行列式',
        },
      ],
    },
    {
      id: 'la-q-1-3',
      levelNumber: 3,
      title: '特殊高阶 Boss 关',
      subtitle: '行和相等、爪形、克拉默法则综合应用',
      difficulty: 'Boss',
      description: '攻克武大线代 A 期末压轴计算与含参非零解判定题。',
      badgeColor: 'rose',
      questions: [
        {
          id: 'la-q-1-3-1',
          prompt: '设 $n$ 阶行列式 $D_n$ 主对角线上元素全为 $3$，其余位置全为 $1$，则 $D_n$ 等于：',
          options: ['$(n+2)\\cdot 2^{n-1}$', '$(n+3)\\cdot 2^{n-1}$', '$(n+2)\\cdot 3^{n-1}$', '$n \\cdot 2^{n-1}$'],
          correctIndex: 0,
          explanation: '套用行和相等公式 $[a+(n-1)b](a-b)^{n-1}$，代入 $a=3, b=1$ 得 $[3+(n-1)](3-1)^{n-1} = (n+2)\\cdot 2^{n-1}$。',
          keyPoint: '行和相等型 $n$ 阶行列式',
        },
        {
          id: 'la-q-1-3-2',
          prompt: '若齐次线性方程组 $\\begin{cases} \\lambda x_1 + x_2 + x_3 = 0 \\\\ x_1 + \\lambda x_2 + x_3 = 0 \\\\ x_1 + x_2 + \\lambda x_3 = 0 \\end{cases}$ 有非零解，则 $\\lambda$ 的所有可能取值是：',
          options: ['$\\lambda = 1$ 或 $\\lambda = -2$', '$\\lambda = 1$ 或 $\\lambda = 2$', '仅 $\\lambda = 1$', '$\\lambda = -1$ 或 $\\lambda = 2$'],
          correctIndex: 0,
          explanation: '系数行列式为行和相等型：$(\\lambda + 2)(\\lambda - 1)^2 = 0$，解得 $\\lambda = 1$ 或 $\\lambda = -2$。',
          keyPoint: '克拉默法则与齐次方程非零解',
        },
        {
          id: 'la-q-1-3-3',
          prompt: '计算 $4$ 阶爪形行列式 $\\begin{vmatrix} 1 & 1 & 1 & 1 \\\\ 1 & 1 & 0 & 0 \\\\ 1 & 0 & 2 & 0 \\\\ 1 & 0 & 0 & 3 \\end{vmatrix}$ 的值：',
          options: ['$-5$', '$5$', '$-11$', '$11$'],
          correctIndex: 0,
          explanation: '由爪形公式得 $1\\cdot 2\\cdot 3\\left(1 - \\frac{1}{1} - \\frac{1}{2} - \\frac{1}{3}\\right) = 6 \\cdot \\left(-\\frac{5}{6}\\right) = -5$。',
          keyPoint: '爪形行列式求值',
        },
        {
          id: 'la-q-1-3-4',
          prompt: '多项式 $f(x) = \\begin{vmatrix} x & 1 & 1 & 1 \\\\ 1 & x & 1 & 1 \\\\ 1 & 1 & x & 1 \\\\ 1 & 1 & 1 & x \\end{vmatrix}$ 中 $x^3$ 项的系数为：',
          options: ['$0$', '$-4$', '$4$', '$-3$'],
          correctIndex: 0,
          explanation: '由公式 $f(x) = (x+3)(x-1)^3 = (x+3)(x^3 - 3x^2 + 3x - 1)$，$x^3$ 的系数为 $1\\cdot(-3) + 3\\cdot 1 = 0$（也可直接观察展开式：含三个 $x$ 则第四个因子必选第四个主对角元 $x$，故无单独 $x^3$ 项）。',
          keyPoint: '行列式多项式展开系数判定',
        },
      ],
    },
  ],
}

// ============================================================================
// 第 2 章：矩阵
// ============================================================================
export const LINALG_CH2_CONTENT: LinalgChapterContent = {
  id: 2,
  code: '第 2 章',
  title: '矩阵',
  subtitle: '矩阵运算、逆矩阵与伴随矩阵、初等变换、分块矩阵与矩阵的秩',
  keyFormula:
    'A A^* = A^* A = |A| E, \\qquad A^{-1} = \\frac{1}{|A|} A^* \\;(|A| \\neq 0)',
  sections: [
    { code: '全部', title: '全部 6 节' },
    { code: '2.1', title: '矩阵的概念与运算' },
    { code: '2.2', title: '逆矩阵与伴随矩阵' },
    { code: '2.3', title: '初等变换与初等矩阵' },
    { code: '2.4', title: '分块矩阵及其运算' },
    { code: '2.5', title: '矩阵的秩' },
    { code: '2.6', title: '矩阵方程与高次幂' },
  ],
  knowledge: [
    {
      id: 'la-k-2-1',
      section: '2.1',
      sectionTitle: '矩阵的概念与运算',
      title: '矩阵乘法三大“反直觉”雷区',
      tag: '核心定义',
      summary:
        '矩阵乘法满足结合律与分配律，但一般**不满足交换律**（$AB \\neq BA$）、**不满足消去律**（$AB = AC$ 且 $A \\neq O$ 不能推出 $B=C$）、且**存在非零零因子**（$AB = O$ 不能推出 $A=O$ 或 $B=O$）。',
      formula:
        '(AB)^T = B^T A^T, \\qquad (A+B)^2 = A^2 + AB + BA + B^2 \\neq A^2 + 2AB + B^2',
      intuition:
        '矩阵乘法本质是线性变换的复合：先旋转再投影，与先投影再旋转，结果完全不同，所以不满足交换律。',
      pitfall:
        '展开 $(A+B)(A-B)$ 时切勿写成 $A^2 - B^2$，必须写成 $A^2 - AB + BA - B^2$；仅当 $AB=BA$（特别是其中一个是 $E$ 或多项式 $f(A)$）时才可用二项式定理！',
    },
    {
      id: 'la-k-2-2',
      section: '2.2',
      sectionTitle: '逆矩阵与伴随矩阵',
      title: '逆矩阵的定义、判定与运算性质',
      tag: '核心定理',
      summary:
        '方阵 $A$ 可逆当且仅当 $|A| \\neq 0$（等价于 $R(A)=n$），且只要存在同阶方阵 $B$ 满足 $AB=E$（或 $BA=E$），即可直接断定 $A,B$ 互为逆矩阵。',
      formula:
        '(AB)^{-1} = B^{-1} A^{-1}, \\qquad (A^T)^{-1} = (A^{-1})^T, \\qquad (kA)^{-1} = \\frac{1}{k} A^{-1}, \\qquad |A^{-1}| = |A|^{-1}',
      intuition:
        '穿袜子再穿鞋的逆过程是“先脱鞋再脱袜子”，所以 $(AB)^{-1} = B^{-1}A^{-1}$ 要倒序。',
      pitfall:
        '切忌把 $(A+B)^{-1}$ 写成 $A^{-1}+B^{-1}$！遇到证明 $A+B$ 可逆或求其逆矩阵，通常要凑因式分解（如由 $A^2-A-2E=O$ 凑 $(A-2E)(A+E)=O$ 或 $A(A-E)=2E$）。',
    },
    {
      id: 'la-k-2-3',
      section: '2.2',
      sectionTitle: '逆矩阵与伴随矩阵',
      title: '伴随矩阵 $A^*$ 的构造与六大核心公式',
      tag: '高频考点',
      summary:
        '伴随矩阵 $A^* = (A_{ji})_{n\\times n}$ 是各元素代数余子式按**转置位置**排列构成的矩阵，满足恒等式 $AA^* = A^*A = |A|E$（无论 $A$ 是否可逆均成立）。',
      formula:
        'A^* = |A| A^{-1}, \\quad |A^*| = |A|^{n-1}, \\quad (A^*)^* = |A|^{n-2} A, \\quad (kA)^* = k^{n-1} A^*, \\quad (AB)^* = B^* A^*',
      intuition:
        '记住 $A^* = |A|A^{-1}$ 就能在 3 秒内推导几乎所有伴随公式（如 $|A^*| = ||A|A^{-1}| = |A|^n |A|^{-1} = |A|^{n-1}$）。',
      pitfall:
        '二阶伴随口诀“主对调、副变号”：$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^* = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$；三阶以上千万别漏了转置！且 $(A^*)^*$ 的幂次是 $n-2$ 而非 $n-1$。',
    },
    {
      id: 'la-k-2-4',
      section: '2.3',
      sectionTitle: '初等变换与初等矩阵',
      title: '“左行右列”定理与初等变换求逆',
      tag: '核心定理',
      summary:
        '对矩阵 $A$ 施行一次初等行变换，相当于在 $A$ 的**左边**乘以对应的初等矩阵；施行一次初等列变换，相当于在 $A$ 的**右边**乘以对应的初等矩阵。方阵 $A$ 可逆等价于 $A$ 可表示为有限个初等矩阵的乘积。',
      formula:
        '(A \\mid E) \\xrightarrow{\\text{初等行变换}} (E \\mid A^{-1}), \\qquad (A \\mid B) \\xrightarrow{\\text{初等行变换}} (E \\mid A^{-1} B)',
      intuition:
        '若 $P_k \\cdots P_1 A = E$，则 $P_k \\cdots P_1 = A^{-1}$，同样的行变换作用在 $E$ 上自然得到 $P_k \\cdots P_1 E = A^{-1}$。',
      pitfall:
        '用 $(A \\mid E) \\to (E \\mid A^{-1})$ 求逆时，**只能做初等行变换，绝对不能混用初等列变换**！若写成上下分块 $\\begin{pmatrix} A \\\\ E \\end{pmatrix}$ 则只能做初等列变换。',
    },
    {
      id: 'la-k-2-5',
      section: '2.4',
      sectionTitle: '分块矩阵及其运算',
      title: '分块对角与分块副对角矩阵求逆',
      tag: '重要公式',
      summary:
        '分块对角阵与分块副对角阵的求逆有直接公式，对高阶稀疏矩阵求逆事半功倍；分块转置时既要交换块的位置，又要对每个子块自身取转置。',
      formula:
        '\\begin{pmatrix} A & O \\\\ O & B \\end{pmatrix}^{-1} = \\begin{pmatrix} A^{-1} & O \\\\ O & B^{-1} \\end{pmatrix}, \\qquad \\begin{pmatrix} O & A \\\\ B & O \\end{pmatrix}^{-1} = \\begin{pmatrix} O & B^{-1} \\\\ A^{-1} & O \\end{pmatrix}',
      intuition:
        '分块副对角求逆时 $A^{-1}$ 和 $B^{-1}$ 也要对调位置，否则相乘时 $A$ 碰不到 $A^{-1}$！',
      pitfall:
        '分块上三角求逆别背错负号：$\\begin{pmatrix} A & C \\\\ O & B \\end{pmatrix}^{-1} = \\begin{pmatrix} A^{-1} & -A^{-1} C B^{-1} \\\\ O & B^{-1} \\end{pmatrix}$，注意顺序是 $-A^{-1}CB^{-1}$ 而非 $-B^{-1}CA^{-1}$！',
    },
    {
      id: 'la-k-2-6',
      section: '2.5',
      sectionTitle: '矩阵的秩',
      title: '矩阵秩的定义、初等变换不变性与核心不等式',
      tag: '高频考点',
      summary:
        '矩阵 $A$ 中非零子式的最高阶数称为 $A$ 的秩，记作 $R(A)$。初等变换（即左乘或右乘可逆矩阵）不改变矩阵的秩。秩满足一系列重要不等式，是证明题的万能利器。',
      formula:
        'R(AB) \\le \\min\\{R(A), R(B)\\}, \\qquad R(A+B) \\le R(A) + R(B), \\qquad AB = O \\implies R(A) + R(B) \\le n',
      intuition:
        '秩就是矩阵所代表的线性变换把空间映射后留下的“真实维度”。经过多次变换，维度只会越来越低或保持不变，不可能无中生有地升高。',
      pitfall:
        '常考伴随矩阵的秩：$R(A^*) = \\begin{cases} n, & R(A) = n \\\\ 1, & R(A) = n-1 \\\\ 0, & R(A) < n-1 \\end{cases}$。当 $R(A)=n-1$ 时 $R(A^*)$ 不是 $n-1$ 而是 $1$！',
    },
    {
      id: 'la-k-2-7',
      section: '2.6',
      sectionTitle: '矩阵方程与高次幂',
      title: '秩 1 矩阵与上三角阵的高次幂公式',
      tag: '高频考点',
      summary:
        '若 $A = \\alpha \\beta^T$（其中 $\\alpha, \\beta$ 为列向量），则利用结合律有 $A^k = (\\beta^T \\alpha)^{k-1} A$；若 $A = aE + B$ 且 $B$ 为幂零矩阵（如 $B^2=O$ 或 $B^3=O$），则可用二项式定理直接展开 $A^k$。',
      formula:
        '(\\alpha \\beta^T)^k = (\\beta^T \\alpha)^{k-1} \\alpha \\beta^T, \\qquad (E + B)^k = E + k B + \\binom{k}{2} B^2 + \\cdots',
      intuition:
        '把 $(\\alpha\\beta^T)(\\alpha\\beta^T)$ 重新加括号写成 $\\alpha(\\beta^T\\alpha)\\beta^T$，中间夹出一个标量内积 $\\beta^T\\alpha$，直接提出来！',
      pitfall:
        '二项式展开 $(E+B)^k$ 之所以成立是因为 $E$ 与 $B$ 可交换；若 $A = C + B$ 且 $CB \\neq BC$，绝对不能直接套用二项式定理！',
    },
  ],
  techniques: [
    {
      id: 'la-tech-2-1',
      badge: '必杀技 01',
      title: '伴随矩阵行列式“全化 $A^{-1}$ 提公因子法”',
      scenario: '已知 $n$ 阶方阵 $A$ 的行列式 $|A|$，计算形如 $|c_1 A^{-1} + c_2 A^*|$ 或 $|(kA)^* - m A^{-1}|$ 的值（武大每年必考）。',
      steps: [
        '统一变量：利用 $A^* = |A| A^{-1}$ 与 $(kA)^* = k^{n-1} A^*$ 将括号内所有项都化为 $A^{-1}$ 的常数倍。',
        '合并同类项：化简为 $|\\mu A^{-1}|$ 的形式。',
        '提数乘幂次：应用 $|\\mu A^{-1}| = \\mu^n |A|^{-1}$ 一击算出准确值。',
      ],
      keyFormula:
        '|c_1 A^{-1} + c_2 A^*| = |(c_1 + c_2 |A|) A^{-1}| = \\frac{(c_1 + c_2 |A|)^n}{|A|}',
      exampleTitle: '【武大 2023-2024 期末真题】设 $A$ 为 $3$ 阶方阵，$|A|=\\frac{1}{2}$，求 $|(3A)^{-1} - 2A^*|$',
      exampleSteps: [
        '将两项统一写成 $A^{-1}$：$(3A)^{-1} = \\frac{1}{3}A^{-1}$，$2A^* = 2|A|A^{-1} = 2\\cdot\\frac{1}{2}A^{-1} = A^{-1}$。',
        '括号内合并：$\\frac{1}{3}A^{-1} - A^{-1} = -\\frac{2}{3}A^{-1}$。',
        '取 $3$ 阶行列式：$\\left|-\\frac{2}{3}A^{-1}\\right| = \\left(-\\frac{2}{3}\\right)^3 \\frac{1}{|A|} = -\\frac{8}{27} \\times 2 = -\\frac{16}{27}$。',
      ],
      warning: '最容易丢分的地方有两个：一是忘了 $(kA)^{-1} = \\frac{1}{k}A^{-1}$，二是提常数出 $n$ 阶行列式时漏写 $n$ 次方！',
    },
    {
      id: 'la-tech-2-2',
      badge: '必杀技 02',
      title: '矩阵方程“移项提公因 + 增广行变换法”',
      scenario: '求解形如 $AB = A + B$、$AX + B = X$、$AXB = C$ 的矩阵方程（武大 23-24 期末原题）。',
      steps: [
        '把含未知矩阵 $X$ 的项全部移到等式左侧，注意保留左右乘顺序并补单位阵 $E$（如 $AB - B = A \\implies (A - E)B = A$）。',
        '验证系数矩阵可逆，写出显式解 $X = (A-E)^{-1} A$。',
        '构造增广矩阵 $(A-E \\mid A)$，仅用初等行变换化为 $(E \\mid X)$，省去先求逆再做矩阵乘法的繁琐步骤！',
      ],
      keyFormula:
        'AB = A + B \\iff (A - E)B = A \\implies (A - E \\mid A) \\xrightarrow{\\text{行变换}} (E \\mid B)',
      exampleTitle: '【武大 2023-2024 期末真题】已知 $A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 3 & 4 & 2 \\\\ 1 & 2 & 2 \\end{pmatrix}$ 且 $AB = A + B$，求 $B$',
      exampleSteps: [
        '变形得 $(A-E)B = A$，其中 $A-E = \\begin{pmatrix} 0 & 2 & 1 \\\\ 3 & 3 & 2 \\\\ 1 & 2 & 1 \\end{pmatrix}$。',
        '写出 $(A-E \\mid A)$ 做初等行变换，先交换第 $1$ 行与第 $3$ 行便于消元。',
        '化左块为 $E$，右块即得 $B$（顺手可验证 $(A-E)B = A$ 确保计算零失误）。',
      ],
      warning: '提出 $X$ 时，原式中的孤立项 $X$ 变成 $EX$ 或 $XE$，千万不能写成 $(A-1)X$（矩阵不能减标量 $1$）！',
    },
    {
      id: 'la-tech-2-3',
      badge: '必杀技 03',
      title: '矩阵高次幂 $A^n$ “三板斧”',
      scenario: '计算具体矩阵的 $A^n$ 或 $A^{2024}$（武大 23-24 两学期期末第二题均考此题型）。',
      steps: [
        '第一斧（秩 1 分解）：若各行成比例，写成 $A = \\alpha \\beta^T$，立刻得 $A^n = (\\beta^T \\alpha)^{n-1} A$。',
        '第二斧（拆成 $aE + N$）：若 $A$ 是主对角线相等的上/下三角阵，写 $A = aE + N$，算出 $N^2, N^3$ 很快归零，用二项式定理展开。',
        '第三斧（低次规律/归纳法）：算出 $A^2, A^3$ 找递推或周期，再结合数学归纳法证明。',
      ],
      keyFormula:
        '\\begin{pmatrix} 1 & \\lambda & 0 \\\\ 0 & 1 & \\lambda \\\\ 0 & 0 & 1 \\end{pmatrix}^n = \\begin{pmatrix} 1 & n\\lambda & \\frac{n(n-1)}{2}\\lambda^2 \\\\ 0 & 1 & n\\lambda \\\\ 0 & 0 & 1 \\end{pmatrix}',
      exampleTitle: '【武大 2023-2024 期末真题】设 $A = \\begin{pmatrix} 1 & \\lambda & 0 \\\\ 0 & 1 & \\lambda \\\\ 0 & 0 & 1 \\end{pmatrix}$，求 $A^{2024}$',
      exampleSteps: [
        '拆为 $A = E + N$，其中 $N = \\begin{pmatrix} 0 & \\lambda & 0 \\\\ 0 & 0 & \\lambda \\\\ 0 & 0 & 0 \\end{pmatrix}$。',
        '计算得 $N^2 = \\begin{pmatrix} 0 & 0 & \\lambda^2 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$，$N^3 = O$。',
        '由二项式定理 $A^{2024} = E + 2024N + \\frac{2024\\times 2023}{2} N^2 = \\begin{pmatrix} 1 & 2024\\lambda & 2047276\\lambda^2 \\\\ 0 & 1 & 2024\\lambda \\\\ 0 & 0 & 1 \\end{pmatrix}$。',
      ],
      warning: '用 $A = \\alpha\\beta^T$ 时别忘了指数是 $n-1$ 次而不是 $n$ 次！',
    },
    {
      id: 'la-tech-2-4',
      badge: '必杀技 04',
      title: '由矩阵多项式关系“凑因式求逆法”',
      scenario: '抽象方阵满足多项式方程（如 $A^2 - 3A + 2E = O$ 或 $A^3 = O$），证明某矩阵可逆并求其逆矩阵。',
      steps: [
        '把待求逆的矩阵（如 $A - kE$）作为目标因子，对已知多项式做带余除法（配凑法）。',
        '写成 $(A - kE)\\cdot g(A) = c E$，其中 $c$ 为非零常数。',
        '两边同除以 $c$，由逆矩阵定义直接得 $(A - kE)^{-1} = \\frac{1}{c} g(A)$。',
      ],
      keyFormula:
        'A^k = O \\implies (E - A)^{-1} = E + A + A^2 + \\cdots + A^{k-1}',
      exampleTitle: '【高频抽象题】已知方阵 $A$ 满足 $A^2 + A - 4E = O$，证明 $A - E$ 可逆并求 $(A - E)^{-1}$',
      exampleSteps: [
        '以 $A - E$ 为因子配凑：$A^2 + A - 4E = (A - E)(A + 2E) - 2E = O$。',
        '移项得 $(A - E)(A + 2E) = 2E$。',
        '两边除以 $2$ 得 $(A - E) \\cdot \\frac{1}{2}(A + 2E) = E$，故 $A - E$ 可逆且 $(A - E)^{-1} = \\frac{1}{2}(A + 2E)$。',
      ],
      warning: '凑完因式后务必把左边乘开验算常数项与一次项符号，防止配错常数 $c$！',
    },
  ],
  flashcards: [
    {
      id: 'la-fc-2-1',
      category: '概念辨析',
      frontTitle: '由 $AB = O$ 且 $B \\neq O$ 能推出什么？',
      frontBody: '设 $A, B$ 为 $n$ 阶方阵，若 $AB = O$ 且 $B \\neq O$，必能推出 $|A|=0$ 还是 $A=O$？',
      backTitle: '必有 $|A| = 0$（但未必 $A = O$）',
      backBody: '若 $|A|\\neq 0$，左乘 $A^{-1}$ 得 $B = A^{-1}O = O$，矛盾！故必有 $|A|=0$。同理若 $A\\neq O$ 必有 $|B|=0$。',
      mnemonic: '口诀：非零乘积归零，两边行列式必全零。',
    },
    {
      id: 'la-fc-2-2',
      category: '核心公式',
      frontTitle: '伴随矩阵行列式 $|A^*|$ 与 $(A^*)^*$？',
      frontBody: '设 $A$ 为 $n\\;(n\\ge 2)$ 阶方阵，写出 $|A^*|$ 和 $(A^*)^*$ 的公式。',
      backTitle: '$|A^*| = |A|^{n-1}$，$(A^*)^* = |A|^{n-2} A$',
      backBody: '由 $AA^* = |A|E$ 两边取行列式得 $|A||A^*|=|A|^n$，可逆时即得 $|A^*|=|A|^{n-1}$（不可逆时两边均为 $0$ 也成立）。同理可得 $(A^*)^* = |A|^{n-2}A$。',
      mnemonic: '口诀：一次伴随减一幂，二次伴随减二幂。',
    },
    {
      id: 'la-fc-2-3',
      category: '核心公式',
      frontTitle: '二阶矩阵求逆的秒杀口诀？',
      frontBody: '写出 $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ 在 $ad - bc \\neq 0$ 时的逆矩阵 $A^{-1}$。',
      backTitle: '$A^{-1} = \\frac{1}{ad-bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$',
      backBody: '主对角线元素互换，副对角线元素变号，再整体除以行列式 $ad - bc$。',
      mnemonic: '口诀：主对调、副变号，再除行列式。',
    },
    {
      id: 'la-fc-2-4',
      category: '核心定理',
      frontTitle: '三种初等矩阵的逆矩阵分别是什么？',
      frontBody: '写出对换矩阵 $E(i,j)$、倍乘矩阵 $E(i(k))$ 和倍加矩阵 $E(i,j(k))$ 的逆矩阵。',
      backTitle: '$E(i,j)$、$E(i(\\frac{1}{k}))$、$E(i,j(-k))$',
      backBody: '互换两次还原自身；乘 $k$ 的逆是乘 $\\frac{1}{k}$；把第 $j$ 行 $k$ 倍加到第 $i$ 行的逆是加 $-k$ 倍。',
      mnemonic: '口诀：怎么变过去，就怎么变回来。',
    },
    {
      id: 'la-fc-2-5',
      category: '重要公式',
      frontTitle: '分块副对角阵 $\\begin{pmatrix} O & A \\\\ B & O \\end{pmatrix}$ 的逆矩阵？',
      frontBody: '设 $A, B$ 均为可逆方阵，求 $\\begin{pmatrix} O & A \\\\ B & O \\end{pmatrix}^{-1}$。',
      backTitle: '$\\begin{pmatrix} O & B^{-1} \\\\ A^{-1} & O \\end{pmatrix}$',
      backBody: '验证：$\\begin{pmatrix} O & A \\\\ B & O \\end{pmatrix} \\begin{pmatrix} O & B^{-1} \\\\ A^{-1} & O \\end{pmatrix} = \\begin{pmatrix} AA^{-1} & O \\\\ O & BB^{-1} \\end{pmatrix} = E$。注意 $A^{-1}, B^{-1}$ 位置要互换！',
      mnemonic: '口诀：副对角求逆，先求逆再互换。',
    },
    {
      id: 'la-fc-2-6',
      category: '高频考点',
      frontTitle: '伴随矩阵的秩 $R(A^*)$ 有哪三种取值？',
      frontBody: '设 $A$ 为 $n\\;(n\\ge 2)$ 阶方阵，分别在 $R(A)=n, n-1, <n-1$ 时写出 $R(A^*)$。',
      backTitle: '分别为 $n$、$1$、$0$',
      backBody: '$R(A)=n \\implies |A|\\neq 0 \\implies |A^*|\\neq 0 \\implies R(A^*)=n$；$R(A)=n-1$ 时 $A^*$ 非零且 $AA^*=O$，由 $R(A)+R(A^*)\\le n$ 得 $R(A^*)=1$；$R(A)<n-1$ 时所有 $n-1$ 阶子式为 $0$，故 $A^*=O$。',
      mnemonic: '口诀：满秩满，少一为 $1$，少二全零。',
    },
    {
      id: 'la-fc-2-7',
      category: '重要公式',
      frontTitle: '矩阵乘积的秩与零乘积秩不等式？',
      frontBody: '若 $A$ 为 $m\\times n$ 矩阵，$B$ 为 $n\\times s$ 矩阵且 $AB=O$，秩满足什么不等式？',
      backTitle: '$R(A) + R(B) \\le n$',
      backBody: '由 Sylvester 不等式 $R(A)+R(B)-n \\le R(AB) = 0$，立即得 $R(A)+R(B) \\le n$。从方程组看，$B$ 的列全在 $Ax=0$ 的 $n-R(A)$ 维解空间内。',
      mnemonic: '口诀：乘积为零，两秩之和不超中间维数 $n$。',
    },
    {
      id: 'la-fc-2-8',
      category: '解题套路',
      frontTitle: '秩 1 矩阵 $A = \\alpha \\beta^T$ 的 $n$ 次幂？',
      frontBody: '如何一眼写出 $A = \\alpha \\beta^T$ 的 $A^k$？',
      backTitle: '$A^k = (\\beta^T \\alpha)^{k-1} A = (\\operatorname{tr} A)^{k-1} A$',
      backBody: '因为 $\\beta^T \\alpha$ 恰好等于矩阵 $A = \\alpha\\beta^T$ 主对角线元素之和（即迹 $\\operatorname{tr}(A)$），所以 $A^k = (\\operatorname{tr} A)^{k-1} A$！',
      mnemonic: '口诀：秩一矩阵高次幂，迹的 $k-1$ 次乘自己。',
    },
    {
      id: 'la-fc-2-9',
      category: '易错辨析',
      frontTitle: '判断：若 $A$ 与 $B$ 均为同阶可逆阵，则 $A$ 与 $B$ 必等价吗？',
      frontBody: '可逆矩阵之间是等价、相似还是合同？',
      backTitle: '必等价（存在可逆 $P,Q$ 使 $PAQ=B$），但未必相似或合同',
      backBody: '同型矩阵等价的充要条件是秩相等。同阶可逆阵的秩都是 $n$，故必等价（取 $P=BA^{-1}, Q=E$ 即可）；但特征值可以不同，故未必相似。',
      mnemonic: '口诀：等价只看秩，可逆必等价。',
    },
    {
      id: 'la-fc-2-10',
      category: '重要公式',
      frontTitle: '$R(A^T A)$ 与 $R(A)$ 的关系？',
      frontBody: '设 $A$ 为 $m\\times n$ 实矩阵，比较 $R(A^T A)$、$R(A A^T)$ 与 $R(A)$ 的大小。',
      backTitle: '三者完全相等：$R(A^T A) = R(A A^T) = R(A)$',
      backBody: '证明思路：证齐次方程组 $A^T A x = 0$ 与 $Ax = 0$ 同解（左乘 $x^T$ 得 $(Ax)^T(Ax)=\\|Ax\\|^2=0 \\iff Ax=0$），故基础解系维数相同，从而秩相等。',
      mnemonic: '口诀：实矩阵乘转置，秩纹丝不动。',
    },
  ],
  quests: [
    {
      id: 'la-q-2-1',
      levelNumber: 1,
      title: '矩阵运算避坑关',
      subtitle: '乘法结合律、转置、零因子与二阶逆',
      difficulty: '入门',
      description: '识别矩阵乘法与普通实数运算的本质差异，练熟基础运算公式。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'la-q-2-1-1',
          prompt: '设 $A, B$ 为 $n$ 阶方阵，则下列等式**恒成立**的是：',
          options: [
            '$(AB)^2 = A^2 B^2$',
            '$(A+B)(A-B) = A^2 - B^2$',
            '$(AB)^T = B^T A^T$',
            '若 $AB = O$，则 $A = O$ 或 $B = O$',
          ],
          correctIndex: 2,
          explanation: '矩阵乘法不满足交换律且有非零零因子，故 A、B、D 均错；只有转置倒序公式 $(AB)^T = B^T A^T$ 恒成立。',
          keyPoint: '矩阵乘法与转置的基本性质',
        },
        {
          id: 'la-q-2-1-2',
          prompt: '设 $A = \\begin{pmatrix} 2 & 5 \\\\ 1 & 3 \\end{pmatrix}$，则 $A^{-1} =$：',
          options: [
            '$\\begin{pmatrix} 3 & -5 \\\\ -1 & 2 \\end{pmatrix}$',
            '$\\begin{pmatrix} 3 & 5 \\\\ 1 & 2 \\end{pmatrix}$',
            '$\\begin{pmatrix} -3 & 5 \\\\ 1 & -2 \\end{pmatrix}$',
            '$\\begin{pmatrix} 2 & -5 \\\\ -1 & 3 \\end{pmatrix}$',
          ],
          correctIndex: 0,
          explanation: '$|A| = 2\\times 3 - 5\\times 1 = 1$，由“主对调、副变号”得 $A^{-1} = \\begin{pmatrix} 3 & -5 \\\\ -1 & 2 \\end{pmatrix}$。',
          keyPoint: '二阶矩阵求逆公式',
        },
        {
          id: 'la-q-2-1-3',
          prompt: '设 $A$ 为 $3\\times 2$ 矩阵，$B$ 为 $2\\times 4$ 矩阵，$C$ 为 $4\\times 3$ 矩阵，则下列乘积有意义且为 $3$ 阶方阵的是：',
          options: ['$ABC$', '$ACB$', '$BAC$', '$CBA$'],
          correctIndex: 0,
          explanation: '$A_{3\\times 2} B_{2\\times 4} C_{4\\times 3}$ 内维数两两匹配，乘积为 $3\\times 3$ 方阵。',
          keyPoint: '矩阵乘法的维数匹配规则',
        },
        {
          id: 'la-q-2-1-4',
          prompt: '若 $n$ 阶方阵 $A$ 满足 $A^2 - 2A - 3E = O$，则 $(A + E)^{-1} =$：',
          options: [
            '$\\frac{1}{3}(A - 3E)$',
            '$-\\frac{1}{3}(A - 3E)$',
            '$A - 3E$',
            '$A + E$ 不可逆',
          ],
          correctIndex: 3,
          explanation: '因式分解原式得 $(A + E)(A - 3E) = O$，由此推不出 $(A+E)$ 可逆（事实上若 $A=-E$ 满足原方程，则 $A+E=O$ 不可逆）。',
          keyPoint: '多项式方程判定可逆性陷阱',
        },
      ],
    },
    {
      id: 'la-q-2-2',
      levelNumber: 2,
      title: '伴随与初等矩阵关',
      subtitle: '伴随矩阵行列式、左行右列与分块求逆',
      difficulty: '进阶',
      description: '吃透武大期中/期末最爱的伴随矩阵计算和初等变换规则。',
      badgeColor: 'amber',
      questions: [
        {
          id: 'la-q-2-2-1',
          prompt: '设 $A$ 为 $3$ 阶方阵，$|A| = \\frac{1}{2}$，则 $|(2A)^{-1} - 5A^*|$ 的值为：',
          options: ['$-16$', '$16$', '$-8$', '$8$'],
          correctIndex: 0,
          explanation:
            '$(2A)^{-1} = \\frac{1}{2}A^{-1}$，$5A^* = 5|A|A^{-1} = \\frac{5}{2}A^{-1}$，相减得 $-2A^{-1}$。取 $3$ 阶行列式得 $(-2)^3 |A|^{-1} = -8 \\times 2 = -16$。',
          keyPoint: '伴随矩阵与逆矩阵混合行列式',
        },
        {
          id: 'la-q-2-2-2',
          prompt: '设初等矩阵 $P = \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 2 & 0 & 1 \\end{pmatrix}$，对 $3$ 阶矩阵 $A$ 左乘 $P$（即 $PA$）相当于对 $A$ 施行：',
          options: [
            '第 $1$ 行的 $2$ 倍加到第 $3$ 行',
            '第 $3$ 行的 $2$ 倍加到第 $1$ 行',
            '第 $1$ 列的 $2$ 倍加到第 $3$ 列',
            '第 $3$ 列的 $2$ 倍加到第 $1$ 列',
          ],
          correctIndex: 0,
          explanation: '$P$ 是由 $E$ 将第 $1$ 行的 $2$ 倍加到第 $3$ 行所得；左乘即施行相同的初等行变换。',
          keyPoint: '初等矩阵“左行右列”定理',
        },
        {
          id: 'la-q-2-2-3',
          prompt: '设 $A, B$ 为同阶可逆方阵，则分块矩阵 $\\begin{pmatrix} A & E \\\\ O & B \\end{pmatrix}$ 的逆矩阵为：',
          options: [
            '$\\begin{pmatrix} A^{-1} & -A^{-1}B^{-1} \\\\ O & B^{-1} \\end{pmatrix}$',
            '$\\begin{pmatrix} A^{-1} & -B^{-1}A^{-1} \\\\ O & B^{-1} \\end{pmatrix}$',
            '$\\begin{pmatrix} A^{-1} & E \\\\ O & B^{-1} \\end{pmatrix}$',
            '$\\begin{pmatrix} A^{-1} & A^{-1}B^{-1} \\\\ O & B^{-1} \\end{pmatrix}$',
          ],
          correctIndex: 0,
          explanation: '代公式 $\\begin{pmatrix} A & C \\\\ O & B \\end{pmatrix}^{-1} = \\begin{pmatrix} A^{-1} & -A^{-1}CB^{-1} \\\\ O & B^{-1} \\end{pmatrix}$，取 $C=E$ 得右上角为 $-A^{-1}B^{-1}$。',
          keyPoint: '分块三角矩阵求逆',
        },
        {
          id: 'la-q-2-2-4',
          prompt: '设 $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$，则 $A^{10} =$：',
          options: ['$5^9 A$', '$5^{10} A$', '$4^9 A$', '$2^9 A$'],
          correctIndex: 0,
          explanation: '$A = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}\\begin{pmatrix} 1 & 2 \\end{pmatrix}$ 是秩 $1$ 矩阵，迹 $\\operatorname{tr}(A) = 1+4=5$，故 $A^{10} = 5^9 A$。',
          keyPoint: '秩 1 矩阵高次幂公式',
        },
      ],
    },
    {
      id: 'la-q-2-3',
      levelNumber: 3,
      title: '秩与抽象证明 Boss 关',
      subtitle: '矩阵秩的性质、伴随秩与等价判定',
      difficulty: 'Boss',
      description: '拿下矩阵秩不等式与抽象矩阵综合题。',
      badgeColor: 'rose',
      questions: [
        {
          id: 'la-q-2-3-1',
          prompt: '设 $A$ 为 $4$ 阶方阵且 $R(A) = 3$，则其伴随矩阵的秩 $R(A^*) =$：',
          options: ['$4$', '$3$', '$1$', '$0$'],
          correctIndex: 2,
          explanation: '因为 $R(A) = n - 1 = 3$，所以 $A$ 至少有一个 $3$ 阶非零子式，故 $A^* \\neq O \\implies R(A^*)\\ge 1$；又 $AA^* = |A|E = O$，故 $R(A) + R(A^*) \\le 4 \\implies R(A^*) \\le 1$，综上 $R(A^*) = 1$。',
          keyPoint: '伴随矩阵的秩',
        },
        {
          id: 'la-q-2-3-2',
          prompt: '设 $A$ 为 $4\\times 3$ 矩阵且 $R(A) = 2$，$B = \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & 2 & 0 \\\\ -1 & 0 & 3 \\end{pmatrix}$，则 $R(AB) =$：',
          options: ['$1$', '$2$', '$3$', '无法确定'],
          correctIndex: 1,
          explanation: '计算 $|B| = 2(3 - (-2)) = 10 \\neq 0$，故 $B$ 可逆；右乘可逆矩阵不改变矩阵的秩，因此 $R(AB) = R(A) = 2$。',
          keyPoint: '可逆矩阵乘积保秩性',
        },
        {
          id: 'la-q-2-3-3',
          prompt: '设 $A$ 为 $m\\times n$ 矩阵，$B$ 为 $n\\times m$ 矩阵，且 $m > n$，则行列式 $|AB|$ 必等于：',
          options: ['$0$', '$1$', '$|A||B|$', '无法确定'],
          correctIndex: 0,
          explanation: '$AB$ 是 $m$ 阶方阵，但其秩 $R(AB) \\le \\min\\{R(A), R(B)\\} \\le n < m$，故 $AB$ 不满秩，必有 $|AB| = 0$。',
          keyPoint: '长方形矩阵乘积的秩与行列式',
        },
        {
          id: 'la-q-2-3-4',
          prompt: '设 $A, B$ 均为 $n$ 阶可逆方阵，则下列结论**一定正确**的是：',
          options: [
            '$AB = BA$',
            '存在可逆阵 $P$ 使 $P^{-1}AP = B$',
            '存在可逆阵 $P$ 使 $P^T A P = B$',
            '存在可逆阵 $P, Q$ 使 $PAQ = B$',
          ],
          correctIndex: 3,
          explanation: '武大 21-22 期末第一题原题！同阶可逆矩阵均满秩（$R(A)=R(B)=n$），故必矩阵等价，即存在可逆阵 $P,Q$ 使 $PAQ=B$；但未必可交换、相似或合同。',
          keyPoint: '矩阵等价、相似与合同的辨析',
        },
      ],
    },
  ],
}

// ============================================================================
// 第 3 章：向量组与线性方程组
// ============================================================================
export const LINALG_CH3_CONTENT: LinalgChapterContent = {
  id: 3,
  code: '第 3 章',
  title: '向量组与线性方程组',
  subtitle: '线性相关性、极大无关组、向量组的秩与线性方程组解的结构',
  keyFormula:
    '\\dim(\\text{解空间}) = n - R(A), \\qquad x = \\eta^* + c_1 \\xi_1 + c_2 \\xi_2 + \\cdots + c_{n-r} \\xi_{n-r}',
  sections: [
    { code: '全部', title: '全部 5 节' },
    { code: '3.1', title: 'n维向量与线性组合' },
    { code: '3.2', title: '向量组的线性相关性' },
    { code: '3.3', title: '向量组的秩与极大无关组' },
    { code: '3.4', title: '齐次线性方程组解的结构' },
    { code: '3.5', title: '非齐次线性方程组与含参讨论' },
  ],
  knowledge: [
    {
      id: 'la-k-3-1',
      section: '3.1',
      sectionTitle: 'n维向量与线性组合',
      title: '线性表出与非齐次方程组有解的等价性',
      tag: '核心定理',
      summary:
        '向量 $\\beta$ 可由向量组 $\\alpha_1, \\dots, \\alpha_m$ 线性表示，等价于非齐次线性方程组 $x_1\\alpha_1 + \\dots + x_m\\alpha_m = \\beta$ 有解，也等价于秩相等条件 $R(\\alpha_1,\\dots,\\alpha_m) = R(\\alpha_1,\\dots,\\alpha_m, \\beta)$。',
      formula:
        '\\beta \\text{ 可由 } \\alpha_1,\\dots,\\alpha_m \\text{ 线性表示} \\iff R(A) = R(A, \\beta)',
      intuition:
        '把新向量 $\\beta$ 放进原来向量组张成的空间里，如果空间维度（秩）没有增加，说明 $\\beta$ 原本就在这个空间里面。',
      pitfall:
        '若还要求“线性表示**唯一**”，则必须同时满足 $R(A) = R(A,\\beta) = m$（即原向量组 $\\alpha_1,\\dots,\\alpha_m$ 自身线性无关）。',
    },
    {
      id: 'la-k-3-2',
      section: '3.2',
      sectionTitle: '向量组的线性相关性',
      title: '线性相关与线性无关的四大等价判据',
      tag: '核心定义',
      summary:
        '向量组 $\\alpha_1, \\dots, \\alpha_m$ 线性相关 $\\iff$ 存在不全为零的数 $k_1,\\dots,k_m$ 使 $\\sum k_i \\alpha_i = 0 \\iff$ 齐次方程组 $Ax=0$ 有非零解 $\\iff R(\\alpha_1,\\dots,\\alpha_m) < m$。特别地，$n$ 个 $n$ 维向量线性相关 $\\iff |\\alpha_1,\\dots,\\alpha_n| = 0$。',
      formula:
        '\\alpha_1,\\dots,\\alpha_m \\text{ 线性无关} \\iff R(\\alpha_1,\\dots,\\alpha_m) = m \\iff Ax=0 \\text{ 仅有零解}',
      intuition:
        '线性相关意味着向量组里存在“冗余成员”（至少有一个向量可以被其余向量拼出来）；线性无关意味着每个向量都提供了全新的独立方向。',
      pitfall:
        '常见四大规律要牢记：①含零向量必相关；②**部分相关则整体相关，整体无关则部分无关**；③**无关组加长（增加维数）仍无关，相关组截短仍相关**；④个数大于维数（$m > n$）必线性相关！',
    },
    {
      id: 'la-k-3-3',
      section: '3.2',
      sectionTitle: '向量组的线性相关性',
      title: '“以少表多”替换定理与向量组等价',
      tag: '核心定理',
      summary:
        '若向量组 $\\beta_1,\\dots,\\beta_s$ 可由 $\\alpha_1,\\dots,\\alpha_t$ 线性表示，则必有 $R(\\beta_1,\\dots,\\beta_s) \\le R(\\alpha_1,\\dots,\\alpha_t)$；特别地，若 $\\beta_1,\\dots,\\beta_s$ 线性无关且可由 $\\alpha_1,\\dots,\\alpha_t$ 线性表示，则必有 $s \\le t$。',
      formula:
        '\\text{组 I 与组 II 等价（互相线性表示）} \\implies R(\\text{I}) = R(\\text{II}) = R(\\text{I}, \\text{II})',
      intuition:
        '“少的表不了更多的无关向量”：你不可能只用平面里的 2 个向量去拼出三维空间里 3 个互不共面的向量。',
      pitfall:
        '仅知道 $R(\\text{I}) = R(\\text{II})$ 不能推出两组向量等价！还必须满足其中一组可由另一组线性表示（或 $R(\\text{I}) = R(\\text{II}) = R(\\text{I}, \\text{II})$）。',
    },
    {
      id: 'la-k-3-4',
      section: '3.3',
      sectionTitle: '向量组的秩与极大无关组',
      title: '初等行变换不改变列向量的线性关系',
      tag: '高频考点',
      summary:
        '将列向量组排成矩阵 $A = (\\alpha_1, \\dots, \\alpha_m)$，对 $A$ 仅施行**初等行变换**化为行最简形矩阵 $B$，则 $B$ 与 $A$ 的对应列向量组具有完全相同的线性相关性与线性表示系数！',
      formula:
        '\\sum_{i=1}^{m} k_i \\alpha_i = 0 \\iff \\sum_{i=1}^{m} k_i (P\\alpha_i) = 0 \\;(\\text{其中 } P \\text{ 可逆})',
      intuition:
        '左乘可逆阵 $P$ 相当于解同解方程组 $Ax=0 \\iff PAx=0$，因此列之间的线性组合系数纹丝不动。',
      pitfall:
        '求列向量组的极大无关组及线性表示时，**只能做初等行变换，严禁做列变换**（列变换会打乱列与列之间的关系）！',
    },
    {
      id: 'la-k-3-5',
      section: '3.4',
      sectionTitle: '齐次线性方程组解的结构',
      title: '基础解系与解空间维数定理',
      tag: '核心定理',
      summary:
        '设 $A$ 为 $m\\times n$ 矩阵且 $R(A) = r < n$，则齐次线性方程组 $Ax = 0$ 的解空间维数为 $n - r$，任何 $n - r$ 个线性无关的解向量 $\\xi_1, \\dots, \\xi_{n-r}$ 均构成基础解系，通解为 $x = c_1\\xi_1 + \\dots + c_{n-r}\\xi_{n-r}$。',
      formula:
        '\\dim(S_0) = n - R(A), \\qquad \\text{基础解系三要素：都是解 + 线性无关 + 个数为 } n - r',
      intuition:
        '$n$ 个未知数受 $r$ 个独立方程约束，自然剩下 $n-r$ 个可以任意赋值的“自由变量”，每个自由变量对应一个独立解方向。',
      pitfall:
        '若 $R(A) = n$，则 $Ax=0$ 只有零解，此时没有基础解系（解空间维数为 $0$）。',
    },
    {
      id: 'la-k-3-6',
      section: '3.5',
      sectionTitle: '非齐次线性方程组与含参讨论',
      title: '非齐次方程组解的判定与通解结构',
      tag: '高频考点',
      summary:
        '设增广矩阵 $\\bar{A} = (A \\mid b)$，则 $Ax = b$ 无解 $\\iff R(A) < R(\\bar{A})$；有唯一解 $\\iff R(A) = R(\\bar{A}) = n$；有无穷多解 $\\iff R(A) = R(\\bar{A}) < n$。通解等于“非齐次一特解 $+$ 导出组通解”。',
      formula:
        'A\\eta_1 = b,\\; A\\eta_2 = b \\implies A(\\eta_1 - \\eta_2) = 0, \\qquad A\\left(\\sum k_i \\eta_i\\right) = \\left(\\sum k_i\\right) b',
      intuition:
        '非齐次方程组的解集是一个平移后的仿射平面：任意两个解之差必然落回过原点的导出组解空间；多个解的线性组合，系数和为 $0$ 是导出组解，系数和为 $1$ 仍是非齐次解！',
      pitfall:
        '武大高频选择陷阱：当 $Ax=0$ 仅有零解时，$Ax=b$ 未必有唯一解（还可能**无解**！）；但反之若 $Ax=b$ 有无穷多解，则 $Ax=0$ 必有非零解。',
    },
    {
      id: 'la-k-3-7',
      section: '3.5',
      sectionTitle: '非齐次线性方程组与含参讨论',
      title: '两个线性方程组的同解与公共解',
      tag: '选学拔高',
      summary:
        '两齐次方程组 $Ax=0$ 与 $Bx=0$ 同解的充要条件是 $R(A) = R(B) = R\\begin{pmatrix} A \\\\ B \\end{pmatrix}$（即行向量组等价）；求公共解可联立 $\\begin{pmatrix} A \\\\ B \\end{pmatrix} x = 0$，或将一个方程组的通解代入另一个方程组确定自由常数关系。',
      formula:
        'Ax=0 \\text{ 与 } Bx=0 \\text{ 同解} \\iff R(A) = R(B) = R\\begin{pmatrix} A \\\\ B \\end{pmatrix}',
      intuition:
        '把 $B$ 的通解写成含参数 $k_1, k_2$ 的表达式直接塞进 $Ax=0$，往往比从头联立大矩阵消元快一倍。',
      pitfall:
        '注意判断同解时，若已证得 $Ax=0$ 的解都是 $Bx=0$ 的解（如 $B=CA$），只需再补证 $R(A)=R(B)$ 即可断定二者同解！',
    },
  ],
  techniques: [
    {
      id: 'la-tech-3-1',
      badge: '必杀技 01',
      title: '行最简形一步搞定极大无关组与线性表示',
      scenario: '给定 $4$–$5$ 个列向量，求秩、一个极大线性无关组，并将剩余向量用该极大无关组线性表出（武大每年必考 10 分大题）。',
      steps: [
        '把列向量按原顺序拼成矩阵 $A = (\\alpha_1, \\alpha_2, \\dots, \\alpha_m)$。',
        '仅用**初等行变换**把 $A$ 化成**行最简形**（主元全为 $1$，主元所在列其余全为 $0$）。',
        '主元所在列对应的原向量即构成一个极大无关组；每个非主元列在行最简形中的数值，直接就是它用极大无关组线性表示的系数！',
      ],
      keyFormula:
        '(\\alpha_1, \\alpha_2, \\alpha_3, \\alpha_4) \\xrightarrow{\\text{行变换}} \\begin{pmatrix} 1 & 0 & c_1 & d_1 \\\\ 0 & 1 & c_2 & d_2 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix} \\implies \\alpha_3 = c_1\\alpha_1 + c_2\\alpha_2',
      exampleTitle: '【武大真题范式】由行最简形读出 $\\alpha_4$ 的线性表示',
      exampleSteps: [
        '将向量排成列矩阵 $A$ 并行变换至行最简形，设主元在第 $1,2,3$ 列，第 $4$ 列化为 $(2, -1, 3, 0)^T$。',
        '由初等行变换保列线性关系，立刻读出极大无关组为 $\\alpha_1, \\alpha_2, \\alpha_3$，秩为 $3$。',
        '同时直接写出 $\\alpha_4 = 2\\alpha_1 - \\alpha_2 + 3\\alpha_3$，并代入原向量心算第一分量验算！',
      ],
      warning: '写线性表示时必须用原向量符号 $\\alpha_1, \\alpha_2, \\dots$，绝不能把行最简形的列向量当成极大无关组答上去！',
    },
    {
      id: 'la-tech-3-2',
      badge: '必杀技 02',
      title: '含参线性方程组“行列式定界 + 增广阵回代法”',
      scenario: '方程组含参数 $\\lambda$（或 $a, b$），讨论何时有唯一解、无解、无穷多解并求通解（武大每年必考 10 分大题）。',
      steps: [
        '方阵情形先算系数行列式 $|A|$ 并彻底因式分解，找出所有使 $|A|=0$ 的临界参数值 $\\lambda_1, \\lambda_2, \\dots$。',
        '当 $\\lambda$ 不取任何临界值时，$|A|\\neq 0$，直接断言方程组有唯一解（若题目未要求求唯一解则不必硬算）。',
        '将每个临界值逐一代入**增广矩阵** $(A \\mid b)$ 化行阶梯形：若出现 $(0, \\dots, 0 \\mid \\text{非零})$ 则无解；若 $R(A)=R(\\bar{A})<n$ 则化行最简形写出通解。',
      ],
      keyFormula:
        '|A| \\neq 0 \\implies \\text{唯一解}; \\qquad |A|=0 \\text{ 时逐一代入 } (A\\mid b) \\text{ 比对 } R(A) \\text{ 与 } R(\\bar{A})',
      exampleTitle: '【武大 2023-2024 期末真题】讨论 $\\begin{cases} \\lambda x_1 + x_2 + x_3 = \\lambda - 3 \\\\ x_1 + \\lambda x_2 + x_3 = -2 \\\\ x_1 + x_2 + \\lambda x_3 = -2 \\end{cases}$',
      exampleSteps: [
        '算系数行列式 $|A| = (\\lambda + 2)(\\lambda - 1)^2$，临界值为 $\\lambda = 1$ 和 $\\lambda = -2$。',
        '当 $\\lambda \\neq 1$ 且 $\\lambda \\neq -2$ 时，$|A|\\neq 0$，有唯一解。',
        '代入 $\\lambda = -2$ 得增广阵三行相加为 $(0,0,0 \\mid -9)$，故无解；代入 $\\lambda = 1$ 得三行完全相同 $x_1+x_2+x_3=-2$，得通解 $x = (-2,0,0)^T + k_1(-1,1,0)^T + k_2(-1,0,1)^T$。',
      ],
      warning: '含两个参数 $a, b$ 或非方阵时，直接对增广矩阵做初等行变换，避免除以含参数的表达式（若必须除则要分类讨论该因式是否为 $0$）！',
    },
    {
      id: 'la-tech-3-3',
      badge: '必杀技 03',
      title: '衍生向量组线性相关性“过渡矩阵判别法”',
      scenario: '已知 $\\alpha_1, \\dots, \\alpha_n$ 线性无关，判断由其线性组合构成的新向量组 $\\beta_1, \\dots, \\beta_n$ 是否线性无关（武大选择题/解答题常客）。',
      steps: [
        '写出矩阵关系式 $(\\beta_1, \\dots, \\beta_n) = (\\alpha_1, \\dots, \\alpha_n) C$，把每个 $\\beta_j$ 的系数竖着写成 $C$ 的第 $j$ 列。',
        '利用核心定理：当 $\\alpha_1,\\dots,\\alpha_n$ 线性无关时，$\\beta_1,\\dots,\\beta_n$ 线性无关 $\\iff$ 过渡矩阵 $C$ 可逆 $\\iff |C| \\neq 0$。',
        '计算 $|C|$（或求 $R(C)$），含参数时直接解 $|C|=0$ 即得线性相关的全部参数值！',
      ],
      keyFormula:
        '(\\beta_1,\\dots,\\beta_n) = (\\alpha_1,\\dots,\\alpha_n) C \\xrightarrow{\\alpha \\text{ 无关}} (\\beta \\text{ 无关} \\iff |C| \\neq 0)',
      exampleTitle: '【武大 2022-2023 期末真题】$\\alpha_1,\\alpha_2,\\alpha_3$ 无关，设 $\\beta_1=\\alpha_1+k\\alpha_2, \\beta_2=\\alpha_2+k\\alpha_3, \\beta_3=\\alpha_3+k\\alpha_1$，讨论相关性',
      exampleSteps: [
        '写出系数矩阵 $C = \\begin{pmatrix} 1 & 0 & k \\\\ k & 1 & 0 \\\\ 0 & k & 1 \\end{pmatrix}$。',
        '计算行列式 $|C| = 1 + k^3$。',
        '当 $k \\neq -1$ 时 $|C|\\neq 0$，线性无关；当 $k = -1$ 时 $|C|=0$，线性相关。',
      ],
      warning: '注意列向量写法中 $\\beta_j$ 的系数是按**列**放入 $C$ 的（虽然 $|C^T|=|C|$ 不影响方阵行列式，但非方阵或后续求坐标时列顺序至关重要）！',
    },
    {
      id: 'la-tech-3-4',
      badge: '必杀技 04',
      title: '由已知特解组合“秒凑非齐次通解”',
      scenario: '给出 $n$ 元非齐次方程组 $Ax=b$ 的秩 $R(A)=n-1$（或 $n-2$）以及若干解向量或其和（武大几乎年年必考）。',
      steps: [
        '先确定导出组基础解系个数 $s = n - R(A)$。',
        '构造导出组非零解：用两个解之差（系数和为 $0$）造出 $\\xi$，如 $\\eta_2 + \\eta_3 - 2\\eta_1$ 的系数和为 $1+1-2=0$，必是 $Ax=0$ 的解！',
        '验证 $\\xi \\neq 0$（当 $s=1$ 时即构成基础解系），再任取一个系数和为 $1$ 的组合（如 $\\eta_1$）作特解，写出通解 $x = \\eta^* + c\\xi$。',
      ],
      keyFormula:
        'A(\\eta_2 + \\eta_3 - 2\\eta_1) = b + b - 2b = 0 \\implies \\xi = \\eta_2 + \\eta_3 - 2\\eta_1 \\text{ 为导出组解}',
      exampleTitle: '【武大 2021-2022 期末填空真题】$4$ 元方程组 $R(A)=3$，$\\alpha_1=(0,1,2,3)^T$，$\\alpha_2+\\alpha_3=(2,3,4,5)^T$，求通解',
      exampleSteps: [
        '导出组基础解系维数为 $4 - 3 = 1$，只需找一个非零导出组解。',
        '凑系数和为 $0$：$\\xi = (\\alpha_2 + \\alpha_3) - 2\\alpha_1 = (2,3,4,5)^T - (0,2,4,6)^T = (2,1,0,-1)^T \\neq 0$。',
        '特解直接取 $\\alpha_1$，通解为 $x = (0,1,2,3)^T + c(2,1,0,-1)^T\\;(c\\in\\mathbb{R})$。',
      ],
      warning: '千万检查用来当基础解系的向量**不是零向量**，且当 $s\\ge 2$ 时需要检查所造出的 $s$ 个导出组解线性无关！',
    },
  ],
  flashcards: [
    {
      id: 'la-fc-3-1',
      category: '核心规律',
      frontTitle: '向量组“加长、截短”与相关性的口诀？',
      frontBody: '把线性无关向量组每个向量增加若干分量（加长），或把线性相关向量组截去若干分量（截短），相关性怎么变？',
      backTitle: '无关加长仍无关，相关截短仍相关',
      backBody: '高维线性方程组无非零解，再加方程（加长）当然仍无非零解；若原来有非零解，删去几个方程（截短）该非零解依然满足！',
      mnemonic: '口诀：无关越加越无关，相关越截越相关。',
    },
    {
      id: 'la-fc-3-2',
      category: '核心规律',
      frontTitle: '“整体与部分”的相关性推导？',
      frontBody: '部分组与整体组之间谁推谁？',
      backTitle: '部分相关 $\\implies$ 整体相关；整体无关 $\\implies$ 部分无关',
      backBody: '只要部分向量就能拼出零向量，其余向量系数全取 $0$ 就能让整体拼出零向量。逆否命题即整体无关推部分无关。',
      mnemonic: '口诀：一颗老鼠屎坏一锅粥（部分相关整体相关）。',
    },
    {
      id: 'la-fc-3-3',
      category: '高频考点',
      frontTitle: '$\\alpha_1,\\dots,\\alpha_m$ 线性无关但加 $\\beta$ 后线性相关，推出什么？',
      frontBody: '这一经典定理给出的结论是什么？',
      backTitle: '$\\beta$ 可由 $\\alpha_1,\\dots,\\alpha_m$ **唯一**线性表示',
      backBody: '因为相关存在不全为零系数 $k_1\\alpha_1+\\dots+k_m\\alpha_m+k\\beta=0$，若 $k=0$ 则违背 $\\alpha_1,\\dots,\\alpha_m$ 无关，故 $k\\neq 0$ 可解出 $\\beta$；再由 $\\alpha$ 无关知表示唯一。',
      mnemonic: '口诀：原组无关加一相关，新客必被唯一表出。',
    },
    {
      id: 'la-fc-3-4',
      category: '重要结论',
      frontTitle: '三个无关向量的经典组合 $\\alpha_1+\\alpha_2, \\alpha_2+\\alpha_3, \\alpha_3\\pm\\alpha_1$？',
      frontBody: '哪一组线性无关，哪一组线性相关？',
      backTitle: '全加号（$+\\alpha_1$）无关，有一个减号（$-\\alpha_1$）相关！',
      backBody: '矩阵行列式分别为 $\\begin{vmatrix} 1&0&1\\\\1&1&0\\\\0&1&1 \\end{vmatrix} = 2 \\neq 0$（无关）和 $\\begin{vmatrix} 1&0&-1\\\\1&1&0\\\\0&1&1 \\end{vmatrix} = 0$（相关，因为前两项相减等于第三项的相反数）。',
      mnemonic: '口诀：奇数个全加号无关（行列式为 $2$），偶数个全加号相关（行列式为 $0$）！',
    },
    {
      id: 'la-fc-3-5',
      category: '易错辨析',
      frontTitle: '若 $\\alpha_1, \\alpha_2, \\alpha_3$ 两两线性无关，整体一定线性无关吗？',
      frontBody: '判断该命题真假并给出反例。',
      backTitle: '错误！两两无关推不出整体无关',
      backBody: '经典反例：$\\alpha_1 = (1,0)^T, \\alpha_2 = (0,1)^T, \\alpha_3 = (1,1)^T$，任意两个不成比例故两两无关，但 $\\alpha_1 + \\alpha_2 - \\alpha_3 = 0$，整体线性相关。',
      mnemonic: '口诀：平面三向量不共线，两两无关仍共面。',
    },
    {
      id: 'la-fc-3-6',
      category: '核心定理',
      frontTitle: '齐次线性方程组基础解系包含几个向量？',
      frontBody: '设 $A$ 为 $m\\times n$ 矩阵，写出 $Ax=0$ 基础解系中向量的个数及有非零解的条件。',
      backTitle: '个数为 $n - R(A)$；有非零解 $\\iff R(A) < n$',
      backBody: '特别地，当方程个数少于未知数个数（$m < n$）时，必有 $R(A) \\le m < n$，因此齐次方程组**必有非零解**！',
      mnemonic: '口诀：少方程多未知，齐次必有非零解。',
    },
    {
      id: 'la-fc-3-7',
      category: '核心公式',
      frontTitle: '非齐次方程组多个解的线性组合规律？',
      frontBody: '设 $\\eta_1, \\dots, \\eta_s$ 都是 $Ax=b$ 的解，什么时候 $\\sum_{i=1}^s k_i \\eta_i$ 是 $Ax=0$ 的解？什么时候是 $Ax=b$ 的解？',
      backTitle: '系数和为 $0$ 是齐次解；系数和为 $1$ 是非齐次解',
      backBody: '因为 $A\\left(\\sum k_i \\eta_i\\right) = \\sum k_i (A\\eta_i) = \\left(\\sum k_i\\right) b$。',
      mnemonic: '口诀：和为零归齐次，和为一留原组。',
    },
    {
      id: 'la-fc-3-8',
      category: '易错辨析',
      frontTitle: '导出组 $Ax=0$ 与原方程 $Ax=b$ 解的推导方向？',
      frontBody: '判断：① $Ax=0$ 仅零解 $\\implies Ax=b$ 唯一解？② $Ax=b$ 无穷多解 $\\implies Ax=0$ 有非零解？',
      backTitle: '① 错（可能无解）！② 对！',
      backBody: '$Ax=0$ 仅零解说明 $R(A)=n$，此时若 $R(\\bar{A})=n+1$ 则 $Ax=b$ 无解。而若 $Ax=b$ 有无穷多解，则 $R(A)=R(\\bar{A})<n$，故 $Ax=0$ 必有非零解。',
      mnemonic: '口诀：先有解再谈唯一，无穷多解必导出非零。',
    },
    {
      id: 'la-fc-3-9',
      category: '解题套路',
      frontTitle: '如何用行最简形求列向量组的极大无关组？',
      frontBody: '变换过程中允许使用初等列变换吗？',
      backTitle: '只能用初等行变换，绝对禁止列变换！',
      backBody: '初等行变换等价于左乘可逆阵 $P$，保持各列之间的线性组合关系不变；若做列变换则会破坏原向量的线性表出系数。',
      mnemonic: '口诀：列向量组求关系，只做行变不动列。',
    },
    {
      id: 'la-fc-3-10',
      category: '核心定理',
      frontTitle: '两向量组等价的充要条件？',
      frontBody: '只有 $R(\\text{I}) = R(\\text{II})$ 能推出两向量组等价吗？',
      backTitle: '不能！还需 $R(\\text{I}) = R(\\text{II}) = R(\\text{I}, \\text{II})$',
      backBody: '例如 $e_1=(1,0,0)^T$ 和 $e_2=(0,1,0)^T$ 秩均为 $1$，但互不能线性表出，故不等价。只有三秩相等（或一可由另一表出且秩相等）才等价。',
      mnemonic: '口诀：三秩相等才等价（同空间同维度）。',
    },
  ],
  quests: [
    {
      id: 'la-q-3-1',
      levelNumber: 1,
      title: '线性相关直觉关',
      subtitle: '相关性定义、加长截短与衍生向量组',
      difficulty: '入门',
      description: '秒杀线性相关性概念辨析与经典衍生向量组选择题。',
      badgeColor: 'emerald',
      questions: [
        {
          id: 'la-q-3-1-1',
          prompt: '设向量组 $\\alpha_1, \\alpha_2, \\alpha_3$ 线性无关，则下列向量组中**线性无关**的是：',
          options: [
            '$\\alpha_1+\\alpha_2,\\; \\alpha_2+\\alpha_3,\\; \\alpha_3-\\alpha_1$',
            '$\\alpha_1+\\alpha_2,\\; \\alpha_2+\\alpha_3,\\; \\alpha_1+2\\alpha_2+\\alpha_3$',
            '$\\alpha_1+2\\alpha_2,\\; 2\\alpha_2+3\\alpha_3,\\; 3\\alpha_3+\\alpha_1$',
            '$\\alpha_1-\\alpha_2,\\; \\alpha_2-\\alpha_3,\\; \\alpha_3-\\alpha_1$',
          ],
          correctIndex: 2,
          explanation:
            '武大 21-22 期末原题！计算 C 的过渡矩阵行列式 $\\begin{vmatrix} 1&0&1\\\\2&2&0\\\\0&3&3 \\end{vmatrix} = 6 + 6 = 12 \\neq 0$，故线性无关；其余三项行列式均为 $0$。',
          keyPoint: '衍生向量组过渡矩阵行列式判定',
        },
        {
          id: 'la-q-3-1-2',
          prompt: '设有 $5$ 个 $4$ 维列向量 $\\alpha_1, \\alpha_2, \\alpha_3, \\alpha_4, \\alpha_5$，则该向量组：',
          options: [
            '一定线性相关',
            '一定线性无关',
            '秩一定等于 $4$',
            '任意 $4$ 个都线性无关',
          ],
          correctIndex: 0,
          explanation: '向量个数 $m=5$ 大于向量维数 $n=4$，由秩 $R \\le 4 < 5$ 知必线性相关。',
          keyPoint: '个数大于维数必线性相关',
        },
        {
          id: 'la-q-3-1-3',
          prompt: '若向量组 $\\alpha_1, \\alpha_2, \\alpha_3$ 线性无关，且向量组 $\\alpha_1, \\alpha_2, \\alpha_3, \\beta$ 线性相关，则必有：',
          options: [
            '$\\beta = 0$',
            '$\\beta$ 可由 $\\alpha_1, \\alpha_2, \\alpha_3$ 唯一线性表示',
            '$\\alpha_1$ 必可由 $\\alpha_2, \\alpha_3, \\beta$ 线性表示',
            '$\\beta$ 与 $\\alpha_1$ 线性相关',
          ],
          correctIndex: 1,
          explanation: '核心定理：原组无关加一向量后相关，则新向量必可由原组唯一线性表出。',
          keyPoint: '线性表出唯一性定理',
        },
        {
          id: 'la-q-3-1-4',
          prompt: '将线性无关向量组 $\\alpha_1, \\alpha_2, \\alpha_3$ 的每个向量末尾都添上一个分量 $0$ 得到新向量组 $\\beta_1, \\beta_2, \\beta_3$，则新向量组：',
          options: ['仍线性无关', '一定线性相关', '相关性可能改变', '秩减少 $1$'],
          correctIndex: 0,
          explanation: '无关组加长（增加分量）后仍然线性无关，且秩保持不变。',
          keyPoint: '无关组加长保无关',
        },
      ],
    },
    {
      id: 'la-q-3-2',
      levelNumber: 2,
      title: '方程组解结构关',
      subtitle: '导出组关系、基础解系与解的线性组合',
      difficulty: '进阶',
      description: '掌握齐次与非齐次方程组解的完整逻辑链条。',
      badgeColor: 'amber',
      questions: [
        {
          id: 'la-q-3-2-1',
          prompt: '设 $A$ 是 $m\\times n$ 矩阵，$Ax=0$ 是非齐次线性方程组 $Ax=b$ 的导出组，则下列结论**正确**的是：',
          options: [
            '当 $Ax=0$ 仅有零解时，$Ax=b$ 有唯一解',
            '当 $Ax=0$ 有非零解时，$Ax=b$ 有无穷多解',
            '当 $Ax=b$ 有无穷多解时，$Ax=0$ 仅有零解',
            '当 $Ax=b$ 有无穷多解时，$Ax=0$ 有非零解',
          ],
          correctIndex: 3,
          explanation: '武大 21-22 期末真题！$Ax=b$ 有无穷多解等价于 $R(A)=R(\\bar{A})<n$，从而 $R(A)<n$，必有 $Ax=0$ 存在非零解。A、B 均忽略了 $Ax=b$ 可能无解。',
          keyPoint: '非齐次与导出组解的关系',
        },
        {
          id: 'la-q-3-2-2',
          prompt: '已知 $\\alpha_1, \\alpha_2, \\alpha_3$ 是 $Ax=b$ 的三个不同解，则下列向量 $\\alpha_1-\\alpha_2$、$\\alpha_1+\\alpha_2-2\\alpha_3$、$2(\\alpha_1-\\alpha_2)$、$3\\alpha_1-2\\alpha_2+\\alpha_3$ 中是 $Ax=0$ 的解的有几个？',
          options: ['$4$ 个', '$3$ 个', '$2$ 个', '$1$ 个'],
          correctIndex: 1,
          explanation: '武大 20-21 期末真题！检验系数和是否为 $0$：前三个系数和分别为 $1-1=0$、$1+1-2=0$、$2-2=0$，均为导出组解；第四个系数和为 $3-2+1=2\\neq 0$，不是导出组解。共 $3$ 个。',
          keyPoint: '非齐次解的线性组合判据',
        },
        {
          id: 'la-q-3-2-3',
          prompt: '设 $A$ 为 $4\\times 5$ 矩阵且 $R(A) = 3$，若 $\\eta_1, \\eta_2$ 是 $Ax=b$ 的两个不同解，则 $Ax=b$ 的通解中含有的任意常数个数为：',
          options: ['$1$', '$2$', '$3$', '$4$'],
          correctIndex: 1,
          explanation: '未知数个数 $n=5$，秩 $r=3$，故导出组基础解系维数为 $n - r = 5 - 3 = 2$，通解含 $2$ 个任意常数。',
          keyPoint: '基础解系维数 $n - R(A)$',
        },
        {
          id: 'la-q-3-2-4',
          prompt: '已知 $4$ 元非齐次方程组 $Ax=b$ 的系数矩阵秩为 $3$，$\\alpha_1=(1,0,1,0)^T$ 与 $\\alpha_2=(2,1,1,1)^T$ 是它的两个解，则其通解为：',
          options: [
            '$(1,0,1,0)^T + c(1,1,0,1)^T$',
            '$(1,0,1,0)^T + c(3,1,2,1)^T$',
            '$c(1,0,1,0)^T + (1,1,0,1)^T$',
            '$(1,1,0,1)^T + c(1,0,1,0)^T$',
          ],
          correctIndex: 0,
          explanation: '导出组基础解系有 $4-3=1$ 个向量，取 $\\xi = \\alpha_2 - \\alpha_1 = (1,1,0,1)^T \\neq 0$，特解取 $\\alpha_1$，故通解为 $(1,0,1,0)^T + c(1,1,0,1)^T$。',
          keyPoint: '已知两特解求通解',
        },
      ],
    },
    {
      id: 'la-q-3-3',
      levelNumber: 3,
      title: '含参与秩综合 Boss 关',
      subtitle: '含参线性方程组、公共解与同解判定',
      difficulty: 'Boss',
      description: '攻克含参方程组分类讨论与抽象解空间难题。',
      badgeColor: 'rose',
      questions: [
        {
          id: 'la-q-3-3-1',
          prompt: '线性方程组 $\\begin{cases} x_1 + x_2 + x_3 = 1 \\\\ x_1 + 2x_2 + ax_3 = 2 \\\\ x_1 + 4x_2 + a^2 x_3 = 4 \\end{cases}$ 无解的充要条件是：',
          options: ['$a = 2$', '$a = 1$', '$a = 1$ 或 $a = 2$', '$a \\neq 1$ 且 $a \\neq 2$'],
          correctIndex: 1,
          explanation: '系数行列式为范德蒙德行列式 $(2-1)(a-1)(a-2)$。当 $a=2$ 时增广阵第 $2,3$ 列与右端全对应成比例（第 $3$ 列与右端相等），$R(A)=R(\\bar{A})=2$ 有无穷多解；当 $a=1$ 时第 $1,3$ 列相同，行化简出现 $0 = 1$，故无解！',
          keyPoint: '含参方程组无解条件',
        },
        {
          id: 'la-q-3-3-2',
          prompt: '设 $A$ 为 $n$ 阶方阵，$B$ 为 $n\\times 2$ 矩阵且列线性无关，若 $AB = O$，则 $R(A)$ 最大可能为：',
          options: ['$n$', '$n - 1$', '$n - 2$', '$2$'],
          correctIndex: 2,
          explanation: '由 $AB=O$ 得 $R(A)+R(B)\\le n$；因 $B$ 的 $2$ 列线性无关故 $R(B)=2$，从而 $R(A) \\le n - 2$。',
          keyPoint: '零乘积秩不等式与解空间',
        },
        {
          id: 'la-q-3-3-3',
          prompt: '已知齐次方程组 $Ax=0$ 的基础解系为 $\\xi_1=(1,0,1,0)^T, \\xi_2=(0,1,0,1)^T$，若 $x$ 同时满足 $x_1 + x_2 = 0$，则公共解空间的维数是：',
          options: ['$0$', '$1$', '$2$', '$3$'],
          correctIndex: 1,
          explanation: '将 $x = k_1\\xi_1 + k_2\\xi_2 = (k_1, k_2, k_1, k_2)^T$ 代入 $x_1 + x_2 = 0$ 得 $k_1 + k_2 = 0 \\implies k_2 = -k_1$，公共解为 $k_1(1,-1,1,-1)^T$，维数为 $1$。',
          keyPoint: '代入通解求公共解',
        },
        {
          id: 'la-q-3-3-4',
          prompt: '设 $A$ 为 $m\\times n$ 矩阵，则非齐次线性方程组 $Ax = b$ 对**任意** $m$ 维列向量 $b$ 都有解的充要条件是：',
          options: ['$R(A) = m$', '$R(A) = n$', '$m = n$', '$A$ 的列向量组线性无关'],
          correctIndex: 0,
          explanation: '对任意 $b\\in \\mathbb{R}^m$ 均有 $R(A) = R(A, b) \\le m$，当且仅当 $R(A) = m$（即 $A$ 行满秩，其列向量组张成整个 $\\mathbb{R}^m$）。',
          keyPoint: '行满秩与任意右端有解的等价性',
        },
      ],
    },
  ],
}
