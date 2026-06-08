import { PostIdea } from '@/types'

export function createDemoData(): PostIdea[] {
  const now = new Date()
  const today = now.toISOString().split('T')[0]

  const tomorrow = new Date(now)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const tomorrowStr = tomorrow.toISOString().split('T')[0]

  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = yesterday.toISOString().split('T')[0]

  const twoDaysLater = new Date(now)
  twoDaysLater.setDate(twoDaysLater.getDate() + 2)
  const twoDaysLaterStr = twoDaysLater.toISOString().split('T')[0]

  return [
    {
      id: 'demo-1',
      title: '朝の洗顔で差がつく！スキンケアの順番',
      category: 'スキンケア',
      originalPost: '朝の洗顔、みんなどうしてる？実は洗顔料を使わない「水洗顔」が最強説。夜しっかりケアした肌を朝は水だけで洗うことで、必要な皮脂を残せる。乾燥しやすい人こそ試してみて！',
      sourceUrl: 'https://threads.net/@example',
      memo: '自分も水洗顔に変えて乾燥が減った体験談を入れる',
      targetAudience: '乾燥肌に悩む20-30代女性',
      scheduledDate: today,
      scheduledTime: '12:00',
      assignee: '自分',
      status: '予約済み',
      isPosted: false,
      imageMemo: '',
      checklist: {
        strongHook: true,
        noCopyFeeling: true,
        noTypos: true,
        saveWorthy: true,
        naturalPromotion: false,
      },
      analytics: {
        impressions: 0,
        likes: 0,
        saves: 0,
        comments: 0,
        clicks: 0,
        salesMemo: '',
      },
      createdAt: new Date(now.getTime() - 86400000 * 3).toISOString(),
      updatedAt: new Date(now.getTime() - 3600000).toISOString(),
    },
    {
      id: 'demo-2',
      title: '顔が小さく見える！小顔マッサージ3選',
      category: '小顔',
      originalPost: 'むくみで顔がパンパン😭な朝に試してほしい3つのマッサージ。①耳下から鎖骨へリンパを流す②頬骨を持ち上げるように圧迫③口角を上げながらほうれい線を伸ばす。毎朝5分で顔が変わる！',
      sourceUrl: 'https://threads.net/@beauty_example',
      memo: '動画投稿と合わせて紹介できそう',
      targetAudience: 'むくみ・小顔に悩む女性全般',
      scheduledDate: tomorrowStr,
      scheduledTime: '19:00',
      assignee: '相方',
      status: '下書き中',
      isPosted: false,
      imageMemo: 'マッサージの手順を図解で',
      checklist: {
        strongHook: true,
        noCopyFeeling: false,
        noTypos: true,
        saveWorthy: true,
        naturalPromotion: false,
      },
      analytics: {
        impressions: 0,
        likes: 0,
        saves: 0,
        comments: 0,
        clicks: 0,
        salesMemo: '',
      },
      createdAt: new Date(now.getTime() - 86400000 * 2).toISOString(),
      updatedAt: new Date(now.getTime() - 7200000).toISOString(),
    },
    {
      id: 'demo-3',
      title: '美髪を作る！ヘアケアの黄金ルール',
      category: 'ヘアケア',
      originalPost: '髪の毛がパサつく人、シャンプーの量多すぎかも。適正量は500円玉サイズ。泡立ちが悪いときは水を足して。すすぎは2分以上かけて。これだけで翌日の髪質が変わる！',
      sourceUrl: '',
      memo: 'おすすめシャンプーも紹介したい',
      targetAudience: 'ヘアダメージに悩む20代女性',
      scheduledDate: twoDaysLaterStr,
      scheduledTime: '20:00',
      assignee: '自分',
      status: 'ネタ',
      isPosted: false,
      imageMemo: '',
      checklist: {
        strongHook: false,
        noCopyFeeling: true,
        noTypos: true,
        saveWorthy: false,
        naturalPromotion: false,
      },
      analytics: {
        impressions: 0,
        likes: 0,
        saves: 0,
        comments: 0,
        clicks: 0,
        salesMemo: '',
      },
      createdAt: new Date(now.getTime() - 86400000).toISOString(),
      updatedAt: new Date(now.getTime() - 1800000).toISOString(),
    },
    {
      id: 'demo-4',
      title: '崩れないベースメイクの下地選び',
      category: 'メイク',
      originalPost: 'メイクが崩れる人、下地の選び方間違えてるかも。脂性肌はコントロールカラー不要。毛穴カバー重視なら黄み系。くすみカバーならピンク系。自分の肌悩みに合わせて選ぶのが正解！',
      sourceUrl: 'https://x.com/@makeup_tips',
      memo: 'コスパ良い下地も紹介する',
      targetAudience: 'メイク初心者〜中級者の20代',
      scheduledDate: yesterdayStr,
      scheduledTime: '11:00',
      assignee: '相方',
      status: '投稿済み',
      isPosted: true,
      imageMemo: '下地の色見本を画像で',
      checklist: {
        strongHook: true,
        noCopyFeeling: true,
        noTypos: true,
        saveWorthy: true,
        naturalPromotion: true,
      },
      analytics: {
        impressions: 15420,
        likes: 342,
        saves: 189,
        comments: 28,
        clicks: 95,
        salesMemo: 'アフィリンク3件クリック',
      },
      createdAt: new Date(now.getTime() - 86400000 * 5).toISOString(),
      updatedAt: yesterdayStr + 'T11:30:00.000Z',
    },
    {
      id: 'demo-5',
      title: '痩せ見えする食べ方のコツ',
      category: 'ダイエット',
      originalPost: 'ダイエット中でも食べていいものある。食物繊維→タンパク質→炭水化物の順に食べるだけで血糖値が安定。間食はナッツ20粒まで。水は食前に500ml。これで-3kgになった人続出！',
      sourceUrl: '',
      memo: '',
      targetAudience: 'ダイエット中の20-40代女性',
      scheduledDate: '',
      scheduledTime: '',
      assignee: '自分',
      status: 'ネタ',
      isPosted: false,
      imageMemo: '',
      checklist: {
        strongHook: false,
        noCopyFeeling: false,
        noTypos: false,
        saveWorthy: false,
        naturalPromotion: false,
      },
      analytics: {
        impressions: 0,
        likes: 0,
        saves: 0,
        comments: 0,
        clicks: 0,
        salesMemo: '',
      },
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
  ]
}
