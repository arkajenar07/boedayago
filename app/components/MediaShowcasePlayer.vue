<script setup lang="ts">
import { OFFICIAL_LINKS, PLAYTHROUGH_CUES, TRAILER_CUES, type VideoCue } from '~/data/gameData'

type MediaTab = 'gameplay' | 'trailer' | 'showcase'

const props = withDefaults(defineProps<{
  initialTab?: MediaTab
  initialSeek?: number | null
}>(), {
  initialTab: 'gameplay',
  initialSeek: null
})

const activeTab = ref<MediaTab>(props.initialTab)
const videoRef = ref<HTMLVideoElement | null>(null)
const currentTime = ref(0)
const duration = ref(0)
const isPlaying = ref(false)
const pendingSeek = ref<number | null>(props.initialSeek)

const currentCues = computed<VideoCue[]>(() => {
  if (activeTab.value === 'gameplay') return PLAYTHROUGH_CUES
  if (activeTab.value === 'trailer') return TRAILER_CUES
  return []
})

const activeCue = computed<VideoCue | null>(() => {
  const cues = currentCues.value
  if (!cues.length) return null
  let found = cues[0] ?? null
  for (const cue of cues) {
    if (currentTime.value >= cue.timeSec - 0.5) {
      found = cue
    }
  }
  return found
})

const videoSrc = computed(() => {
  if (activeTab.value === 'trailer') return '/media/trailer.mp4'
  return '/media/gameplay-demo.mp4'
})

const videoPoster = computed(() => {
  if (activeTab.value === 'trailer') return '/images/posters/poster_trailer_1920x1080.jpg'
  return '/images/posters/poster_gameplay_1920x1080.jpg'
})

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

function selectTab(tab: MediaTab, seekSec?: number) {
  if (activeTab.value !== tab) {
    activeTab.value = tab
    currentTime.value = seekSec ?? 0
    isPlaying.value = false
    pendingSeek.value = seekSec ?? null
    nextTick(() => {
      if (videoRef.value && tab !== 'showcase') {
        videoRef.value.load()
        if (seekSec !== undefined) {
          applySeekAndPlay(seekSec)
        }
      }
    })
  } else if (seekSec !== undefined) {
    applySeekAndPlay(seekSec)
  }
}

function applySeekAndPlay(sec: number) {
  const el = videoRef.value
  if (!el) {
    pendingSeek.value = sec
    return
  }
  const runSeek = () => {
    el.currentTime = sec
    currentTime.value = sec
    pendingSeek.value = null
    el.play().catch(() => {})
  }
  if (el.readyState >= 1) {
    runSeek()
  } else {
    pendingSeek.value = sec
    el.load()
  }
}

function onLoadedMetadata() {
  const el = videoRef.value
  if (!el) return
  duration.value = el.duration || 0
  if (pendingSeek.value !== null) {
    el.currentTime = pendingSeek.value
    currentTime.value = pendingSeek.value
    pendingSeek.value = null
    el.play().catch(() => {})
  }
}

function onTimeUpdate() {
  if (videoRef.value) {
    currentTime.value = videoRef.value.currentTime
  }
}

function onSeekClick(cue: VideoCue) {
  applySeekAndPlay(cue.timeSec)
}

watch(() => props.initialSeek, (val) => {
  if (val !== null && val !== undefined) {
    selectTab('gameplay', val)
  }
})

defineExpose({
  jumpToGameplay(sec: number) {
    selectTab('gameplay', sec)
  },
  openTrailer(sec?: number) {
    selectTab('trailer', sec)
  }
})
</script>

<template>
  <div class="screening-deck">
    <div class="screening-tabs" role="tablist" aria-label="Pilih video Back in Culture">
      <button
        type="button"
        role="tab"
        class="screening-tab"
        :class="{ 'is-active': activeTab === 'gameplay' }"
        :aria-selected="activeTab === 'gameplay'"
        @click="selectTab('gameplay')"
      >
        <span class="tab-code">01</span>
        <span class="tab-text">
          <strong>Playthrough Demo (Full Gameplay)</strong>
          <small>3:21 · 100% Rekaman Gameplay Asli 5 Chapter</small>
        </span>
      </button>

      <button
        type="button"
        role="tab"
        class="screening-tab"
        :class="{ 'is-active': activeTab === 'trailer' }"
        :aria-selected="activeTab === 'trailer'"
        @click="selectTab('trailer')"
      >
        <span class="tab-code">02</span>
        <span class="tab-text">
          <strong>Official Trailer v3 (96 BPM)</strong>
          <small>1:57 · Musik Original 8D Nusantara &amp; Hook 5 Zaman</small>
        </span>
      </button>

      <button
        type="button"
        role="tab"
        class="screening-tab"
        :class="{ 'is-active': activeTab === 'showcase' }"
        :aria-selected="activeTab === 'showcase'"
        @click="selectTab('showcase')"
      >
        <span class="tab-code">03</span>
        <span class="tab-text">
          <strong>Video Showcase BUDAYA GO! 2026</strong>
          <small>3:55 · Presentasi Produk, Dampak &amp; Potensi</small>
        </span>
      </button>
    </div>

    <div class="screening-stage">
      <div class="stage-topbar">
        <div class="stage-status">
          <span class="live-dot" :class="{ 'is-playing': isPlaying || activeTab === 'showcase' }" />
          <span v-if="activeTab === 'gameplay'">PLAYTHROUGH DEMO · FIRST-PERSON GODOT 4</span>
          <span v-else-if="activeTab === 'trailer'">OFFICIAL TRAILER v3 · 96 BPM · 8D AUDIO SCORE</span>
          <span v-else>VIDEO SHOWCASE RESMI · LAMPIRAN 2B BUDAYA GO! 2026</span>
        </div>
        <div class="stage-meta-right">
          <span v-if="activeTab !== 'showcase'" class="timecode-pill">
            {{ formatClock(currentTime) }} / {{ formatClock(duration || (activeTab === 'gameplay' ? 201 : 117)) }}
          </span>
          <a
            :href="activeTab === 'showcase' ? OFFICIAL_LINKS.youtubeShowcase : OFFICIAL_LINKS.youtubeTrailer"
            target="_blank"
            rel="noopener noreferrer"
            class="yt-ext-link"
          >
            Buka YouTube HD ↗
          </a>
        </div>
      </div>

      <div v-if="activeTab !== 'showcase'" class="video-frame">
        <video
          :key="activeTab"
          ref="videoRef"
          class="gameplay-video"
          controls
          playsinline
          preload="metadata"
          :poster="videoPoster"
          @loadedmetadata="onLoadedMetadata"
          @timeupdate="onTimeUpdate"
          @play="isPlaying = true"
          @pause="isPlaying = false"
          @ended="isPlaying = false"
        >
          <source :src="videoSrc" type="video/mp4">
          Browser Anda tidak mendukung pemutaran video HTML5.
        </video>
      </div>

      <div v-else class="video-frame embed-frame">
        <iframe
          :src="OFFICIAL_LINKS.youtubeShowcaseEmbed"
          title="Video Showcase Back in Culture — BUDAYA GO! 2026"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        />
      </div>

      <div v-if="activeTab !== 'showcase' && activeCue" class="cue-console">
        <div class="cue-now">
          <span class="cue-now-tag">SEGMEN AKTIF · {{ activeCue.timeLabel }}</span>
          <p class="cue-now-title">
            <strong>{{ activeCue.title }}</strong> — {{ activeCue.subtitle }}
          </p>
        </div>

        <div class="cue-rail" role="list" aria-label="Lompat ke segmen video">
          <button
            v-for="cue in currentCues"
            :key="cue.id"
            type="button"
            class="cue-chip"
            :class="{ 'is-current': activeCue?.id === cue.id }"
            @click="onSeekClick(cue)"
          >
            <span class="cue-time">{{ cue.timeLabel }}</span>
            <span class="cue-label">{{ cue.title }}</span>
          </button>
        </div>
      </div>

      <div v-else class="cue-console showcase-notes">
        <div class="showcase-pill-grid">
          <div><span>01</span> Pengenalan Produk &amp; 10 OPK</div>
          <div><span>02</span> Demonstrasi Gameplay 5 Chapter</div>
          <div><span>03</span> Manfaat Pelajar, Guru P5 &amp; Museum</div>
          <div><span>04</span> Keunikan Kitab Lontar &amp; Arsitektur JSON</div>
          <div><span>05</span> Bukti QA 169/169 &amp; Optimasi VRAM −41%</div>
          <div><span>06</span> Cultural Power &amp; Model Bisnis Hibrida</div>
        </div>
      </div>
    </div>

    <div class="gameplay-caption">
      <span>100% IN-ENGINE GODOT 4 · TANPA GAMBAR AI</span>
      <span>BACK IN CULTURE v1.0</span>
      <span>5 CHAPTER · 4 PULAU · 5 MINI-GAME BUDAYA</span>
    </div>
  </div>
</template>
