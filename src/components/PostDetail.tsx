'use client'

import { PostIdea } from '@/types'
import { STATUS_COLORS, CATEGORY_COLORS, CATEGORY_EMOJIS, formatDateTime, generatePrompt } from '@/lib/utils'
import { X, Edit2, Trash2, CheckCircle2, Copy, Check, ExternalLink, Sparkles } from 'lucide-react'
import { useState } from 'react'

interface PostDetailProps {
  post: PostIdea
  onEdit: () => void
  onDelete: () => void
  onMarkPosted: () => void
  onClose: () => void
}

export default function PostDetail({ post, onEdit, onDelete, onMarkPosted, onClose }: PostDetailProps) {
  const [copied, setCopied] = useState(false)
  const [showPrompt, setShowPrompt] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  async function copyPrompt() {
    const prompt = generatePrompt(post)
    try {
      await navigator.clipboard.writeText(prompt)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback
    }
  }

  const checklistItems = [
    { key: 'strongHook', label: '冒頭は強いか' },
    { key: 'noCopyFeeling', label: 'パクリ感はないか' },
    { key: 'noTypos', label: '誤字脱字がないか' },
    { key: 'saveWorthy', label: '保存したくなる内容か' },
    { key: 'naturalPromotion', label: '商品訴求が自然か' },
  ] as const

  const checklistDone = checklistItems.filter((i) => post.checklist[i.key]).length

  return (
    <div className="fixed inset-0 z-50 bg-pink-50 dark:bg-gray-950 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900 border-b border-pink-100 dark:border-gray-800 flex-shrink-0">
        <button onClick={onClose} className="p-2 -ml-2 text-gray-500">
          <X size={20} />
        </button>
        <h1 className="font-bold text-gray-900 dark:text-gray-100 text-sm line-clamp-1 flex-1 mx-2 text-center">
          {post.title}
        </h1>
        <button onClick={onEdit} className="p-2 -mr-2 text-pink-500">
          <Edit2 size={18} />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {/* Status badges */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${CATEGORY_COLORS[post.category as keyof typeof CATEGORY_COLORS]}`}>
            <span>{CATEGORY_EMOJIS[post.category as keyof typeof CATEGORY_EMOJIS]}</span>
            {post.category}
          </span>
          <span className={`inline-flex text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_COLORS[post.status as keyof typeof STATUS_COLORS]}`}>
            {post.status}
          </span>
          {post.isPosted && (
            <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 font-medium">
              <CheckCircle2 size={12} /> 投稿済み
            </span>
          )}
        </div>

        {/* Schedule + assignee */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 p-4 grid grid-cols-2 gap-3">
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">投稿予定</p>
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              {formatDateTime(post.scheduledDate, post.scheduledTime)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">担当者</p>
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{post.assignee}</p>
          </div>
        </div>

        {/* Original post */}
        {post.originalPost && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">バズ投稿原文</p>
              {post.sourceUrl && (
                <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-pink-500">
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">{post.originalPost}</p>
          </div>
        )}

        {/* Memo + target */}
        {(post.memo || post.targetAudience) && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 p-4 space-y-3">
            {post.memo && (
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">自分用メモ</p>
                <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{post.memo}</p>
              </div>
            )}
            {post.targetAudience && (
              <div>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">狙うターゲット</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">{post.targetAudience}</p>
              </div>
            )}
          </div>
        )}

        {/* Checklist */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">チェックリスト</p>
            <span className="text-xs text-pink-500 font-semibold">{checklistDone}/5</span>
          </div>
          <div className="space-y-2">
            {checklistItems.map((item) => (
              <div key={item.key} className="flex items-center gap-2">
                <div className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ${
                  post.checklist[item.key]
                    ? 'bg-pink-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800'
                }`}>
                  {post.checklist[item.key] && <span className="text-[10px] font-bold">✓</span>}
                </div>
                <span className={`text-sm ${post.checklist[item.key] ? 'text-gray-900 dark:text-gray-100' : 'text-gray-400 dark:text-gray-600'}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Analytics */}
        {post.isPosted && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 p-4">
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-3">投稿後データ</p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { key: 'impressions', label: '表示数', emoji: '👁' },
                { key: 'likes', label: 'いいね', emoji: '❤️' },
                { key: 'saves', label: '保存数', emoji: '🔖' },
                { key: 'comments', label: 'コメント', emoji: '💬' },
                { key: 'clicks', label: 'クリック', emoji: '👆' },
              ].map(({ key, label, emoji }) => (
                <div key={key} className="text-center bg-pink-50 dark:bg-gray-800 rounded-xl p-2">
                  <div className="text-lg mb-0.5">{emoji}</div>
                  <div className="text-base font-bold text-gray-900 dark:text-gray-100">
                    {post.analytics[key as keyof typeof post.analytics].toLocaleString()}
                  </div>
                  <div className="text-[10px] text-gray-500 dark:text-gray-400">{label}</div>
                </div>
              ))}
            </div>
            {post.analytics.salesMemo && (
              <div className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                <span className="text-xs text-gray-500 dark:text-gray-400 font-semibold">売上メモ: </span>
                {post.analytics.salesMemo}
              </div>
            )}
          </div>
        )}

        {/* AI Prompt */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 p-4">
          <button
            onClick={() => setShowPrompt(!showPrompt)}
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-pink-500" />
              <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">AI用プロンプト生成</span>
            </div>
            <span className="text-xs text-pink-500">{showPrompt ? '閉じる' : '表示'}</span>
          </button>
          {showPrompt && (
            <div className="mt-3">
              <div className="bg-pink-50 dark:bg-gray-800 rounded-xl p-3 text-xs text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed mb-2">
                {generatePrompt(post)}
              </div>
              <button
                onClick={copyPrompt}
                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  copied
                    ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                    : 'bg-pink-500 text-white active:scale-95'
                }`}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'コピーしました！' : 'プロンプトをコピー'}
              </button>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="space-y-2 pt-2">
          {!post.isPosted && (
            <button
              onClick={onMarkPosted}
              className="w-full flex items-center justify-center gap-2 py-3 bg-green-500 text-white rounded-2xl font-semibold active:scale-[0.98] transition-transform"
            >
              <CheckCircle2 size={18} />
              投稿済みにする
            </button>
          )}

          {!showDeleteConfirm ? (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="w-full flex items-center justify-center gap-2 py-3 bg-red-50 dark:bg-red-950 text-red-500 rounded-2xl font-semibold border border-red-100 dark:border-red-900"
            >
              <Trash2 size={18} />
              削除する
            </button>
          ) : (
            <div className="bg-red-50 dark:bg-red-950 rounded-2xl border border-red-200 dark:border-red-800 p-4">
              <p className="text-sm text-red-700 dark:text-red-300 font-semibold mb-3 text-center">本当に削除しますか？</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 text-sm font-semibold"
                >
                  キャンセル
                </button>
                <button
                  onClick={onDelete}
                  className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold"
                >
                  削除する
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="h-8" />
      </div>
    </div>
  )
}
