export type VideoCategory = '全部' | '親子與日常' | '基本功與學理' | '型 Kata' | '對打與反應'

export interface DojoVideo {
  id: string
  category: Exclude<VideoCategory, '全部'>
  title: string
  note?: string
}

export interface GalleryItem {
  src: string
  alt: string
  caption: string
  tag: string
  layout: 'wide' | 'portrait'
}

export interface FeaturedProgram {
  code: string
  sectionTitle: string
  src: string
  alt: string
  tag: string
  headline: string
  description: string
  aspect: 'square' | 'wide'
}

export interface ExchangePhoto {
  src: string
  alt: string
  caption: string
  layout: 'portrait' | 'wide'
}

export interface ExchangeSection {
  tag: string
  title: string
  description: string
  photos: ExchangePhoto[]
}

export const DOJO_INFO = {
  name: '高雄文化空手道館',
  englishName: 'KAOHSIUNG CULTURE KARATE-DO',
  lineage: '空手道松濤流',
  tagline: '以修身、護身為根本，兼具現代運動學理',
  heroSubtitle: '陪孩子在汗水與禮節裡，練出專注力、協調性與保護自己的勇氣。',
  address: '高雄市新興區中山一路42號4樓',
  phoneDisplay: '0929 253 215',
  phoneHref: 'tel:0929253215',
  googleMapUrl: 'https://maps.app.goo.gl/ShWnhvsdQNrBj3of8',
  googleMapEmbedUrl:
    'https://www.google.com/maps?q=%E9%AB%98%E9%9B%84%E5%B8%82%E6%96%B0%E8%88%88%E5%8D%80%E4%B8%AD%E5%B1%B1%E4%B8%80%E8%B7%AF42%E8%99%9F4%E6%A8%93&output=embed',
  facebookUrl: 'https://www.facebook.com/KaohsiungCultureKarateDo/?locale=zh_TW',
  instagramUrl: 'https://www.instagram.com/formosa_karate/',
  instagramHandle: '@formosa_karate',
  youtubeUrl: 'https://www.youtube.com/channel/UCl0v1q47HcKSJ3RsFueJWNw',

  /**
   * 教練專用 Google Sheet 動態片單設定：
   * 1. 開啟 Google 試算表，匯入本網站提供的 videos_sheet_template.csv
   * 2. 點選「檔案 → 共用 → 發布到網路」，格式選「逗號分隔值 (.csv)」
   * 3. 將產生的 CSV 網址貼到下方引號內，重新部署即可。
   *
   * 留空時，網站會自動顯示下方內建的 20 部官方精選影片。
   */
  googleSheetCsvUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTDsbGXxGD3fq7hVwIeOWv5A5JQnBJj-NnWf8WBGFkyYOw6MbMxcyPFL9n9q7e4zBy5jEQ4qQ9vEfN1/pub?output=csv',
}

export const SCHEDULE_ITEMS = [
  {
    label: '平日晚間班',
    day: '星期一至五',
    time: '19:30 ～ 21:00',
    note: '兒童・青少年・成人基礎與進階',
    highlight: false,
  },
  {
    label: '週六上午班',
    day: '星期六',
    time: '09:30 ～ 11:00',
    note: '親子・兒童最適合的晨間時段',
    highlight: false,
  },
  {
    label: '週六晚間班',
    day: '星期六',
    time: '19:30 ～ 21:00',
    note: '基本功・型（Kata）・護身應用',
    highlight: false,
  },
  {
    label: '寒假班招生中',
    day: '寒假期間上午',
    time: '09:30 ～ 11:00',
    note: '零基礎友善，歡迎預約體驗名額',
    highlight: true,
  },
]

export const VIDEO_CATEGORIES: VideoCategory[] = [
  '全部',
  '親子與日常',
  '基本功與學理',
  '型 Kata',
  '對打與反應',
]

/**
 * 內建保底片單（全數取自高雄文化空手道館官方 YouTube 頻道真實影片 ID）
 * 當尚未設定 Google Sheet CSV 網址，或網路無法讀取試算表時，會自動顯示此份片單。
 */
export const DEFAULT_VIDEOS: DojoVideo[] = [
  // 親子與日常
  { id: 'J0M9sFZqg7I', category: '親子與日常', title: '兒童班上課的情況' },
  { id: 'jtY_GGrKE0g', category: '親子與日常', title: '道館歡笑練習點滴' },
  { id: 'dqbWTE6jv1E', category: '親子與日常', title: '空手道的小孩' },
  { id: '8FuPQXycw_c', category: '親子與日常', title: '道場群練實況' },

  // 基本功與學理
  { id: 'ZauYTSUhFj4', category: '基本功與學理', title: '出拳的要點' },
  { id: 'Oxm8j4LOD7Y', category: '基本功與學理', title: '握拳法｜前三指發力原理' },
  { id: '0KJ4_Vz-1rQ', category: '基本功與學理', title: '切腰｜核心帶動出拳' },
  { id: 'hyHWVn5K5VQ', category: '基本功與學理', title: '重心的配置' },
  { id: 'DibGTrsthNM', category: '基本功與學理', title: '穩定中軸的關鍵' },
  { id: 'IGV7d2aUGpQ', category: '基本功與學理', title: '身體三大要點：伸縮、強弱、緩急' },
  { id: 'sjcmXg1OoT4', category: '基本功與學理', title: '前腳踢動作拆解' },
  { id: 'bT_rE2zoWkI', category: '基本功與學理', title: '出拳與手刀打要領' },

  // 型 Kata
  { id: 'xMi_zkwcbsc', category: '型 Kata', title: '岩鶴（Gankaku）' },
  { id: 'I7S2FsH7p7c', category: '型 Kata', title: '慈恩（Jion）的訓練' },
  { id: 'V3GgEg_yTeI', category: '型 Kata', title: '順路初段要點心得' },
  { id: 'Lc9CRFNCaxo', category: '型 Kata', title: '順路初段｜八級練習重點' },

  // 對打與反應
  { id: 'SklBXSLHv5I', category: '對打與反應', title: '學長陪著學弟練對打' },
  { id: 'LPGNM9xTHiQ', category: '對打與反應', title: '快速捕捉目標攻擊' },
  { id: 'IZqwNdIUVWE', category: '對打與反應', title: '刻突與逆突攻擊練習' },
  { id: 'JOiLP2sql_0', category: '對打與反應', title: '反應與距離感練習' },
]

export const FEATURED_PROGRAMS: FeaturedProgram[] = [
  {
    code: 'PROGRAM 01',
    sectionTitle: '兒童空手道',
    src: './images/kids-sparring.jpg',
    alt: '戴上藍色護具的小學員專注練習空手道',
    tag: '專注・自信',
    headline: '專注，從每一次練習開始',
    description: '在練習中培養孩子的專注力、勇氣與自信。',
    aspect: 'square',
  },
  {
    code: 'PROGRAM 02',
    sectionTitle: '護身武道',
    src: './images/self-defense.jpg',
    alt: '總教練示範教學現場的護身應用與距離控制',
    tag: '成人・護身應用',
    headline: '教學現場的護身應用',
    description: '重視距離、身體控制與臨場判斷。',
    aspect: 'wide',
  },
]

export const EXCHANGE_SECTION: ExchangeSection = {
  tag: '國際交流・師範指導・友館切磋',
  title: '以武會友，敞開大門迎接每一次交流',
  description:
    '從日本北海道師範蒞臨指導、外籍學者跨海習武，到國手與友館精英來訪切磋，高雄文化空手道館始終秉持「以武會友」的精神，讓學員在每一次珍貴交流中拓展更寬廣的武道視野。',
  photos: [
    {
      src: './images/exchange-guest.jpg',
      alt: '南華大學 Thomas 教授來本館學習，與總教練於戰氣掛軸前合影',
      caption: '南華大學 Thomas 教授來本館學習',
      layout: 'portrait',
    },
    {
      src: './images/exchange-group-3.jpg',
      alt: '日本北海道運動少年團空手道修道院大山建司師範來訪與指導學員合影',
      caption: '日本北海道運動少年團 空手道修道院・大山建司師範來訪指導',
      layout: 'wide',
    },
    {
      src: './images/exchange-group-2.jpg',
      alt: '韓門武集的精英們來訪高雄文化空手道館交流合影',
      caption: '韓門武集的精英們來訪交流',
      layout: 'wide',
    },
    {
      src: './images/exchange-group-1.jpg',
      alt: '空手道國手王翌達應邀來訪高雄文化空手道館合影',
      caption: '國手王翌達應邀來訪',
      layout: 'wide',
    },
  ],
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: './images/hero.jpg',
    alt: '高雄文化空手道館全齡同步出拳練習',
    caption: '跨世代同堂練習，從孩子到大人一起在專注中成長。',
    tag: '全齡練習',
    layout: 'wide',
  },
  {
    src: './images/kids-practice.jpg',
    alt: '兒童黑帶學員在道場神情專注練習基本架勢',
    caption: '在同儕與師長陪伴下反覆練習，將基本功內化成穩定與自信。',
    tag: '道場實練',
    layout: 'wide',
  },
  {
    src: './images/story.jpg',
    alt: '教練與小黃帶學員在戰氣掛軸前微笑對拳',
    caption: '師生之間的一記輕拳，傳承的是信任、尊重與勇氣。',
    tag: '師生傳承',
    layout: 'portrait',
  },
  {
    src: './images/kids-lineup.jpg',
    alt: '兒童班學員排成一列同步練習正拳',
    caption: '一次次紮實的基本功，練出穩定的下盤與安定的心。',
    tag: '兒童基礎',
    layout: 'portrait',
  },
  {
    src: './images/belt-ceremony.jpg',
    alt: '教練頒發黃帶給小朋友',
    caption: '每一條進階色帶，都是孩子持續努力被看見的證明。',
    tag: '升帶儀式',
    layout: 'portrait',
  },
  {
    src: './images/self-defense.jpg',
    alt: '總教練示範護身應用與倒地壓制技術',
    caption: '以松濤流為根基的護身應用，重視距離、身體控制與臨場判斷。',
    tag: '護身武道',
    layout: 'wide',
  },
  {
    src: './images/mood-gi.jpg',
    alt: '折疊整齊的白色道服與黑色腰帶放在溫潤木地板上',
    caption: '整理好道服與腰帶，是每一次踏入道場前的第一堂課。',
    tag: '道場日常',
    layout: 'wide',
  },
  {
    src: './images/kids-sparring.jpg',
    alt: '戴上藍色拳套的小學員眼神專注練習對打架勢',
    caption: '專注，從每一次練習開始，在安全防護下培養孩子的勇氣與反應。',
    tag: '兒童空手道',
    layout: 'portrait',
  },
]
