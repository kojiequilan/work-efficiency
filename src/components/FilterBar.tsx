'use client'

import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { FilterState, Category, Status, Assignee } from '@/types'

interface FilterBarProps {
  filter: FilterState
  onChange: (f: FilterState) => void
}

const CATEGORIES: Array<Category | 'all'> = ['all', 'スキンケア', '小顔', 'ダイエット', 'ヘアケア', 'メイク', '美容習慣', 'その他']
const STATUSES: Array<Status | 'all'> = ['all', 'ネタ', '下書き中', '確認待ち', '予約済み', '投稿済み', 'ボツ']
const ASSIGNEES: Array<Assignee | 'all'> = ['all', '自分', '相方']

export default function FilterBar({ filter, onChange }: FilterBarProps) {
  const [showFilters, setShowFilters] = useState(false)

  const activeFilterCount = [
    filter.category !== 'all',
    filter.assignee !== 'all',
    filter.status !== 'all',
  ].filter(Boolean).length

  function reset() {
    onChange({ ...filter, category: 'all', assignee: 'all', status: 'all' })
  }

  return (
    <div className="space-y-2">
      {/* Search + filter toggle */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            placeholder="投稿を検索..."
            value={filter.search}
            onChange={(e) => onChange({ ...filter, search: e.target.value })}
            className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl bg-white dark:bg-gray-900 border border-pink-100 dark:border-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:border-pink-300 dark:focus:border-pink-700"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`relative flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
            showFilters || activeFilterCount > 0
              ? 'bg-pink-500 border-pink-500 text-white'
              : 'bg-white dark:bg-gray-900 border-pink-100 dark:border-gray-800 text-gray-600 dark:text-gray-400'
          }`}
        >
          <SlidersHorizontal size={16} />
          {activeFilterCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Expanded filters */}
      {showFilters && (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 p-4 space-y-3">
          {activeFilterCount > 0 && (
            <button onClick={reset} className="flex items-center gap-1 text-xs text-pink-500 font-medium">
              <X size={12} /> フィルターをリセット
            </button>
          )}

          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">ジャンル</p>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => onChange({ ...filter, category: c as typeof filter.category })}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                    filter.category === c
                      ? 'bg-pink-500 border-pink-500 text-white'
                      : 'bg-pink-50 dark:bg-gray-800 border-pink-100 dark:border-gray-700 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {c === 'all' ? 'すべて' : c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">担当者</p>
            <div className="flex flex-wrap gap-1.5">
              {ASSIGNEES.map((a) => (
                <button
                  key={a}
                  onClick={() => onChange({ ...filter, assignee: a as typeof filter.assignee })}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                    filter.assignee === a
                      ? 'bg-pink-500 border-pink-500 text-white'
                      : 'bg-pink-50 dark:bg-gray-800 border-pink-100 dark:border-gray-700 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {a === 'all' ? 'すべて' : a}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">ステータス</p>
            <div className="flex flex-wrap gap-1.5">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  onClick={() => onChange({ ...filter, status: s as typeof filter.status })}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                    filter.status === s
                      ? 'bg-pink-500 border-pink-500 text-white'
                      : 'bg-pink-50 dark:bg-gray-800 border-pink-100 dark:border-gray-700 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {s === 'all' ? 'すべて' : s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5">並び替え</p>
            <div className="flex gap-1.5">
              {[{ v: 'newest', l: '新しい順' }, { v: 'scheduled', l: '投稿予定順' }].map(({ v, l }) => (
                <button
                  key={v}
                  onClick={() => onChange({ ...filter, sort: v as 'newest' | 'scheduled' })}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                    filter.sort === v
                      ? 'bg-pink-500 border-pink-500 text-white'
                      : 'bg-pink-50 dark:bg-gray-800 border-pink-100 dark:border-gray-700 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
