<script setup lang="ts">
import { CHAPTERS, GAME_METRICS, OFFICIAL_LINKS, type ChapterItem } from '~/data/gameData'

useSeoMeta({
  title: 'Back in Culture — Gim Petualangan Edukatif 3D Kebudayaan Nusantara | BUDAYA GO! 2026',
  description: 'Jelajahi 5 chapter lintas zaman dari Jawa 1963, Bali 1932, Minangkabau 1895, hingga Sulawesi 1780 dalam gim 3D First-Person Godot 4 karya Tim Kita Gapake AI.',
  ogImage: '/images/posters/og_image_1200x630.jpg'
})

const route = useRoute()
const heroVideoRef = ref<HTMLVideoElement | null>(null)
const heroPaused = ref(false)
const playerRef = ref<{ jumpToGameplay: (sec: number) => void; openTrailer: (sec?: number) => void } | null>(null)

const initialSeek = computed<number | null>(() => {
  const t = Number(route.query.t)
  return Number.isFinite(t) && t >= 0 ? t : null
})

const initialTab = computed<'gameplay' | 'trailer' | 'showcase'>(() => {
  const tab = String(route.query.tab || '')
  if (tab === 'trailer' || tab === 'showcase') return tab
  return 'gameplay'
})

function toggleHeroVideo() {
  const el = heroVideoRef.value
  if (!el) return
  if (el.paused) {
    el.play().catch(() => {})
    heroPaused.value = false
  } else {
    el.pause()
    heroPaused.value = true
  }
}

function scrollAndPlayChapter(chapter: ChapterItem) {
  const target = document.getElementById('gameplay')
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  setTimeout(() => {
    playerRef.value?.jumpToGameplay(chapter.seekSec)
  }, 260)
}

function scrollToTrailer() {
  const target = document.getElementById('gameplay')
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  setTimeout(() => {
    playerRef.value?.openTrailer(0)
  }, 260)
}

const pillars = [
  {
    no: '01 / EKSPLORASI 3D',
    symbol: '⌖',
    title: 'First-Person & Senter Malam',
    desc: 'Susuri Desa Wonosari, lembah Subak, Nagari Rumah Gadang, hingga dermaga Padewakang secara langsung dengan siklus siang–malam.'
  },
  {
    no: '02 / MINI-GAME BUDAYA',
    symbol: '♫',
    title: '5 Permainan Tradisi Asli',
    desc: 'Tabuh Gamelan Jawa & Gong Kebyar, atur pintu air Subak, tenun Songket Pandai Sikek, dan baca gulungan Aksara Lontara.'
  },
  {
    no: '03 / NUSANTARA CODEX',
    symbol: '✳',
    title: '24 Entri 10 OPK Terkurasi',
    desc: 'Setiap artefak, arsitektur, dan dialog tokoh adat terbuka otomatis ke dalam Kitab Catatan berformat JSON modular.'
  }
]
</script>

<template>
  <div>
    <!-- HERO WITH LIVE SEAMLESS 5-WORLD LOOP VIDEO -->
    <section class="hero">
      <div class="hero-video-wrap">
        <video
          ref="heroVideoRef"
          class="hero-video"
          autoplay
          muted
          loop
          playsinline
          poster="/images/posters/poster_trailer_1920x1080.jpg"
        >
          <source src="/media/hero-loop.mp4" type="video/mp4">
        </video>
        <div class="hero-scrim" />
      </div>

      <div class="hero-content page-width">
        <div class="hero-badges">
          <span class="hero-pill">BUDAYA GO! 2026 · KEMENTERIAN KEBUDAYAAN RI</span>
          <span class="hero-pill pill-gold">v1.0 PLAYABLE · 5 CHAPTER + EPILOG</span>
        </div>

        <h1>Setiap masa<br>meninggalkan <em>jejak.</em></h1>
        <p class="hero-copy">
          Ketika sebuah Radio Tua menangkap frekuensi lintas zaman, Budi dan Seto terlempar ke lima era Nusantara.
          Jelajahi desa, mainkan tradisi, dan pulihkan <strong>Suara Nusantara</strong> sebelum ditelan Senyap.
        </p>

        <div class="hero-actions">
          <a class="button button-light" href="#gameplay">
            Tonton Playthrough Demo <span aria-hidden="true">▶</span>
          </a>
          <button type="button" class="button button-outline" @click="scrollToTrailer">
            Putar Official Trailer v3 <span aria-hidden="true">↗</span>
          </button>
          <NuxtLink class="text-link" to="/journey">
            <span class="play-icon" aria-hidden="true">⌖</span> Peta 5 Pulau
          </NuxtLink>
        </div>

        <div class="hero-partner-bar">
          <img src="/images/logos/logo-kemenbud-dark.png" alt="Kementerian Kebudayaan RI" class="hero-partner-logo">
          <span class="hero-partner-sep" aria-hidden="true" />
          <img src="/images/logos/logo-budayago-dark.png" alt="BUDAYA GO! 2026" class="hero-partner-logo hero-partner-bgo">
          <span class="hero-partner-sep" aria-hidden="true" />
          <img src="/images/logos/logo-smk-telkom-dark.png" alt="SMK Telkom Sidoarjo" class="hero-partner-logo hero-partner-smk">
        </div>
      </div>

      <div class="hero-bottom-bar page-width">
        <div class="hero-caption-inline">
          <span class="caption-dot" />
          <span>100% REKAMAN REAL-TIME 3D GODOT 4 · JAWA 1963 · BALI 1932 · MINANGKABAU 1895 · SULAWESI 1780</span>
        </div>
        <button type="button" class="hero-motion-btn" @click="toggleHeroVideo">
          {{ heroPaused ? '▶ Putar Latar' : '❚❚ Jeda Latar' }}
        </button>
      </div>
    </section>

    <!-- TELEMETRY STRIP -->
    <section class="metrics-band">
      <div class="page-width metrics-grid">
        <article v-for="m in GAME_METRICS" :key="m.label" class="metric-item">
          <strong class="metric-value">{{ m.value }}</strong>
          <span class="metric-label">{{ m.label }}</span>
          <p class="metric-detail">{{ m.detail }}</p>
        </article>
      </div>
    </section>

    <!-- #GAMEPLAY INTERACTIVE SCREENING ROOM -->
    <section id="gameplay" class="intro-section section-pad">
      <div class="page-width intro-grid">
        <div>
          <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> REKAMAN GAMEPLAY &amp; TRAILER RESMI</p>
          <h2>Budaya bukan sekadar<br>diceritakan — <em>tapi dijalani.</em></h2>
        </div>
        <div class="intro-copy">
          <p>
            Pilih tontonan langsung di bawah ini: mulai dari <strong>Playthrough Demo Sinematik (3:21)</strong>
            dengan loncatan segmen antar-chapter, <strong>Official Trailer v3 (96 BPM · 8D Nusantara)</strong>,
            hingga <strong>Video Showcase BUDAYA GO! 2026</strong>.
          </p>
          <NuxtLink class="arrow-link" to="/culture">Buka 24 Entri Nusantara Codex <span aria-hidden="true">↗</span></NuxtLink>
        </div>
      </div>

      <div class="page-width gameplay-card">
        <MediaShowcasePlayer
          ref="playerRef"
          :initial-tab="initialTab"
          :initial-seek="initialSeek"
        />
      </div>
    </section>

    <!-- INTERACTIVE RADIO TUA ARCHIPELAGO DASHBOARD -->
    <section class="radio-section section-pad">
      <div class="page-width">
        <div class="section-heading">
          <div>
            <p class="eyebrow"><span class="eyebrow-line" /> DASHBOARD INTERAKTIF RADIO TUA</p>
            <h2>5 Pulau, 5 Zaman.<br><em>Satu Frekuensi.</em></h2>
          </div>
          <p class="section-side-copy">
            Klik pulau atau titik frekuensi di peta Nusantara untuk membuka berkas tiap chapter, melihat 4 Act, mini-game budaya, lalu melompat langsung ke rekaman gameplay-nya.
          </p>
        </div>

        <RadioMap @watch-chapter="scrollAndPlayChapter" />
      </div>
    </section>

    <!-- 5 CHAPTER GALLERY CARDS -->
    <section class="chapter-section section-pad">
      <div class="page-width">
        <div class="section-heading">
          <div>
            <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> LIMA BABAK PLAYABLE + EPILOG 2026</p>
            <h2>Jejak Nusantara yang<br>siap <em>dijelajahi.</em></h2>
          </div>
          <NuxtLink class="arrow-link" to="/journey">Lihat rincian 5 Chapter <span aria-hidden="true">↗</span></NuxtLink>
        </div>

        <div class="chapter-grid-five">
          <article
            v-for="chapter in CHAPTERS"
            :key="chapter.id"
            class="chapter-card"
            @click="scrollAndPlayChapter(chapter)"
          >
            <div class="chapter-art">
              <img :src="chapter.image" :alt="chapter.title" loading="lazy">
              <span class="chapter-no">CH {{ chapter.number }} · {{ chapter.year }}</span>
              <span class="chapter-freq">{{ chapter.frequency }}</span>
              <span class="chapter-play-badge">▶ Tonton</span>
            </div>
            <div class="chapter-card-meta">
              <p class="chapter-place">{{ chapter.island }} · {{ chapter.minigame }}</p>
              <h3>{{ chapter.title }}</h3>
              <p class="chapter-excerpt">{{ chapter.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- CORE PILLARS -->
    <section class="features-section section-pad">
      <div class="page-width">
        <div class="section-heading">
          <div>
            <p class="eyebrow"><span class="eyebrow-line" /> TEMUKAN DUNIA DI BALIK FREKUENSI</p>
            <h2>Lebih dari sekadar<br><em>perjalanan.</em></h2>
          </div>
          <p class="section-side-copy">
            Dibangun dengan Godot Engine 4 (Lisensi MIT), gaya visual <em>Kitab Lontar</em>, serta pemetaan resmi 10 Objek Pemajuan Kebudayaan (UU No. 5/2017).
          </p>
        </div>
        <div class="feature-grid">
          <article v-for="p in pillars" :key="p.no" class="feature-card">
            <span class="feature-number">{{ p.no }}</span>
            <span class="feature-icon" aria-hidden="true">{{ p.symbol }}</span>
            <h3>{{ p.title }}</h3>
            <p>{{ p.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- CLOSING CTA -->
    <section class="closing-cta">
      <div class="closing-inner page-width">
        <p class="eyebrow"><span class="eyebrow-line" /> TIM KITA GAPAKE AI · BUDAYA GO! 2026</p>
        <h2>Frekuensi Nusantara<br>memanggil <em>namamu.</em></h2>
        <p class="closing-sub">
          Pelajari rancangan bisnis, bukti uji QA, dan materi presentasi lengkap kami melalui berkas resmi BUDAYA GO! 2026.
        </p>
        <div class="closing-actions">
          <a class="button button-light" :href="OFFICIAL_LINKS.pitchDeck" target="_blank" rel="noopener noreferrer">
            Buka Pitch Deck (12 Slide) <span aria-hidden="true">↗</span>
          </a>
          <a class="button button-outline" :href="OFFICIAL_LINKS.instagram" target="_blank" rel="noopener noreferrer">
            Instagram @backin.culture <span aria-hidden="true">↗</span>
          </a>
          <NuxtLink class="button button-outline" to="/about">
            Tentang Tim &amp; Teknis <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
