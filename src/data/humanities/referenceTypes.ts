/**
 * 「优先参考资料」通用数据结构。
 *
 * 军理与习概的参考资料统一使用这套块类型渲染：
 * 段落、条目、题目、材料、参考答案、表格、记忆钩子和子标题。
 */
export type ReferenceBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'item'; text: string }
  | { kind: 'question'; text: string }
  | { kind: 'material'; label: string; text: string }
  | { kind: 'answers'; items: string[]; label?: string; bulleted?: boolean }
  | { kind: 'hook'; label?: string; text: string }
  | { kind: 'subheading'; text: string }
  | {
      kind: 'table'
      caption?: string
      headers: string[]
      rows: string[][]
      total?: [string, string]
      imagePath?: string
      imageAlt?: string
    }

export interface ReferenceSection {
  id: string
  heading: string
  blocks: ReferenceBlock[]
}

export interface ReferenceDoc {
  id: string
  badge: string
  title: string
  shortTitle: string
  subtitle: string
  summary: string
  fileName: string
  filePath: string
  intro: string[]
  sections: ReferenceSection[]
}
