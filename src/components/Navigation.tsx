'use client'

import { Home, Calendar, BarChart2, Plus } from 'lucide-react'

type Tab = 'home' | 'calendar' | 'analytics'

interface NavigationProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
  onAddPost: () => void
}

export default function Navigation({ activeTab, onTabChange, onAddPost }: NavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-t border-pink-100 dark:border-gray-800 safe-bottom">
      <div className="flex items-center justify-around max-w-lg mx-auto px-2 py-2">
        <button
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors ${
            activeTab === 'home'
              ? 'text-pink-500'
              : 'text-gray-400 dark:text-gray-500'
          }`}
        >
          <Home size={22} strokeWidth={activeTab === 'home' ? 2.5 : 1.8} />
          <span className="text-[10px] font-medium">ホーム</span>
        </button>

        <button
          onClick={() => onTabChange('calendar')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors ${
            activeTab === 'calendar'
              ? 'text-pink-500'
              : 'text-gray-400 dark:text-gray-500'
          }`}
        >
          <Calendar size={22} strokeWidth={activeTab === 'calendar' ? 2.5 : 1.8} />
          <span className="text-[10px] font-medium">カレンダー</span>
        </button>

        <button
          onClick={onAddPost}
          className="flex flex-col items-center justify-center w-14 h-14 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full shadow-lg shadow-pink-200 dark:shadow-pink-900 -mt-5 active:scale-95 transition-transform"
        >
          <Plus size={26} strokeWidth={2.5} className="text-white" />
        </button>

        <button
          onClick={() => onTabChange('analytics')}
          className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors ${
            activeTab === 'analytics'
              ? 'text-pink-500'
              : 'text-gray-400 dark:text-gray-500'
          }`}
        >
          <BarChart2 size={22} strokeWidth={activeTab === 'analytics' ? 2.5 : 1.8} />
          <span className="text-[10px] font-medium">分析</span>
        </button>
      </div>
    </nav>
  )
}
