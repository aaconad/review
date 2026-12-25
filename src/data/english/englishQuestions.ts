import type { EnglishChapterMeta, EnglishQuestion } from '../../types/learning'
import { QUESTIONS_PART_1 } from './questionsPart1'
import { QUESTIONS_PART_2 } from './questionsPart2'
import { CET4_LISTENING_QUESTIONS } from './questionsCet4'

/**
 * 大学英语（大一上慢班期末 + 历年 CET-4）7 大题型章节元数据
 * 分值权重严格对应《大学交际英语3》期末考试说明与全国 CET-4 考纲
 */
export const ENGLISH_CHAPTERS: EnglishChapterMeta[] = [
  {
    id: 'vocab',
    code: 'Module 01',
    title: '词汇与同义替换',
    subtitle: '慢班 Quiz 原词、四级高频形近辨析与阅读同义改写',
    examWeight: '贯穿全卷 100% 基础核心',
    strategyTips: [
      '熟记慢班综合教程 Unit 1–4 & Unit 6 课后高频搭配与 Quiz 易混词根（如 -pel / -serve / re- 前缀家族）。',
      '阅读理解 80% 正确答案来自原文核心动词与形容词的同义替换（如 curb = cut down on、mitigate = ease）。',
      '遇到熟词僻义（如 compromise 危及、yield 产生、cushion 缓冲）务必结合句中语境与生词本卡片反复强化。',
    ],
  },
  {
    id: 'cloze',
    code: 'Module 02',
    title: '选词填空与完形',
    subtitle: '15 选 10 词性秒判、固定搭配与微语篇逻辑推理',
    examWeight: '期末阅读 Section A (5%) · 四级 5%',
    strategyTips: [
      '第一步先标词库 15 个词的词性（n. / v.原形 / v.-ing / v.-ed / adj. / adv.），把每空候选瞬间压缩到 2–3 个。',
      '重点捕捉高频结构信号：the + adj. + [n.] + of、情态动词 + [v.原形]、副词修饰形容词/动词。',
      '每选定一个词及时划掉，遇到难题先跳过，利用“剩余词性排除法”大幅提升正确率。',
    ],
  },
  {
    id: 'reading',
    code: 'Module 03',
    title: '仔细阅读与信息匹配',
    subtitle: '长篇信息定位、细节同替、态度推断与主旨隐喻',
    examWeight: '期末阅读 Section B & C (30%) · 四级 30%',
    strategyTips: [
      '信息匹配（10 题）先划题干独特专有名词/数字/核心实词，再扫读段落首尾句与转折句，切忌通篇精读。',
      '仔细阅读严格遵循“题文同序”，定位句里的 but / yet / however 之后与破折号解释处是最高频出题点。',
      '排除绝对化干扰项（only / always / never / completely），优先选与原文语义同义转述、语气客观的选项。',
    ],
  },
  {
    id: 'grammar',
    code: 'Module 04',
    title: '核心语法与长难句改错',
    subtitle: '三大从句、非谓语动词、虚拟倒装、强调与主谓一致',
    examWeight: '读写译提分基石 · 长难句拆解核心',
    strategyTips: [
      '阅读长难句先找“主句谓语”：把双逗号同位语、介词短语、V-ed 后置定语括起来，主干立刻清晰。',
      '翻译与写作重点避开四大丢分坑：英语不双连（Although 不配 but）、date back to / consist of 无被动、介词 to + doing、主谓就远原则。',
      '熟练掌握 Under no circumstances / Only + 状语 / Not only 三大倒装与 It is high time 虚拟句，让作文与翻译质感跃升。',
    ],
  },
  {
    id: 'translation',
    code: 'Module 05',
    title: '慢班课后与四级汉译英',
    subtitle: '教材 Unit 1–6 原篇精译、流行病考纲样题与四级高频主题',
    examWeight: '期末 Part III (15%) · 四级 15%',
    strategyTips: [
      '慢班期末翻译直接取材综合教程单元主题与课后练习，务必背熟 Unit 1 节俭理财、Unit 2 阅读小说、Unit 3 改革开放衣着、Unit 4 AI智慧城市、Unit 6 敦煌丝路核心词块。',
      '遇到“近年来 / 40多年来”优先用现在完成时（has undergone / has maintained / have witnessed）。',
      '汉语长流水句要学会用“主句 + 分词结果状语 / 非限制性定从 which / With 介词短语”升级成地道英文复合句。',
    ],
  },
  {
    id: 'listening_writing',
    code: 'Module 06',
    title: '听力高频场景与高分写作',
    subtitle: '慢班补充听力新闻对话精析 + 往年作文 6 大命题三段式演练',
    examWeight: '期末听力 35% + 写作 15% = 50% 半壁江山',
    strategyTips: [
      '期末听力教材内约占 20 分（视听说4 + 补充听力文稿24），教材外 15 分，且只放一遍：务必利用 Directions 时间预读选项划出差异动词和名词。',
      '新闻听力抓首句主旨，长对话紧盯转折词（but / however / rather than）与建议句型（might want to / why not）。',
      '命题作文（≥120–150词）坚持“三段论”：亮眼开篇（With / As is acknowledged）→ 辩证或平行双论点 → 举措+倒装/虚拟金句收尾。',
    ],
  },
  {
    id: 'listening_cet4',
    code: 'Module 07',
    title: 'CET-4 历年真题听力',
    subtitle: '2024年12月 / 2024年6月两套真题 · 原音录音 · 50 题',
    examWeight: '四级听力 35% · 全真考场模式',
    strategyTips: [
      '真题原音按考场顺序播放：Section A 短篇新闻 7 题、Section B 长对话 8 题、Section C 听力篇章 10 题。',
      '录音只放一遍：先利用 Directions 时间划出选项差异关键词，再抓首句主旨、转折词、最高级、数字与因果信号。',
      '做完后对照原文精听，整理“同义替换”和“排除项”，比盲目刷十套题更提分。',
    ],
  },
]

/**
 * 全部 7 大题型 272 道题库汇总（合并 Part 1、Part 2 与 50 道 CET-4 真题听力）
 */
export const ALL_ENGLISH_QUESTIONS: EnglishQuestion[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...CET4_LISTENING_QUESTIONS,
]
