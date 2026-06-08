export interface Checklist {
  strongHook: boolean
  noCopyFeeling: boolean
  noTypos: boolean
  saveWorthy: boolean
  naturalPromotion: boolean
}

export interface Analytics {
  impressions: number
  likes: number
  saves: number
  comments: number
  clicks: number
  salesMemo: string
}

export type Category =
  | 'スキンケア'
  | '小顔'
  | 'ダイエット'
  | 'ヘアケア'
  | 'メイク'
  | '美容習慣'
  | 'その他'

export type Status =
  | 'ネタ'
  | '下書き中'
  | '確認待ち'
  | '予約済み'
  | '投稿済み'
  | 'ボツ'

export type Assignee = '自分' | '相方'

export interface PostIdea {
  id: string
  title: string
  category: Category
  originalPost: string
  sourceUrl: string
  memo: string
  targetAudience: string
  scheduledDate: string
  scheduledTime: string
  assignee: Assignee
  status: Status
  isPosted: boolean
  imageMemo: string
  checklist: Checklist
  analytics: Analytics
  createdAt: string
  updatedAt: string
}

export type SortOrder = 'newest' | 'scheduled'

export interface FilterState {
  category: Category | 'all'
  assignee: Assignee | 'all'
  status: Status | 'all'
  search: string
  sort: SortOrder
}
