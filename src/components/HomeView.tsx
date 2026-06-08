'use client'

import { PostIdea, FilterState } from '@/types'
import { sortPosts, getTodayPosts, getUnpostedCount, CATEGORY_EMOJIS, formatDateTime, STATUS_COLORS } from '@/lib/utils'
import PostCard from './PostCard'
import FilterBar from './FilterBar'
import { Calendar, Inbox, TrendingUp } from 'lucide-react'

interface HomeViewProps {
  posts: PostIdea[]
  filter: FilterState
  onFilterChange: (f: FilterState) => void
  onPostClick: (post: PostIdea) => void
}

export default function HomeView({ posts, filter, onFilterChange, onPostClick }: HomeViewProps) {
  const todayPosts = getTodayPosts(posts)
  const unpostedCount = getUnpostedCount(posts)

  const filtered = sortPosts(
    posts.filter((p) => {
      if (filter.category !== 'all' && p.category !== filter.category) return false
      if (filter.assignee !== 'all' && p.assignee !== filter.assignee) return false
      if (filter.status !== 'all' && p.status !== filter.status) return false
      if (filter.search && !p.title.toLowerCase().includes(filter.search.toLowerCase()) &&
          !p.memo.toLowerCase().includes(filter.search.toLowerCase())) return false
      return true
    }),
    filter.sort
  )

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-pink-50 dark:bg-gray-950 px-4 pt-4 pb-2 space-y-3">
        {/* Stats row */}
        <div className="flex gap-2">
          <div className="flex-1 bg-white dark:bg-gray-900 rounded-2xl p-3 border border-pink-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-1">
              <Calendar size={14} className="text-pink-400" />
              <span className="text-xs text-gray-500 dark:text-gray-400">今日の投稿予定</span>
            </div>
            <div className="text-xl font-bold text-gray-900 dark:text-gray-100">{todayPosts.length}件</div>
          </div>
          <div className="flex-1 bg-white dark:bg-gray-900 rounded-2xl p-3 border border-pink-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-1">
              <Inbox size={14} className="text-pink-400" />
              <span className="text-xs text-gray-500 dark:text-gray-400">未投稿</span>
            </div>
            <div className="text-xl font-bold text-gray-900 dark:text-gray-100">{unpostedCount}件</div>
          </div>
        </div>

        {/* Today's posts */}
        {todayPosts.length > 0 && (
          <div className="bg-gradient-to-r from-pink-500 to-pink-400 rounded-2xl p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <TrendingUp size={14} className="text-white" />
              <span className="text-xs font-semibold text-white">今日の投稿</span>
            </div>
            <div className="space-y-1.5">
              {todayPosts.map((p) => (
                <button
                  key={p.id}
                  onClick={() => onPostClick(p)}
                  className="w-full text-left bg-white/20 backdrop-blur-sm rounded-xl px-3 py-2 active:scale-[0.98] transition-transform"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-sm">{CATEGORY_EMOJIS[p.category as keyof typeof CATEGORY_EMOJIS]}</span>
                      <span className="text-sm font-medium text-white truncate">{p.title}</span>
                    </div>
                    <span className="text-xs text-white/80 flex-shrink-0">{p.scheduledTime || '時間未定'}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <FilterBar filter={filter} onChange={onFilterChange} />
      </div>

      {/* Post list */}
      <div className="px-4 pt-2 pb-24 space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🌸</div>
            <p className="text-gray-500 dark:text-gray-400 font-medium">投稿ネタがありません</p>
            <p className="text-gray-400 dark:text-gray-600 text-sm mt-1">＋ボタンから追加しましょう</p>
          </div>
        ) : (
          <>
            <p className="text-xs text-gray-400 dark:text-gray-600">{filtered.length}件</p>
            {filtered.map((post) => (
              <PostCard key={post.id} post={post} onClick={() => onPostClick(post)} />
            ))}
          </>
        )}
      </div>
    </div>
  )
}
