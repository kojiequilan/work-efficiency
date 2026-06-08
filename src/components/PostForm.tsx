'use client'

import { useState } from 'react'
import { PostIdea, Category, Status, Assignee } from '@/types'
import { generateId } from '@/lib/utils'
import { X, ChevronDown, ChevronUp } from 'lucide-react'

interface PostFormProps {
  post?: PostIdea
  onSave: (post: PostIdea) => void
  onCancel: () => void
}

const CATEGORIES: Category[] = ['スキンケア', '小顔', 'ダイエット', 'ヘアケア', 'メイク', '美容習慣', 'その他']
const STATUSES: Status[] = ['ネタ', '下書き中', '確認待ち', '予約済み', '投稿済み', 'ボツ']
const ASSIGNEES: Assignee[] = ['自分', '相方']

function emptyPost(): PostIdea {
  const now = new Date().toISOString()
  return {
    id: generateId(),
    title: '',
    category: 'スキンケア',
    originalPost: '',
    sourceUrl: '',
    memo: '',
    targetAudience: '',
    scheduledDate: '',
    scheduledTime: '',
    assignee: '自分',
    status: 'ネタ',
    isPosted: false,
    imageMemo: '',
    checklist: { strongHook: false, noCopyFeeling: false, noTypos: false, saveWorthy: false, naturalPromotion: false },
    analytics: { impressions: 0, likes: 0, saves: 0, comments: 0, clicks: 0, salesMemo: '' },
    createdAt: now,
    updatedAt: now,
  }
}

interface SectionProps {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}

function Section({ title, children, defaultOpen = true }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-pink-100 dark:border-gray-800 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <span className="font-semibold text-gray-800 dark:text-gray-200 text-sm">{title}</span>
        {open ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
      </button>
      {open && <div className="px-4 pb-4 space-y-3">{children}</div>}
    </div>
  )
}

interface FieldProps {
  label: string
  required?: boolean
  children: React.ReactNode
}

function Field({ label, required, children }: FieldProps) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
        {label}{required && <span className="text-pink-500 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  )
}

const inputCls = "w-full px-3 py-2.5 text-sm rounded-xl bg-pink-50 dark:bg-gray-800 border border-transparent focus:border-pink-300 dark:focus:border-pink-700 focus:outline-none text-gray-900 dark:text-gray-100 placeholder-gray-400"
const textareaCls = `${inputCls} resize-none`

export default function PostForm({ post, onSave, onCancel }: PostFormProps) {
  const [form, setForm] = useState<PostIdea>(post ?? emptyPost())
  const [error, setError] = useState('')

  function update<K extends keyof PostIdea>(key: K, value: PostIdea[K]) {
    setForm((prev) => ({ ...prev, [key]: value, updatedAt: new Date().toISOString() }))
  }

  function updateChecklist(key: keyof PostIdea['checklist'], value: boolean) {
    setForm((prev) => ({
      ...prev,
      checklist: { ...prev.checklist, [key]: value },
      updatedAt: new Date().toISOString(),
    }))
  }

  function updateAnalytics(key: keyof PostIdea['analytics'], value: string | number) {
    setForm((prev) => ({
      ...prev,
      analytics: { ...prev.analytics, [key]: value },
      updatedAt: new Date().toISOString(),
    }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title.trim()) {
      setError('タイトルを入力してください')
      return
    }
    onSave(form)
  }

  const chipBase = "text-xs px-2.5 py-1.5 rounded-xl border transition-colors font-medium"
  const chipActive = "bg-pink-500 border-pink-500 text-white"
  const chipInactive = "bg-pink-50 dark:bg-gray-800 border-pink-100 dark:border-gray-700 text-gray-600 dark:text-gray-400"

  return (
    <div className="fixed inset-0 z-50 bg-pink-50 dark:bg-gray-950 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900 border-b border-pink-100 dark:border-gray-800 flex-shrink-0">
        <button onClick={onCancel} className="p-2 -ml-2 text-gray-500">
          <X size={20} />
        </button>
        <h1 className="font-bold text-gray-900 dark:text-gray-100">
          {post ? '投稿を編集' : '新規投稿追加'}
        </h1>
        <button
          onClick={handleSubmit}
          className="px-4 py-1.5 bg-pink-500 text-white text-sm font-semibold rounded-full active:scale-95 transition-transform"
        >
          保存
        </button>
      </div>

      {/* Body */}
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 space-y-3">
        {error && (
          <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-xl px-4 py-2 text-sm text-red-600 dark:text-red-400">
            {error}
          </div>
        )}

        {/* Basic info */}
        <Section title="基本情報">
          <Field label="タイトル" required>
            <input
              type="text"
              value={form.title}
              onChange={(e) => update('title', e.target.value)}
              placeholder="投稿のタイトルを入力"
              className={inputCls}
            />
          </Field>

          <Field label="ジャンル">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c} type="button"
                  onClick={() => update('category', c)}
                  className={`${chipBase} ${form.category === c ? chipActive : chipInactive}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Field>

          <Field label="担当者">
            <div className="flex gap-2">
              {ASSIGNEES.map((a) => (
                <button
                  key={a} type="button"
                  onClick={() => update('assignee', a)}
                  className={`${chipBase} ${form.assignee === a ? chipActive : chipInactive}`}
                >
                  {a}
                </button>
              ))}
            </div>
          </Field>

          <Field label="ステータス">
            <div className="flex flex-wrap gap-1.5">
              {STATUSES.map((s) => (
                <button
                  key={s} type="button"
                  onClick={() => update('status', s)}
                  className={`${chipBase} ${form.status === s ? chipActive : chipInactive}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </Field>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => update('isPosted', !form.isPosted)}
              className={`w-12 h-6 rounded-full transition-colors flex items-center ${
                form.isPosted ? 'bg-green-400 justify-end' : 'bg-gray-200 dark:bg-gray-700 justify-start'
              } px-0.5`}
            >
              <span className="w-5 h-5 bg-white rounded-full shadow-sm transition-transform" />
            </button>
            <span className="text-sm text-gray-700 dark:text-gray-300">投稿済み</span>
          </div>
        </Section>

        {/* Schedule */}
        <Section title="投稿スケジュール">
          <div className="grid grid-cols-2 gap-2">
            <Field label="投稿予定日">
              <input
                type="date"
                value={form.scheduledDate}
                onChange={(e) => update('scheduledDate', e.target.value)}
                className={inputCls}
              />
            </Field>
            <Field label="投稿予定時間">
              <input
                type="time"
                value={form.scheduledTime}
                onChange={(e) => update('scheduledTime', e.target.value)}
                className={inputCls}
              />
            </Field>
          </div>
        </Section>

        {/* Content */}
        <Section title="コンテンツ">
          <Field label="バズ投稿の原文">
            <textarea
              rows={5}
              value={form.originalPost}
              onChange={(e) => update('originalPost', e.target.value)}
              placeholder="参考にするバズ投稿の原文を貼り付け"
              className={textareaCls}
            />
          </Field>

          <Field label="元投稿URL">
            <input
              type="url"
              value={form.sourceUrl}
              onChange={(e) => update('sourceUrl', e.target.value)}
              placeholder="https://"
              className={inputCls}
            />
          </Field>

          <Field label="自分用メモ">
            <textarea
              rows={3}
              value={form.memo}
              onChange={(e) => update('memo', e.target.value)}
              placeholder="アレンジのアイデアや注意点など"
              className={textareaCls}
            />
          </Field>

          <Field label="狙うターゲット">
            <input
              type="text"
              value={form.targetAudience}
              onChange={(e) => update('targetAudience', e.target.value)}
              placeholder="例：乾燥肌に悩む20代女性"
              className={inputCls}
            />
          </Field>

          <Field label="画像メモ">
            <input
              type="text"
              value={form.imageMemo}
              onChange={(e) => update('imageMemo', e.target.value)}
              placeholder="使用する画像のメモ"
              className={inputCls}
            />
          </Field>
        </Section>

        {/* Checklist */}
        <Section title="投稿前チェックリスト" defaultOpen={false}>
          {[
            { key: 'strongHook' as const, label: '冒頭は強いか' },
            { key: 'noCopyFeeling' as const, label: 'パクリ感はないか' },
            { key: 'noTypos' as const, label: '誤字脱字がないか' },
            { key: 'saveWorthy' as const, label: '保存したくなる内容か' },
            { key: 'naturalPromotion' as const, label: '商品訴求が自然か' },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center gap-3 cursor-pointer">
              <button
                type="button"
                onClick={() => updateChecklist(key, !form.checklist[key])}
                className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  form.checklist[key]
                    ? 'bg-pink-500 border-pink-500 text-white'
                    : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                {form.checklist[key] && <span className="text-white text-xs font-bold">✓</span>}
              </button>
              <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
            </label>
          ))}
        </Section>

        {/* Analytics */}
        <Section title="投稿後データ" defaultOpen={false}>
          <div className="grid grid-cols-2 gap-2">
            {[
              { key: 'impressions' as const, label: '表示数' },
              { key: 'likes' as const, label: 'いいね数' },
              { key: 'saves' as const, label: '保存数' },
              { key: 'comments' as const, label: 'コメント数' },
              { key: 'clicks' as const, label: 'クリック数' },
            ].map(({ key, label }) => (
              <Field key={key} label={label}>
                <input
                  type="number"
                  min="0"
                  value={form.analytics[key] || ''}
                  onChange={(e) => updateAnalytics(key, parseInt(e.target.value) || 0)}
                  placeholder="0"
                  className={inputCls}
                />
              </Field>
            ))}
          </div>
          <Field label="売上メモ">
            <textarea
              rows={2}
              value={form.analytics.salesMemo}
              onChange={(e) => updateAnalytics('salesMemo', e.target.value)}
              placeholder="売上・アフィリエイト結果など"
              className={textareaCls}
            />
          </Field>
        </Section>

        <div className="h-8" />
      </form>
    </div>
  )
}
