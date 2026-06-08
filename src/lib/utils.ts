import { PostIdea, Status, Category } from '@/types'

export function generateId(): string {
  return `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export const STATUS_COLORS: Record<Status, string> = {
  'ネタ': 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
  '下書き中': 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  '確認待ち': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
  '予約済み': 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
  '投稿済み': 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  'ボツ': 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300',
}

export const CATEGORY_COLORS: Record<Category, string> = {
  'スキンケア': 'bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300',
  '小顔': 'bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300',
  'ダイエット': 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
  'ヘアケア': 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300',
  'メイク': 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900 dark:text-fuchsia-300',
  '美容習慣': 'bg-violet-100 text-violet-700 dark:bg-violet-900 dark:text-violet-300',
  'その他': 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
}

export const CATEGORY_EMOJIS: Record<Category, string> = {
  'スキンケア': '✨',
  '小顔': '💆',
  'ダイエット': '🥗',
  'ヘアケア': '💇',
  'メイク': '💄',
  '美容習慣': '🌸',
  'その他': '📝',
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return `${date.getMonth() + 1}/${date.getDate()}`
}

export function formatDateTime(dateStr: string, timeStr: string): string {
  if (!dateStr) return '未設定'
  const date = formatDate(dateStr)
  return timeStr ? `${date} ${timeStr}` : date
}

export function isToday(dateStr: string): boolean {
  if (!dateStr) return false
  const today = new Date()
  const date = new Date(dateStr)
  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  )
}

export function getTodayPosts(posts: PostIdea[]): PostIdea[] {
  return posts.filter((p) => isToday(p.scheduledDate) && !p.isPosted)
}

export function getUnpostedCount(posts: PostIdea[]): number {
  return posts.filter((p) => !p.isPosted && p.status !== 'ボツ').length
}

export function generatePrompt(post: PostIdea): string {
  return `以下のバズ投稿を参考にして、美容ジャンルのThreads投稿に作り替えてください。

条件：
- パクリにならないように構成と表現を変える
- 最初の1文で続きを読みたくなるようにする
- 読者は美容初心者
- 短文で読みやすくする
- 保存したくなる締め方にする
- 誇大表現を避ける
- 自然に商品訴求を入れる

参考投稿：
${post.originalPost || '（未入力）'}

自分用メモ：
${post.memo || '（未入力）'}

狙うターゲット：
${post.targetAudience || '（未入力）'}`
}

export function sortPosts(posts: PostIdea[], sort: 'newest' | 'scheduled'): PostIdea[] {
  return [...posts].sort((a, b) => {
    if (sort === 'newest') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    }
    // scheduled: posts with dates first, then by date ascending
    if (!a.scheduledDate && !b.scheduledDate) return 0
    if (!a.scheduledDate) return 1
    if (!b.scheduledDate) return -1
    const dateCompare = a.scheduledDate.localeCompare(b.scheduledDate)
    if (dateCompare !== 0) return dateCompare
    return (a.scheduledTime || '').localeCompare(b.scheduledTime || '')
  })
}
