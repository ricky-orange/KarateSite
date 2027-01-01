<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import VideoHub from './components/VideoHub.vue'
import {
  DOJO_INFO,
  EXCHANGE_SECTION,
  FEATURED_PROGRAMS,
  GALLERY_ITEMS,
  SCHEDULE_ITEMS,
  type GalleryItem,
} from './config/dojo'

const isScrolled = ref(false)
const scrollProgress = ref(0)
const heroParallax = ref(0)
const heroBlur = ref(0)
const heroTextOpacity = ref(1)
const heroTextShift = ref(0)
const mobileMenuOpen = ref(false)
const activePhoto = ref<GalleryItem | null>(null)
const img = (name: string) => `./images/${name}`

function onScroll() {
  const y = window.scrollY
  const vh = Math.max(window.innerHeight, 600)
  isScrolled.value = y > 48
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0
  const heroRatio = Math.min(1, Math.max(0, y / (vh * 0.85)))
  heroParallax.value = Math.min(y * 0.36, 260)
  heroBlur.value = Number((heroRatio * 12).toFixed(2))
  heroTextOpacity.value = Number(Math.max(0, 1 - heroRatio * 1.25).toFixed(3))
  heroTextShift.value = Math.round(heroRatio * -46)
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

function openPhoto(item: GalleryItem) {
  activePhoto.value = item
  document.body.style.overflow = 'hidden'
}

function closePhoto() {
  activePhoto.value = null
  document.body.style.overflow = ''
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && activePhoto.value) {
    closePhoto()
  }
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeyDown)
  document.body.style.overflow = ''
})
</script>

<template>
  <div>
    <!-- Scroll Progress Hairline -->
    <div
      class="scroll-progress"
      :style="{ width: `${scrollProgress}%` }"
      aria-hidden="true"
    ></div>

    <!-- Navigation -->
    <header class="site-header" :class="{ scrolled: isScrolled || mobileMenuOpen }">
      <div class="container header-inner">
        <a href="#top" class="brand" @click="closeMobileMenu">
          <img
            :src="img('hanko-seal.png')"
            alt="文化空手印章"
            class="hanko-seal-img"
            width="40"
            height="40"
          />
          <span class="brand-text">
            <span class="brand-name">{{ DOJO_INFO.name }}</span>
            <span class="brand-sub">{{ DOJO_INFO.englishName }}</span>
          </span>
        </a>

        <nav class="nav-links" aria-label="主選單">
          <a href="#winter-camp">寒假班</a>
          <a href="#philosophy">道館精神</a>
          <a href="#programs">課程特色</a>
          <a href="#videos">教學影音</a>
          <a href="#gallery">道場紀實</a>
          <a href="#exchange">對外交流</a>
          <a href="#contact" class="nav-cta">課表與聯絡</a>
        </nav>

        <button
          type="button"
          class="menu-toggle"
          aria-label="開啟選單"
          :aria-expanded="mobileMenuOpen"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg v-if="!mobileMenuOpen" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <div class="mobile-drawer" :class="{ open: mobileMenuOpen }">
        <a href="#winter-camp" @click="closeMobileMenu">寒假班招生中</a>
        <a href="#philosophy" @click="closeMobileMenu">道館精神</a>
        <a href="#programs" @click="closeMobileMenu">兒童空手道與護身武道</a>
        <a href="#videos" @click="closeMobileMenu">教學影音館</a>
        <a href="#gallery" @click="closeMobileMenu">道場紀實</a>
        <a href="#exchange" @click="closeMobileMenu">國際與對外交流</a>
        <a href="#contact" @click="closeMobileMenu">課表、交通與聯絡</a>
      </div>
    </header>

    <main id="top">
      <!-- 1. Hero (Cinematic Dark) -->
      <section class="hero">
        <div class="hero-media">
          <div
            class="hero-media-parallax"
            :style="{
              transform: `translate3d(0, ${heroParallax}px, 0) scale(${1 + heroBlur * 0.005})`,
              filter: `blur(${heroBlur}px)`,
              opacity: Math.max(0.32, 1 - heroBlur * 0.055),
            }"
          >
            <img
              :src="img('hero.jpg')"
              alt="高雄文化空手道館學員與教練同步練習"
            />
          </div>
        </div>
        <div class="hero-scrim" aria-hidden="true"></div>

        <div
          class="container hero-content"
          :style="{
            opacity: heroTextOpacity,
            transform: `translate3d(0, ${heroTextShift}px, 0)`,
            filter: `blur(${(heroBlur * 0.65).toFixed(2)}px)`,
          }"
        >
          <div class="hero-kicker">{{ DOJO_INFO.lineage }}・高雄</div>
          <h1 class="hero-title">{{ DOJO_INFO.name }}</h1>
          <p class="hero-tagline">{{ DOJO_INFO.tagline }}</p>
          <p class="hero-desc">{{ DOJO_INFO.heroSubtitle }}</p>

          <div class="hero-actions">
            <a :href="DOJO_INFO.phoneHref" class="btn btn-primary">
              來電預約體驗 {{ DOJO_INFO.phoneDisplay }}
            </a>
            <a href="#winter-camp" class="btn btn-ghost-light">
              寒假班招生中（早上 09:30）
            </a>
          </div>

          <div class="hero-meta">
            <div>
              <strong>道館位置</strong>
              {{ DOJO_INFO.address }}
            </div>
            <div>
              <strong>平日上課</strong>
              19:30 ～ 21:00
            </div>
            <div>
              <strong>週六上課</strong>
              09:30 ～ 11:00 ／ 19:30 ～ 21:00
            </div>
          </div>
        </div>
      </section>

      <div class="mist-seam mist-seam-to-paper" aria-hidden="true"></div>

      <!-- 2. Winter Camp Spotlight (Warm Paper) -->
      <section id="winter-camp" class="band-paper section-pad">
        <div class="container">
          <article class="camp-card" v-reveal="{ variant: 'scale' }">
            <div class="camp-media">
              <img
                :src="img('mood-gi.jpg')"
                alt="折疊整齊的空手道服與黑帶，晨光灑落溫潤木地板"
                v-parallax="{ speed: -0.14, scale: 1.2 }"
              />
              <span class="camp-badge">寒假班招生中</span>
            </div>

            <div class="camp-body">
              <div class="eyebrow">Winter Program</div>
              <h2 class="section-title">把這個寒假，留給專注與成長</h2>
              <p class="section-lead">
                不需要武術基礎，從最基本的禮節、站姿與身體協調出發，陪孩子度過充實有精神的早晨。
              </p>

              <div class="camp-time-box">
                <div class="camp-time-label">寒假班專屬時段</div>
                <div class="camp-time-value">早上 09:30 ～ 11:00</div>
              </div>

              <ul class="camp-points">
                <li>零基礎友善，適合初次接觸空手道的孩子與親子家庭</li>
                <li>融合傳統禮儀與現代運動學理，循序漸進訓練核心與協調</li>
                <li>小班細心指導，重視安全防護與正確發力習慣</li>
              </ul>

              <div class="camp-actions">
                <a :href="DOJO_INFO.phoneHref" class="btn btn-primary">
                  撥打 {{ DOJO_INFO.phoneDisplay }} 報名
                </a>
                <a
                  :href="DOJO_INFO.facebookUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-outline-ink"
                >
                  前往 Facebook 私訊詢問
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- 3. Philosophy & Lineage (Paper) -->
      <section id="philosophy" class="band-paper section-pad" style="padding-top: 0">
        <div class="container philosophy-grid">
          <div class="philosophy-photo" v-reveal="{ variant: 'left' }">
            <div class="philosophy-photo-frame">
              <img
                :src="img('story.jpg')"
                alt="教練與小黃帶學員在戰氣掛軸前微笑對拳"
                v-parallax="{ speed: -0.13, scale: 1.18 }"
              />
            </div>
            <div class="philosophy-caption">
              在嚴謹與溫度之間，陪孩子建立一輩子受用的身體與品格。
            </div>
          </div>

          <div v-reveal="{ variant: 'right', delay: 100 }">
            <div class="eyebrow">Philosophy</div>
            <h2 class="section-title">
              松濤流的沉穩底蘊，<br />
              結合現代運動學理的科學訓練
            </h2>
            <p class="section-lead">
              空手道不只是揮拳與踢腿。在高雄文化空手道館，我們從每一次進場鞠躬、呼吸與重心調整開始，讓孩子與大人都能在安全、有條理的環境中持續進步。
            </p>

            <div class="pillars">
              <div class="pillar">
                <div class="pillar-num">01</div>
                <div>
                  <h3>修身與禮節</h3>
                  <p>尊重師長、愛護道友，透過重複且專注的練習，培養穩定情緒與自律習慣。</p>
                </div>
              </div>
              <div class="pillar">
                <div class="pillar-num">02</div>
                <div>
                  <h3>護身與實戰應用</h3>
                  <p>從距離感、反應速度到基礎防身脫困，建立冷靜判斷與自我保護的能力。</p>
                </div>
              </div>
              <div class="pillar">
                <div class="pillar-num">03</div>
                <div>
                  <h3>現代運動學理</h3>
                  <p>拆解切腰、重心配置與中軸穩定，減少錯誤代償與受傷風險，讓不同年齡都能學得扎實。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Family & Programs (Soft Recessed Paper) -->
      <section id="programs" class="band-paper-deep section-pad">
        <div class="container">
          <div class="section-head-center" v-reveal>
            <div class="eyebrow">For Families</div>
            <h2 class="section-title">陪孩子一步一步，看見自己的改變</h2>
            <p class="section-lead">
              我們重視每一個階段的基礎與成就感，從第一記正拳到第一條色帶，讓學習成為孩子期待的每週時光。
            </p>
          </div>

          <!-- Coach Spotlight: PROGRAM 01 兒童空手道 & PROGRAM 02 護身武道 -->
          <div class="featured-programs-grid">
            <div
              v-for="(prog, idx) in FEATURED_PROGRAMS"
              :key="prog.code"
              class="featured-program-block"
              v-reveal="idx * 120"
            >
              <div class="featured-program-head">
                <div class="featured-program-code">{{ prog.code }}</div>
                <h3 class="featured-program-heading">{{ prog.sectionTitle }}</h3>
              </div>
              <article class="featured-program-card">
                <button
                  type="button"
                  class="featured-program-media"
                  :aria-label="`檢視大圖：${prog.sectionTitle}`"
                  @click="
                    openPhoto({
                      src: prog.src,
                      alt: prog.alt,
                      caption: `${prog.headline} — ${prog.description}`,
                      tag: prog.sectionTitle,
                      layout: prog.aspect === 'wide' ? 'wide' : 'portrait',
                    })
                  "
                >
                  <img
                    :src="prog.src"
                    :alt="prog.alt"
                    v-parallax="{ speed: idx === 0 ? -0.1 : -0.13, scale: 1.16 }"
                  />
                </button>
                <div class="featured-program-body">
                  <div class="program-tag">{{ prog.tag }}</div>
                  <h4>{{ prog.headline }}</h4>
                  <p>{{ prog.description }}</p>
                </div>
              </article>
            </div>
          </div>

          <div class="programs-grid">
            <article class="program-card" v-reveal="0">
              <div class="program-card-media">
                <img
                  :src="img('kids-lineup.jpg')"
                  alt="四位小朋友在道館排成一列練習正拳"
                  v-parallax="{ speed: -0.11, scale: 1.18 }"
                />
              </div>
              <div class="program-card-body">
                <div class="program-tag">兒童與基礎班</div>
                <h3>專注力・協調性・基本禮儀</h3>
                <p>
                  以清楚好懂的步驟帶領孩子認識站姿、出拳與呼吸節奏，在團體練習中學會傾聽與配合。
                </p>
              </div>
            </article>

            <article class="program-card" v-reveal="110">
              <div class="program-card-media">
                <img
                  :src="img('belt-ceremony.jpg')"
                  alt="教練將黃帶授予晉級的小學員"
                  v-parallax="{ speed: -0.14, scale: 1.2 }"
                />
              </div>
              <div class="program-card-body">
                <div class="program-tag">分級與升帶</div>
                <h3>讓每一次努力都被看見</h3>
                <p>
                  透過清楚的級位與型（Kata）目標，孩子在一次次晉級中累積真實的自信心，而非空泛的鼓勵。
                </p>
              </div>
            </article>

            <article class="program-card" v-reveal="220">
              <div class="program-card-media">
                <img
                  :src="img('kids-practice.jpg')"
                  alt="兒童與道館成員專注進行團體練習"
                  v-parallax="{ speed: -0.09, scale: 1.16 }"
                />
              </div>
              <div class="program-card-body">
                <div class="program-tag">團體實練與反應</div>
                <h3>在切磋中建立節奏與膽識</h3>
                <p>
                  由師長親自示範引導，從距離感、攻防節奏到實戰專注度，陪伴親子與各年齡學員穩定成長。
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- 5. YouTube Cinema Hub (Dark + Google Sheet CMS) -->
      <div class="mist-seam mist-seam-to-ink" aria-hidden="true"></div>
      <VideoHub />

      <div class="mist-seam mist-seam-ink-to-paper" aria-hidden="true"></div>
      <!-- 6. Photo Gallery (Warm Paper) -->
      <section id="gallery" class="band-paper section-pad">
        <div class="container">
          <div class="section-head-center" v-reveal>
            <div class="eyebrow">Moments</div>
            <h2 class="section-title">道場紀實</h2>
            <p class="section-lead">
              沒有華麗浮誇的擺拍，只有每一堂課裡專注的眼神、彼此扶持的身影與汗水。
            </p>
          </div>

          <div class="gallery-grid">
            <button
              v-for="(item, idx) in GALLERY_ITEMS"
              :key="item.src"
              type="button"
              class="gallery-tile"
              :class="{ 'tile-wide': item.layout === 'wide' }"
              v-reveal="{ variant: 'scale', delay: (idx % 3) * 80 }"
              @click="openPhoto(item)"
            >
              <img
                :src="item.src"
                :alt="item.alt"
                loading="lazy"
                v-parallax="{ speed: idx % 2 === 0 ? -0.1 : -0.14, scale: 1.18 }"
              />
              <div class="gallery-overlay">
                <span>{{ item.tag }}</span>
                <p>{{ item.caption }}</p>
              </div>
            </button>
          </div>
        </div>
      </section>

      <!-- 6.5 International & Dojo Exchange (Unified Single Block) -->
      <section id="exchange" class="band-paper-deep section-pad">
        <div class="container">
          <div class="section-head-center" v-reveal>
            <div class="eyebrow">Exchange &amp; Fellowship</div>
            <h2 class="section-title">國際與對外交流</h2>
          </div>

          <article class="exchange-feature-card" v-reveal="{ variant: 'scale' }">
            <div class="exchange-mosaic">
              <button
                v-for="(photo, idx) in EXCHANGE_SECTION.photos"
                :key="photo.src"
                type="button"
                class="exchange-mosaic-tile"
                :aria-label="`檢視大圖：${photo.alt}`"
                @click="
                  openPhoto({
                    src: photo.src,
                    alt: photo.alt,
                    caption: photo.caption,
                    tag: EXCHANGE_SECTION.tag,
                    layout: photo.layout,
                  })
                "
              >
                <img
                  :src="photo.src"
                  :alt="photo.alt"
                  loading="lazy"
                  v-parallax="{ speed: idx % 2 === 0 ? -0.08 : -0.11, scale: 1.14 }"
                />
                <span class="exchange-mosaic-caption">{{ photo.caption }}</span>
              </button>
            </div>

            <div class="exchange-feature-body">
              <div class="program-tag">{{ EXCHANGE_SECTION.tag }}</div>
              <h3>{{ EXCHANGE_SECTION.title }}</h3>
              <p>{{ EXCHANGE_SECTION.description }}</p>
            </div>
          </article>
        </div>
      </section>

      <!-- 7. Schedule, Map & Contact (Dark Closing Band) -->
      <section id="contact" class="band-ink section-pad">
        <div class="container">
          <div class="video-hub-top" style="margin-bottom: 2.2rem" v-reveal>
            <div>
              <div class="eyebrow">Schedule &amp; Visit</div>
              <h2 class="section-title">上課時間與交通資訊</h2>
              <p class="section-lead">
                歡迎先來電預約體驗，或直接到館感受上課氛圍。
              </p>
            </div>
            <a :href="DOJO_INFO.phoneHref" class="btn btn-primary">
              立即致電 {{ DOJO_INFO.phoneDisplay }}
            </a>
          </div>

          <div class="schedule-grid">
            <div
              v-for="(slot, idx) in SCHEDULE_ITEMS"
              :key="slot.label"
              class="schedule-card"
              :class="{ 'is-camp': slot.highlight }"
              v-reveal="idx * 80"
            >
              <div class="schedule-label">{{ slot.label }}</div>
              <div class="schedule-day">{{ slot.day }}</div>
              <div class="schedule-time">{{ slot.time }}</div>
              <div class="schedule-note">{{ slot.note }}</div>
            </div>
          </div>

          <div class="contact-grid" v-reveal="{ delay: 120 }">
            <div class="contact-list">
              <div class="contact-item">
                <div class="contact-item-label">Address｜道館地址</div>
                <a
                  :href="DOJO_INFO.googleMapUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="contact-item-value"
                >
                  {{ DOJO_INFO.address }} ↗
                </a>
              </div>

              <div class="contact-item">
                <div class="contact-item-label">Phone｜聯絡電話</div>
                <a :href="DOJO_INFO.phoneHref" class="contact-item-value">
                  {{ DOJO_INFO.phoneDisplay }}
                </a>
              </div>

              <div class="contact-item">
                <div class="contact-item-label">Lineage｜流派與理念</div>
                <div class="contact-item-value" style="pointer-events: none">
                  {{ DOJO_INFO.lineage }}・{{ DOJO_INFO.tagline }}
                </div>
              </div>

              <div class="contact-item" style="border-bottom: none; padding-bottom: 0">
                <div class="contact-item-label">Social｜社群頻道</div>
                <div class="social-row">
                  <a
                    :href="DOJO_INFO.facebookUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="social-chip"
                  >
                    Facebook 高雄文化空手道館
                  </a>
                  <a
                    :href="DOJO_INFO.instagramUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="social-chip"
                  >
                    Instagram {{ DOJO_INFO.instagramHandle }}
                  </a>
                  <a
                    :href="DOJO_INFO.youtubeUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="social-chip"
                  >
                    YouTube 教學頻道
                  </a>
                </div>
              </div>
            </div>

            <div class="map-frame">
              <iframe
                :src="DOJO_INFO.googleMapEmbedUrl"
                title="高雄文化空手道館 Google 地圖"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container">
        © {{ new Date().getFullYear() }} {{ DOJO_INFO.name }} · {{ DOJO_INFO.lineage }} · {{ DOJO_INFO.address }}
      </div>
    </footer>

    <!-- Gallery Lightbox -->
    <div
      v-if="activePhoto"
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-label="activePhoto.alt"
      @click.self="closePhoto"
    >
      <button
        type="button"
        class="modal-close"
        aria-label="關閉照片"
        @click="closePhoto"
      >
        ×
      </button>
      <div class="lightbox-img-wrap">
        <img :src="activePhoto.src" :alt="activePhoto.alt" />
        <p>{{ activePhoto.tag }} — {{ activePhoto.caption }}</p>
      </div>
    </div>
  </div>
</template>
