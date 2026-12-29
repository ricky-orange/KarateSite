import { DEFAULT_VIDEOS, type DojoVideo, type VideoCategory } from '../config/dojo'

const VALID_CATEGORIES: Exclude<VideoCategory, '全部'>[] = [
  '親子與日常',
  '基本功與學理',
  '型 Kata',
  '對打與反應',
]

/**
 * 支援任何常見 YouTube 網址格式或純 11 碼影片 ID
 */
export function extractYouTubeId(raw: string): string | null {
  const input = raw.trim()
  if (!input) return null

  if (/^[a-zA-Z0-9_-]{11}$/.test(input)) {
    return input
  }

  try {
    const normalized = input.startsWith('http') ? input : `https://${input}`
    const url = new URL(normalized)
    const host = url.hostname.replace(/^www\./, '').replace(/^m\./, '')

    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0]
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null
    }

    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const v = url.searchParams.get('v')
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v

      const parts = url.pathname.split('/').filter(Boolean)
      const markerIdx = parts.findIndex((p) => p === 'shorts' || p === 'embed' || p === 'live')
      if (markerIdx >= 0 && parts[markerIdx + 1]) {
        const id = parts[markerIdx + 1]
        return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null
      }
    }
  } catch {
    // Fall through to regex fallback
  }

  const match = input.match(/(?:v=|\/)([a-zA-Z0-9_-]{11})(?:[?&/]|$)/)
  return match ? match[1] : null
}

export function getThumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
}

export function getEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`
}

function normalizeCategory(raw: string): Exclude<VideoCategory, '全部'> {
  const value = raw.trim()
  const exact = VALID_CATEGORIES.find((cat) => cat === value)
  if (exact) return exact
  if (/親子|兒童|小孩|日常|群練|班/.test(value)) return '親子與日常'
  if (/型|kata|套路|岩鶴|慈恩|拔塞|平安|順路/i.test(value)) return '型 Kata'
  if (/對打|組手|反應|防身|實戰|攻擊/.test(value)) return '對打與反應'
  return '基本功與學理'
}

/**
 * 簡易 RFC-4180 CSV 解析器（支援引號內逗號、CRLF/LF、UTF-8 BOM）
 */
function parseCsvRows(text: string): string[][] {
  const clean = text.replace(/^\uFEFF/, '')
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let inQuotes = false

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i]
    const next = clean[i + 1]

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"'
        i++
      } else if (ch === '"') {
        inQuotes = false
      } else {
        cell += ch
      }
    } else if (ch === '"') {
      inQuotes = true
    } else if (ch === ',') {
      row.push(cell.trim())
      cell = ''
    } else if (ch === '\r' && next === '\n') {
      row.push(cell.trim())
      if (row.some(Boolean)) rows.push(row)
      row = []
      cell = ''
      i++
    } else if (ch === '\n' || ch === '\r') {
      row.push(cell.trim())
      if (row.some(Boolean)) rows.push(row)
      row = []
      cell = ''
    } else {
      cell += ch
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim())
    if (row.some(Boolean)) rows.push(row)
  }

  return rows
}

function isRowVisible(raw: string | undefined): boolean {
  if (!raw) return true
  const val = raw.trim().toLowerCase()
  if (['n', 'no', 'false', '0', '隱藏', '停用', 'hide', 'off'].includes(val)) {
    return false
  }
  return true
}

export interface VideoLoadResult {
  videos: DojoVideo[]
  source: 'sheet' | 'builtin'
}

/**
 * 從 Google Sheet 已發布的 CSV 網址動態載入片單；
 * 若未設定或載入失敗，會平順退回內建官方精選片單。
 */
export async function loadDojoVideos(csvUrl: string): Promise<VideoLoadResult> {
  const trimmedUrl = csvUrl.trim()
  if (!trimmedUrl) {
    return { videos: DEFAULT_VIDEOS, source: 'builtin' }
  }

  try {
    const response = await fetch(trimmedUrl, { cache: 'no-store' })
    if (!response.ok) {
      return { videos: DEFAULT_VIDEOS, source: 'builtin' }
    }

    const csvText = await response.text()
    const rows = parseCsvRows(csvText)
    if (rows.length <= 1) {
      return { videos: DEFAULT_VIDEOS, source: 'builtin' }
    }

    const parsed: DojoVideo[] = []
    const seen = new Set<string>()

    // 跳過標題列（若第一列像欄位名稱）
    const startIdx = /分類|category|標題|title|youtube|連結/i.test(rows[0].join(',')) ? 1 : 0

    for (let i = startIdx; i < rows.length; i++) {
      const [rawCat = '', rawTitle = '', rawUrl = '', rawShow = 'Y', rawNote = ''] = rows[i]
      if (!isRowVisible(rawShow)) continue

      const id = extractYouTubeId(rawUrl)
      if (!id || seen.has(id)) continue
      seen.add(id)

      parsed.push({
        id,
        category: normalizeCategory(rawCat),
        title: rawTitle.trim() || '教學影片',
        note: rawNote.trim() || undefined,
      })
    }

    if (parsed.length === 0) {
      return { videos: DEFAULT_VIDEOS, source: 'builtin' }
    }

    return { videos: parsed, source: 'sheet' }
  } catch {
    return { videos: DEFAULT_VIDEOS, source: 'builtin' }
  }
}
