'use client'

import { PostIdea } from '@/types'
import { STATUS_COLORS, CATEGORY_COLORS, CATEGORY_EMOJIS, formatDateTime } from '@/lib/utils'
import { Clock, User, CheckCircle2 } from 'lucide-react'

interface PostCardProps {
  post: PostIdea
  onClick: () => void
}

export default function PostCard({ post, onClick }: PostCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-pink-50 dark:border-gray-800 p-4 active:scale-[0.98] transition-all duration-150 hover:shadow-md hover:border-pink-200 dark:hover:border-pink-900"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm leading-snug line-clamp-2 flex-1">
          {post.title}
        </h3>
        {post.isPosted && (
          <CheckCircle2 size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[post.category]}`}>
          <span>{CATEGORY_EMOJIS[post.category]}</span>
          {post.category}
        </span>
        <span className={`inline-flex text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[post.status]}`}>
          {post.status}
        </span>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500">
        <div className="flex items-center gap-1">
          <Clock size={12} />
          <span>{formatDateTime(post.scheduledDate, post.scheduledTime)}</span>
        </div>
        <div className="flex items-center gap-1">
          <User size={12} />
          <span>{post.assignee}</span>
        </div>
      </div>
    </button>
  )
}
