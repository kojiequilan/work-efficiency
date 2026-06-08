'use client'

import { useState, useEffect, useCallback } from 'react'
import { PostIdea, FilterState } from '@/types'
import { loadPosts, savePosts, exportPosts, importPosts } from '@/lib/storage'
import { createDemoData } from '@/lib/demo'
import { generateId } from '@/lib/utils'

import Navigation from '@/components/Navigation'
import HomeView from '@/components/HomeView'
import CalendarView from '@/components/CalendarView'
import AnalyticsView from '@/components/AnalyticsView'
import PostForm from '@/components/PostForm'
import PostDetail from '@/components/PostDetail'

import { Download, Upload, Moon, Sun, Sparkles } from 'lucide-react'

type Tab = 'home' | 'calendar' | 'analytics'
type Modal = 'none' | 'add' | 'edit' | 'detail'

const DEFAULT_FILTER: FilterState = {
  category: 'all',
  assignee: 'all',
  status: 'all',
  search: '',
  sort: 'scheduled',
}

export default function Page() {
  const [posts, setPosts] = useState<PostIdea[]>([])
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [modal, setModal] = useState<Modal>('none')
  const [selectedPost, setSelectedPost] = useState<PostIdea | null>(null)
  const [filter, setFilter] = useState<FilterState>(DEFAULT_FILTER)
  const [darkMode, setDarkMode] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const stored = loadPosts()
    if (stored.length === 0) {
      const demo = createDemoData()
      savePosts(demo)
      setPosts(demo)
    } else {
      setPosts(stored)
    }

    // Dark mode preference
    const dm = localStorage.getItem('buzzbeauty_dark') === 'true'
    setDarkMode(dm)
    if (dm) document.documentElement.classList.add('dark')

    setHydrated(true)
  }, [])

  function toggleDark() {
    const next = !darkMode
    setDarkMode(next)
    localStorage.setItem('buzzbeauty_dark', String(next))
    document.documentElement.classList.toggle('dark', next)
  }

  const updatePosts = useCallback((next: PostIdea[]) => {
    setPosts(next)
    savePosts(next)
  }, [])

  function handleSavePost(post: PostIdea) {
    if (modal === 'add') {
      updatePosts([...posts, post])
    } else {
      updatePosts(posts.map((p) => (p.id === post.id ? post : p)))
      setSelectedPost(post)
    }
    setModal(modal === 'add' ? 'none' : 'detail')
  }

  function handleDeletePost() {
    if (!selectedPost) return
    updatePosts(posts.filter((p) => p.id !== selectedPost.id))
    setSelectedPost(null)
    setModal('none')
  }

  function handleMarkPosted() {
    if (!selectedPost) return
    const updated = {
      ...selectedPost,
      isPosted: true,
      status: '投稿済み' as const,
      updatedAt: new Date().toISOString(),
    }
    updatePosts(posts.map((p) => (p.id === updated.id ? updated : p)))
    setSelectedPost(updated)
  }

  function handlePostClick(post: PostIdea) {
    setSelectedPost(post)
    setModal('detail')
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const imported = await importPosts(file)
      updatePosts(imported)
      alert(`${imported.length}件のデータをインポートしました`)
    } catch {
      alert('インポートに失敗しました。JSONファイルを確認してください。')
    }
    e.target.value = ''
  }

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pink-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="text-4xl mb-3">🌸</div>
          <p className="text-pink-400 font-medium text-sm">読み込み中...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col max-w-lg mx-auto bg-pink-50 dark:bg-gray-950">
      {/* Top header */}
      <header className="sticky top-0 z-20 bg-white dark:bg-gray-900 border-b border-pink-100 dark:border-gray-800 px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-pink-500" />
          <h1 className="text-base font-bold text-gray-900 dark:text-gray-100">BuzzBeauty Memo</h1>
        </div>
        <div className="flex items-center gap-1">
          <label className="p-2 rounded-xl text-gray-400 dark:text-gray-500 cursor-pointer active:scale-95 transition-transform">
            <Upload size={18} />
            <input type="file" accept=".json" className="hidden" onChange={handleImport} />
          </label>
          <button
            onClick={exportPosts}
            className="p-2 rounded-xl text-gray-400 dark:text-gray-500 active:scale-95 transition-transform"
          >
            <Download size={18} />
          </button>
          <button
            onClick={toggleDark}
            className="p-2 rounded-xl text-gray-400 dark:text-gray-500 active:scale-95 transition-transform"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      {/* Tab content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {activeTab === 'home' && (
          <HomeView
            posts={posts}
            filter={filter}
            onFilterChange={setFilter}
            onPostClick={handlePostClick}
          />
        )}
        {activeTab === 'calendar' && (
          <CalendarView posts={posts} onPostClick={handlePostClick} />
        )}
        {activeTab === 'analytics' && (
          <AnalyticsView posts={posts} />
        )}
      </div>

      {/* Bottom navigation */}
      <Navigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAddPost={() => setModal('add')}
      />

      {/* Modals */}
      {modal === 'add' && (
        <PostForm
          onSave={handleSavePost}
          onCancel={() => setModal('none')}
        />
      )}
      {modal === 'edit' && selectedPost && (
        <PostForm
          post={selectedPost}
          onSave={handleSavePost}
          onCancel={() => setModal('detail')}
        />
      )}
      {modal === 'detail' && selectedPost && (
        <PostDetail
          post={selectedPost}
          onEdit={() => setModal('edit')}
          onDelete={handleDeletePost}
          onMarkPosted={handleMarkPosted}
          onClose={() => { setModal('none'); setSelectedPost(null) }}
        />
      )}
    </div>
  )
}
