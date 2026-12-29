<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import {
  DEFAULT_VIDEOS,
  DOJO_INFO,
  VIDEO_CATEGORIES,
  type DojoVideo,
  type VideoCategory,
} from '../config/dojo'
import { getEmbedUrl, getThumbnailUrl, loadDojoVideos } from '../utils/youtube'

const videos = ref<DojoVideo[]>(DEFAULT_VIDEOS)
const dataSource = ref<'sheet' | 'builtin'>('builtin')
const isLoading = ref(false)
const activeCategory = ref<VideoCategory>('全部')
const activeVideo = ref<DojoVideo | null>(null)
const showGuide = ref(false)

const filteredVideos = computed(() => {
  if (activeCategory.value === '全部') return videos.value
  return videos.value.filter((v) => v.category === activeCategory.value)
})

function openVideo(video: DojoVideo) {
  activeVideo.value = video
  document.body.style.overflow = 'hidden'
}

function closeModals() {
  activeVideo.value = null
  showGuide.value = false
  document.body.style.overflow = ''
}

function openGuide() {
  showGuide.value = true
  document.body.style.overflow = 'hidden'
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && (activeVideo.value || showGuide.value)) {
    closeModals()
  }
}

onMounted(async () => {
  window.addEventListener('keydown', onKeyDown)
  if (DOJO_INFO.googleSheetCsvUrl.trim()) {
    isLoading.value = true
    const result = await loadDojoVideos(DOJO_INFO.googleSheetCsvUrl)
    videos.value = result.videos
    dataSource.value = result.source
    isLoading.value = false
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  document.body.style.overflow = ''
})
</script>

<template>
  <section id="videos" class="band-ink section-pad">
    <div class="container">
      <div class="video-hub-top" v-reveal>
        <div>
          <div class="eyebrow">Video Archive</div>
          <h2 class="section-title">教學影音館</h2>
          <p class="section-lead">
            將道館 YouTube 頻道的教學、基本功、型（Kata）與對打日常系統整理，方便家長與學員隨時複習。
          </p>
        </div>
        <a
          :href="DOJO_INFO.youtubeUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-ghost-light"
        >
          前往官方 YouTube 頻道
        </a>
      </div>

      <div class="filter-bar" role="tablist" aria-label="影片分類篩選" v-reveal="{ delay: 80 }">
        <button
          v-for="cat in VIDEO_CATEGORIES"
          :key="cat"
          type="button"
          class="filter-pill"
          :class="{ active: activeCategory === cat }"
          role="tab"
          :aria-selected="activeCategory === cat"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div class="video-grid">
        <button
          v-for="(video, idx) in filteredVideos"
          :key="video.id"
          type="button"
          class="video-card"
          v-reveal="{ delay: (idx % 3) * 70 }"
          @click="openVideo(video)"
        >
          <div class="video-thumb">
            <img
              :src="getThumbnailUrl(video.id)"
              :alt="video.title"
              loading="lazy"
            />
            <span class="play-btn" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </div>
          <div class="video-info">
            <div class="video-cat">{{ video.category }}</div>
            <h3 class="video-title">{{ video.title }}</h3>
          </div>
        </button>
      </div>

      <div class="video-footer-row">
        <div>
          <span class="video-status-dot" aria-hidden="true"></span>
          <span v-if="isLoading">正在同步最新片單…</span>
          <span v-else-if="dataSource === 'sheet'">
            已連線至 Google 試算表動態片單（共 {{ videos.length }} 部）
          </span>
          <span v-else>
            目前顯示精選官方片單（共 {{ videos.length }} 部）
          </span>
        </div>
        <button type="button" class="text-link-btn" @click="openGuide">
          教練更新影片說明（Google 試算表後台）
        </button>
      </div>
    </div>

    <!-- Video Lightbox Modal -->
    <div
      v-if="activeVideo"
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-label="activeVideo.title"
      @click.self="closeModals"
    >
      <button
        type="button"
        class="modal-close"
        aria-label="關閉影片"
        @click="closeModals"
      >
        ×
      </button>
      <div class="video-modal-box">
        <div class="video-embed-wrap">
          <iframe
            :src="getEmbedUrl(activeVideo.id)"
            :title="activeVideo.title"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
        <h3 class="video-modal-title">
          {{ activeVideo.category }} — {{ activeVideo.title }}
        </h3>
      </div>
    </div>

    <!-- Coach CMS Guide Modal -->
    <div
      v-if="showGuide"
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="教練更新影片說明"
      @click.self="closeModals"
    >
      <button
        type="button"
        class="modal-close"
        aria-label="關閉說明"
        @click="closeModals"
      >
        ×
      </button>
      <div class="guide-modal-box">
        <div class="eyebrow" style="color: var(--vermilion)">Coach CMS</div>
        <h3>教練自己新增／更換影片（30 秒教學）</h3>
        <p style="margin: 0; color: var(--text-muted); font-size: 0.95rem">
          本站支援用 <strong>Google 試算表</strong> 當成極簡影片後台，免記密碼、手機就能改，貼上任何 YouTube 網址都會自動抓縮圖。
        </p>

        <ol class="guide-steps">
          <li>
            <strong>下載範本並匯入 Google 試算表：</strong>
            使用下方按鈕下載 <code>videos_sheet_template.csv</code>，在 Google 雲端硬碟上傳並用「Google 試算表」開啟。
          </li>
          <li>
            <strong>發布為 CSV 連結：</strong>
            在試算表上方點選「檔案 → 共用 → 發布到網路」，格式選擇「<strong>逗號分隔值 (.csv)</strong>」，複製產生的網址。
          </li>
          <li>
            <strong>貼進網站設定一次即可：</strong>
            把該 CSV 網址填入 <code>src/config/dojo.ts</code> 的 <code>googleSheetCsvUrl</code> 並推送更新。
          </li>
          <li>
            <strong>之後日常更新：</strong>
            教練只要打開 Google 試算表，新增一列貼上 YouTube 連結（任何格式皆可）或把不想顯示的影片改為 <code>N</code>，網站重整就會自動更新。
          </li>
        </ol>

        <code class="guide-code">
          分類,標題,YouTube連結,顯示<br />
          親子與日常,兒童班上課的情況,https://www.youtube.com/watch?v=J0M9sFZqg7I,Y
        </code>

        <div style="display: flex; flex-wrap: wrap; gap: 0.8rem">
          <a
            href="./videos_sheet_template.csv"
            download="videos_sheet_template.csv"
            class="btn btn-primary"
          >
            下載試算表範本 CSV
          </a>
          <button type="button" class="btn btn-outline-ink" @click="closeModals">
            我知道了
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
