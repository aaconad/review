export interface SubjectInfo {
  id: 'python' | 'english' | 'calculus' | 'xigai' | 'military' | 'linalg'
  name: string
  shortName: string
  subtitle: string
  textbook: string
  status: 'ready' | 'plan'
  accent: 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'slate'
  formulaTex?: string
  codeBadge?: string
  defaultExamDate: string
  examTime: string
  modules: string[]
}

export interface StudyTask {
  id: string
  title: string
  subject: string
  done: boolean
}

// 严格按真实考试时间顺序排列：仅保留需要考的 6 门学科
export const SUBJECTS_LIST: SubjectInfo[] = [
  {
    id: 'python',
    name: 'Python 数据结构与程序设计',
    shortName: 'Python',
    subtitle: '全 6 章完整上线（首场考试冲刺）：切片内存/递归树/栈队列/二叉树/图论/排序交互实验室 + 212 道分级题库',
    textbook: '2026.12.26 08:30 首场开考',
    status: 'ready',
    accent: 'amber',
    codeBadge: '6 章算法可视化 · 212 道读程/算法题 + 72 闯关题',
    defaultExamDate: '2026-12-26',
    examTime: '08:30',
    modules: ['6 大算法可视化', '必备知识点', '代码解题模板', '60 张速记卡', '18 关闯关', '212 题实战库'],
  },
  {
    id: 'english',
    name: '大学英语（大一上）',
    shortName: '大学英语',
    subtitle: '慢班期末 + 四级全 7 大题型：15 题 AI 听力 + 50 道 CET-4 真题原音听力、万词日常/四六级离线词典、四六级高亮、生词本与长难句解剖',
    textbook: '大一上慢班期末 & 四级真题',
    status: 'ready',
    accent: 'rose',
    codeBadge: '50 道四级真题原音 · 万词日常/四六级高亮 · 272 题库',
    defaultExamDate: '2027-01-04',
    examTime: '08:30',
    modules: ['AI + 真题四级听力', '万词查词/四六级高亮', '长难句色块解剖', '句法积累', '272 题实战库'],
  },
  {
    id: 'calculus',
    name: '高等数学 B（上）',
    shortName: '高数 B 上',
    subtitle: '齐民友第二版全 7 章完整上线：每章交互式可视化实验室 + 闯关 + 220+ 武大真题/习题',
    textbook: '齐民友·第二版（上册）全 7 章',
    status: 'ready',
    accent: 'blue',
    formulaTex: '\\int_a^b f(x)\\,\\mathrm{d}x = F(b) - F(a), \\quad \\lim_{x\\to 0}\\frac{\\sin x}{x} = 1',
    defaultExamDate: '2027-01-06',
    examTime: '14:30',
    modules: ['全 7 章视觉实验', '必备知识地图', '高频解题技巧', '速记闪卡', '章节闯关', '220+ 真题库'],
  },
  {
    id: 'xigai',
    name: '习近平新时代中国特色社会主义思想概论',
    shortName: '习概',
    subtitle: '优先收录《思考题背诵要点》（32 题要点与记忆钩子）和《习概期末复习》清单；全量收录 247 道期末选择题（单选 160 / 多选 87），并保留简答/材料/论述三大主观题框架',
    textbook: '2027.01.08 08:30 开考 · 优先资料 + 247 选择题',
    status: 'ready',
    accent: 'slate',
    codeBadge: '优先资料 2 份 · 247 选择题库 · 10 大专题挖空 · 16 闪卡 · 20 道主观题',
    defaultExamDate: '2027-01-08',
    examTime: '08:30',
    modules: ['思考题背诵要点', '247 选择题库', '简答32分(4×8)', '材料36分(2×18)'],
  },
  {
    id: 'military',
    name: '军事理论',
    shortName: '军理',
    subtitle: '优先收录《武汉大学在校生参军入伍成长空间》与《2026年下半年军事理论复习思考题2》（含 6 组材料题参考答案）全文；配套 OpenWHU 5 大专题挖空、16 张闪卡、24 道自测与 18 道真题框架',
    textbook: '2027.01.11 08:30 开考 · OpenWHU 真题 + 优先资料',
    status: 'ready',
    accent: 'emerald',
    codeBadge: '优先资料 2 份 · OpenWHU 5 专题 · 24 选择 · 18 简答材料论述',
    defaultExamDate: '2027-01-11',
    examTime: '08:30',
    modules: ['优先参考资料 2 份', 'OpenWHU 真题库', '关键词挖空背诵', '24 道高频自测'],
  },
  {
    id: 'linalg',
    name: '线性代数 A',
    shortName: '线代 A',
    subtitle: '胡新启·杨志坚教材全 5 章完整上线：矩阵变换/特征值可视化 + 210+ 武大历年真题',
    textbook: '胡新启·杨志坚 全 5 章',
    status: 'ready',
    accent: 'indigo',
    formulaTex: '|A - \\lambda E| = 0, \\qquad P^{-1}AP = \\Lambda, \\qquad r(A) + n - r(A) = n',
    defaultExamDate: '2027-01-13',
    examTime: '14:30',
    modules: ['全 5 章几何视觉实验', '矩阵/向量知识图谱', '解题必杀技', '速记闪卡', '章节闯关', '210+ 真题库'],
  },
]

export const DEFAULT_STUDY_TASKS: StudyTask[] = [
  { id: 't-1', title: '冲刺 12.26 首考：完成 Python 函数、字典与文件读写刷题', subject: 'Python', done: false },
  { id: 't-2', title: '英语：用快捷查词背完 30 个四级高频词并精读 3 个长难句', subject: '大学英语', done: false },
  { id: 't-3', title: '高数：玩转第 3 章中值定理与泰勒展开交互实验室，刷 15 道真题', subject: '高数 B 上', done: false },
  { id: 't-4', title: '线代：掌握第 2 章伴随矩阵与初等变换，刷完行列式基础题', subject: '线代 A', done: false },
  { id: 't-5', title: '习概 & 军理：整理核心概念速记提纲，每日早晚各背 20 分钟', subject: '习概', done: false },
]
