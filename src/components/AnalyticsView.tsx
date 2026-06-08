'use client'

import { PostIdea, Category } from '@/types'
import { CATEGORY_EMOJIS } from '@/lib/utils'
import { BarChart2, Heart, Bookmark, Eye, TrendingUp } from 'lucide-react'

interface AnalyticsViewProps {
  posts: PostIdea[]
}

const CATEGORIES: Category[] = ['スキンケア', '小顔', 'ダイエット', 'ヘアケア', 'メイク', '美容習慣', 'その他']

export default function AnalyticsView({ posts }: AnalyticsViewProps) {
  const postedPosts = posts.filter((p) => p.isPosted)
  const totalLikes = postedPosts.reduce((s, p) => s + p.analytics.likes, 0)
  const totalSaves = postedPosts.reduce((s, p) => s + p.analytics.saves, 0)
  const totalImpressions = postedPosts.reduce((s, p) => s + p.analytics.impressions, 0)

  // Category stats
  const categoryStats = CATEGORIES.map((cat) => {
    const catPosts = posts.filter((p) => p.category === cat)
    const catPosted = catPosts.filter((p) => p.isPosted)
    const saves = catPosted.reduce((s, p) => s + p.analytics.saves, 0)
    return { cat, total: catPosts.length, posted: catPosted.length, saves }
  }).filter((s) => s.total > 0).sort((a, b) => b.total - a.total)

  const maxTotal = Math.max(...categoryStats.map((s) => s.total), 1)

  // Top posts by saves
  const topPosts = [...postedPosts]
    .sort((a, b) => b.analytics.saves - a.analytics.saves)
    .slice(0, 5)

  // Assignee stats
  const assigneeStats = ['自分', '相方'].map((a) => ({
    name: a,
    total: posts.filter((p) => p.assignee === a).length,
    posted: posts.filter((p) => p.assignee === a && p.isPosted).length,
  }))

  // Time distribution for posted posts
  const timeGroups: Record<string, number> = {}
  postedPosts.forEach((p) => {
    if (!p.scheduledTime) return
    const hour = parseInt(p.scheduledTime.split(':')[0])
    const slot =
      hour < 7 ? '深夜(0-6時)' :
      hour < 12 ? '朝(7-11時)' :
      hour < 15 ? '昼(12-14時)' :
      hour < 19 ? '夕方(15-18時)' :
      hour < 22 ? '夜(19-21時)' : '深夜(22-23時)'
    timeGroups[slot] = (timeGroups[slot] || 0) + 1
  })
  const timeStats = Object.entries(timeGroups).sort((a, b) => b[1] - a[1])

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <div className="px-4 pt-4 space-y-4">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">分析</h2>

        {/* Summary cards */}
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: '総投稿数', value: posts.length, icon: BarChart2, color: 'text-pink-500' },
            { label: '投稿済み', value: postedPosts.length, icon: TrendingUp, color: 'text-green-500' },
            { label: 'いいね合計', value: totalLikes.toLocaleString(), icon: Heart, color: 'text-red-400' },
            { label: '保存数合計', value: totalSaves.toLocaleString(), icon: Bookmark, color: 'text-purple-500' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Icon size={14} className={color} />
                <span className="text-xs text-gray-500 dark:text-gray-400">{label}</span>
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{value}</div>
            </div>
          ))}
        </div>

        {/* Impressions */}
        {totalImpressions > 0 && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Eye size={14} className="text-blue-400" />
              <span className="text-xs text-gray-500 dark:text-gray-400">表示数合計</span>
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{totalImpressions.toLocaleString()}</div>
          </div>
        )}

        {/* Category breakdown */}
        {categoryStats.length > 0 && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 p-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">ジャンル別投稿数</h3>
            <div className="space-y-3">
              {categoryStats.map(({ cat, total, posted }) => (
                <div key={cat}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm">{CATEGORY_EMOJIS[cat]}</span>
                      <span className="text-sm text-gray-700 dark:text-gray-300">{cat}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <span>{posted}投稿済</span>
                      <span className="font-semibold text-gray-900 dark:text-gray-100">{total}件</span>
                    </div>
                  </div>
                  <div className="h-2 bg-pink-50 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full transition-all"
                      style={{ width: `${(total / maxTotal) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Top posts */}
        {topPosts.length > 0 && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 p-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              保存数ランキング 🔖
            </h3>
            <div className="space-y-2">
              {topPosts.map((p, i) => (
                <div key={p.id} className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    i === 0 ? 'bg-yellow-400 text-white' :
                    i === 1 ? 'bg-gray-300 text-white' :
                    i === 2 ? 'bg-amber-600 text-white' :
                    'bg-gray-100 dark:bg-gray-800 text-gray-500'
                  }`}>
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700 dark:text-gray-300 truncate">{p.title}</p>
                    <p className="text-xs text-gray-400">
                      ❤️ {p.analytics.likes} 　🔖 {p.analytics.saves}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Assignee stats */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 p-4">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">担当者別投稿数</h3>
          <div className="grid grid-cols-2 gap-3">
            {assigneeStats.map(({ name, total, posted }) => (
              <div key={name} className="bg-pink-50 dark:bg-gray-800 rounded-xl p-3 text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{total}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{name}</div>
                <div className="text-xs text-green-500 mt-0.5">{posted}件投稿済み</div>
              </div>
            ))}
          </div>
        </div>

        {/* Time distribution */}
        {timeStats.length > 0 && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 p-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">投稿時間帯分布</h3>
            <div className="space-y-2">
              {timeStats.map(([slot, count]) => (
                <div key={slot} className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 dark:text-gray-400 w-28 flex-shrink-0">{slot}</span>
                  <div className="flex-1 h-6 bg-pink-50 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-300 to-pink-500 rounded-full flex items-center justify-end pr-2 transition-all"
                      style={{ width: `${(count / timeStats[0][1]) * 100}%` }}
                    >
                      <span className="text-[10px] text-white font-semibold">{count}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {posts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">📊</div>
            <p className="text-gray-500 dark:text-gray-400 font-medium">まだデータがありません</p>
            <p className="text-gray-400 dark:text-gray-600 text-sm mt-1">投稿を追加して分析を始めましょう</p>
          </div>
        )}
      </div>
    </div>
  )
}
