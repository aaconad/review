export interface SubjectInfo {
  id: string
  name: string
  shortName: string
  subtitle: string
  textbook: string
  status: 'ready' | 'coming'
  accent: 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose'
  formulaTex?: string
  codeBadge?: string
  defaultExamDate: string
  modules: string[]
}

export interface StudyTask {
  id: string
  title: string
  subject: string
  done: boolean
}

export const SUBJECTS_LIST: SubjectInfo[] = [
  {
    id: 'calculus',
    name: '高等数学 B（上）',
    shortName: '高数 B 上',
    subtitle: '第 1 章「极限与连续」已上线：交互可视化 + 闯关 + 18 道武大历年真题',
    textbook: '齐民友·第二版（上册）',
    status: 'ready',
    accent: 'blue',
    formulaTex: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1,\\quad \\lim_{n \\to \\infty}\\left(1+\\frac{1}{n}\\right)^n = e',
    defaultExamDate: '2027-01-08',
    modules: ['视觉探索馆', '必备知识点', '6 大解题技巧', '20 张速记闪卡', '4 关闯关', '18 道分级真题'],
  },
  {
    id: 'linalg',
    name: '线性代数 A',
    shortName: '线代 A',
    subtitle: '行列式计算、矩阵初等变换、向量组线性相关性与特征值对角化',
    textbook: '大一上期末重点科目',
    status: 'coming',
    accent: 'indigo',
    formulaTex: '|A - \\lambda E| = 0, \\qquad P^{-1}AP = \\Lambda',
    defaultExamDate: '2027-01-11',
    modules: ['矩阵变换可视化', '行列式降阶技巧', '线性方程组解结构', '历年真题精选'],
  },
  {
    id: 'prob',
    name: '概率论 A',
    shortName: '概率论 A',
    subtitle: '条件概率与贝叶斯、常见分布图谱、数字特征与中心极限定理',
    textbook: '大一上期末重点科目',
    status: 'coming',
    accent: 'emerald',
    formulaTex: 'P(A\\mid B) = \\frac{P(B\\mid A)P(A)}{P(B)}, \\quad X \\sim N(\\mu, \\sigma^2)',
    defaultExamDate: '2027-01-13',
    modules: ['分布密度动态图', '贝叶斯树状直观', '期望方差速查表', '高频计算题库'],
  },
  {
    id: 'clang',
    name: 'C 语言程序设计',
    shortName: 'C 语言',
    subtitle: '指针与数组内存模型、函数递归、结构体链表与常见代码改错',
    textbook: '大一上期末上机/笔试',
    status: 'coming',
    accent: 'amber',
    codeBadge: 'int *p = &a[0];  // 指针与内存可视化',
    defaultExamDate: '2027-01-06',
    modules: ['指针内存动态图', '运算符优先级速记', '递归调用栈演示', '期末读程与编程题'],
  },
  {
    id: 'english',
    name: '大学英语（大一上）',
    shortName: '大学英语',
    subtitle: '核心高频词闪卡、长难句拆分、听力精练与期末作文万能框架',
    textbook: '大一上英语期末',
    status: 'coming',
    accent: 'rose',
    codeBadge: 'Vocab · Reading · Translation · Writing',
    defaultExamDate: '2027-01-05',
    modules: ['高频词 3D 闪卡', '翻译热点词库', '作文高分模板', '真题模拟自测'],
  },
]

export const DEFAULT_STUDY_TASKS: StudyTask[] = [
  { id: 't-1', title: '体验高数 1.2–1.3 节 ε-δ 与夹逼准则交互实验', subject: '高数 B 上', done: false },
  { id: 't-2', title: '背熟期末必背 12 条等价无穷小黄金速查表', subject: '高数 B 上', done: false },
  { id: 't-3', title: '通关高数第 1 章「概念迷雾谷」与「未定式熔炉」', subject: '高数 B 上', done: false },
  { id: 't-4', title: '独立刷完真题刷题馆「基础夯实」6 道武大原题', subject: '高数 B 上', done: false },
  { id: 't-5', title: '整理线代 A 与 C 语言重点错题清单', subject: '综合计划', done: false },
]
