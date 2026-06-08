'use client'

import { PostIdea } from '@/types'
import { CATEGORY_EMOJIS, STATUS_COLORS } from '@/lib/utils'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useState } from 'react'

interface CalendarViewProps {
  posts: PostIdea[]
  onPostClick: (post: PostIdea) => void
}

const DAYS = ['日', '月', '火', '水', '木', '金', '土']

export default function CalendarView({ posts, onPostClick }: CalendarViewProps) {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  function prevMonth() {
    if (month === 0) { setYear(y => y - 1); setMonth(11) }
    else setMonth(m => m - 1)
    setSelectedDate(null)
  }
  function nextMonth() {
    if (month === 11) { setYear(y => y + 1); setMonth(0) }
    else setMonth(m => m + 1)
    setSelectedDate(null)
  }

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  // Build calendar grid (padded with nulls)
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]
  // Pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null)

  function dateStr(day: number) {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
  }

  function postsOnDay(day: number): PostIdea[] {
    const d = dateStr(day)
    return posts
      .filter((p) => p.scheduledDate === d)
      .sort((a, b) => (a.scheduledTime || '').localeCompare(b.scheduledTime || ''))
  }

  function isToday(day: number) {
    return today.getFullYear() === year && today.getMonth() === month && today.getDate() === day
  }

  const selectedPosts = selectedDate
    ? posts
        .filter((p) => p.scheduledDate === selectedDate)
        .sort((a, b) => (a.scheduledTime || '').localeCompare(b.scheduledTime || ''))
    : []

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Month navigator */}
      <div className="sticky top-0 z-10 bg-pink-50 dark:bg-gray-950 px-4 pt-4 pb-3">
        <div className="flex items-center justify-between mb-3">
          <button onClick={prevMonth} className="p-2 rounded-xl bg-white dark:bg-gray-900 border border-pink-100 dark:border-gray-800">
            <ChevronLeft size={18} className="text-gray-600 dark:text-gray-400" />
          </button>
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
            {year}年{month + 1}月
          </h2>
          <button onClick={nextMonth} className="p-2 rounded-xl bg-white dark:bg-gray-900 border border-pink-100 dark:border-gray-800">
            <ChevronRight size={18} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 overflow-hidden">
          {DAYS.map((d, i) => (
            <div key={d} className={`text-center py-2 text-xs font-semibold ${
              i === 0 ? 'text-red-400' : i === 6 ? 'text-blue-400' : 'text-gray-500 dark:text-gray-400'
            }`}>
              {d}
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 space-y-1">
        {/* Calendar rows */}
        {Array.from({ length: cells.length / 7 }, (_, wi) => (
          <div key={wi} className="grid grid-cols-7 gap-1">
            {cells.slice(wi * 7, wi * 7 + 7).map((day, di) => {
              if (day === null) return <div key={di} />
              const dayPosts = postsOnDay(day)
              const ds = dateStr(day)
              const isSelected = selectedDate === ds
              const dow = (firstDay + day - 1) % 7

              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(isSelected ? null : ds)}
                  className={`min-h-[56px] rounded-xl p-1 flex flex-col items-center transition-colors ${
                    isSelected
                      ? 'bg-pink-100 dark:bg-pink-950 border-2 border-pink-400'
                      : 'bg-white dark:bg-gray-900 border border-pink-50 dark:border-gray-800'
                  }`}
                >
                  <span className={`text-xs font-semibold w-6 h-6 flex items-center justify-center rounded-full mb-0.5 ${
                    isToday(day)
                      ? 'bg-pink-500 text-white'
                      : dow === 0 ? 'text-red-400' : dow === 6 ? 'text-blue-400' : 'text-gray-700 dark:text-gray-300'
                  }`}>
                    {day}
                  </span>
                  <div className="flex flex-col gap-0.5 w-full">
                    {dayPosts.slice(0, 2).map((p) => (
                      <div
                        key={p.id}
                        className={`w-full rounded text-[8px] px-0.5 leading-tight truncate ${
                          p.isPosted
                            ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                            : 'bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300'
                        }`}
                      >
                        {CATEGORY_EMOJIS[p.category as keyof typeof CATEGORY_EMOJIS]}{p.title}
                      </div>
                    ))}
                    {dayPosts.length > 2 && (
                      <div className="text-[8px] text-gray-400 text-center">+{dayPosts.length - 2}</div>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        ))}

        {/* Selected day detail */}
        {selectedDate && (
          <div className="mt-3 bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-pink-50 dark:border-gray-800">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">
                {parseInt(selectedDate.split('-')[1])}月{parseInt(selectedDate.split('-')[2])}日の投稿
              </h3>
              <button onClick={() => setSelectedDate(null)}>
                <X size={16} className="text-gray-400" />
              </button>
            </div>
            {selectedPosts.length === 0 ? (
              <div className="py-8 text-center text-sm text-gray-400">この日の投稿予定はありません</div>
            ) : (
              <div className="divide-y divide-pink-50 dark:divide-gray-800">
                {selectedPosts.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => onPostClick(p)}
                    className="w-full text-left px-4 py-3 active:bg-pink-50 dark:active:bg-gray-800"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2 min-w-0">
                        <span className="text-base mt-0.5">{CATEGORY_EMOJIS[p.category as keyof typeof CATEGORY_EMOJIS]}</span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{p.title}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs text-gray-400">{p.scheduledTime || '時間未定'}</span>
                            <span className="text-xs text-gray-400">{p.assignee}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLORS[p.status as keyof typeof STATUS_COLORS]}`}>
                          {p.status}
                        </span>
                        {p.isPosted && <span className="text-xs text-green-500">✓投稿済</span>}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
