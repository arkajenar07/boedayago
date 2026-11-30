<script setup lang="ts">
import { CHAPTERS, RADIO_MAP_HUBS, RADIO_MAP_ISLANDS, type ChapterItem } from '~/data/gameData'

const emit = defineEmits<{
  watchChapter: [chapter: ChapterItem]
}>()

const selectedId = ref<string>(CHAPTERS[0]!.id)

const selectedChapter = computed<ChapterItem>(() => {
  return CHAPTERS.find((c) => c.id === selectedId.value) ?? CHAPTERS[0]!
})

const routeOrder = [
  'ch1_jawa_1963',
  'ch2_bali_1932',
  'ch3_minangkabau_1895',
  'ch4_sulawesi_1780',
  'ch5_konvergensi'
]

const routePaths = computed(() => {
  const paths: { id: string; d: string; active: boolean }[] = []
  const selIdx = routeOrder.indexOf(selectedId.value)
  for (let i = 0; i < routeOrder.length - 1; i++) {
    const a = RADIO_MAP_HUBS[routeOrder[i]!]!
    const b = RADIO_MAP_HUBS[routeOrder[i + 1]!]!
    const dist = Math.hypot(b.x - a.x, b.y - a.y)
    const cx = (a.x + b.x) / 2
    const cy = (a.y + b.y) / 2 - Math.min(90, dist * 0.28)
    paths.push({
      id: `${routeOrder[i]}-${routeOrder[i + 1]}`,
      d: `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`,
      active: i < selIdx
    })
  }
  return paths
})

function selectChapter(id: string) {
  selectedId.value = id
}
</script>

<template>
  <div class="radio-dashboard">
    <div class="radio-map-pane">
      <div class="radio-pane-header">
        <div>
          <span class="radio-badge">RADIO TUA · PETA FREKUENSI NUSANTARA</span>
          <h3>Pilih Pulau &amp; Zaman</h3>
        </div>
        <div class="radio-dial-readout">
          <span class="dial-label">FREKUENSI AKTIF</span>
          <strong>{{ selectedChapter.frequency }} · {{ selectedChapter.year }}</strong>
        </div>
      </div>

      <div class="radio-svg-wrap">
        <svg viewBox="0 0 820 380" class="radio-svg" role="img" aria-label="Peta interaktif 5 era Nusantara pada Radio Tua Back in Culture">
          <defs>
            <pattern id="seaGrid" width="36" height="36" patternUnits="userSpaceOnUse">
              <path d="M 36 0 L 0 0 0 36" fill="none" stroke="rgba(255,255,255,0.045)" stroke-width="1" />
            </pattern>
            <filter id="hubGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <!-- Nusantara Night Sea -->
          <rect width="820" height="380" rx="12" fill="#18333A" />
          <rect width="820" height="380" rx="12" fill="url(#seaGrid)" />

          <!-- Subtle compass rose -->
          <g transform="translate(756, 48)" opacity="0.45">
            <circle r="20" fill="none" stroke="#E2BE6A" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M0 -24 L4 -6 L0 -10 L-4 -6 Z" fill="#E2BE6A" />
            <text x="0" y="-27" text-anchor="middle" fill="#F6E7C1" font-size="9" font-weight="700">U</text>
          </g>

          <!-- Islands from radio_roadmap.gd -->
          <g v-for="(island, key) in RADIO_MAP_ISLANDS" :key="key">
            <polygon
              :points="island.points"
              transform="translate(0, 5)"
              fill="rgba(0,0,0,0.32)"
            />
            <polygon
              :points="island.points"
              class="map-island"
              :class="{
                'is-interactive': Boolean(island.chapterId),
                'is-selected': island.chapterId === selectedId
              }"
              @click="island.chapterId && selectChapter(island.chapterId)"
            />
          </g>

          <!-- Frequency Route Arcs -->
          <g v-for="seg in routePaths" :key="seg.id">
            <path :d="seg.d" fill="none" stroke="rgba(0,0,0,0.45)" stroke-width="5" stroke-linecap="round" />
            <path
              :d="seg.d"
              fill="none"
              :stroke="seg.active ? '#E2BE6A' : 'rgba(246,231,193,0.48)'"
              :stroke-dasharray="seg.active ? 'none' : '7 6'"
              stroke-width="2.6"
              stroke-linecap="round"
            />
          </g>

          <!-- Chapter Hubs -->
          <g
            v-for="ch in CHAPTERS"
            :key="ch.id"
            class="map-hub-group"
            :transform="`translate(${RADIO_MAP_HUBS[ch.id]!.x}, ${RADIO_MAP_HUBS[ch.id]!.y})`"
            role="button"
            tabindex="0"
            :aria-label="`Pilih ${ch.title}`"
            @click="selectChapter(ch.id)"
            @keydown.enter.prevent="selectChapter(ch.id)"
          >
            <circle
              v-if="selectedId === ch.id"
              r="20"
              fill="none"
              stroke="#E2BE6A"
              stroke-width="2"
              class="hub-pulse"
            />
            <circle
              :r="selectedId === ch.id ? 11 : 8"
              :fill="selectedId === ch.id ? '#E2BE6A' : ch.accentColor"
              stroke="#1B1008"
              stroke-width="2.5"
              :filter="selectedId === ch.id ? 'url(#hubGlow)' : undefined"
            />
            <text
              y="-17"
              text-anchor="middle"
              class="hub-tag"
              :class="{ 'is-selected': selectedId === ch.id }"
            >
              {{ RADIO_MAP_HUBS[ch.id]!.short }}
            </text>
            <text
              y="23"
              text-anchor="middle"
              class="hub-year"
            >
              {{ RADIO_MAP_HUBS[ch.id]!.year }}
            </text>
          </g>
        </svg>
      </div>

      <div class="radio-hub-strip">
        <button
          v-for="ch in CHAPTERS"
          :key="ch.id"
          type="button"
          class="hub-pill"
          :class="{ 'is-active': selectedId === ch.id }"
          @click="selectChapter(ch.id)"
        >
          <span>CH {{ ch.number }}</span>
          <strong>{{ ch.shortLabel }}</strong>
        </button>
      </div>
    </div>

    <aside class="radio-dossier">
      <div class="dossier-thumb">
        <img :src="selectedChapter.image" :alt="selectedChapter.title" loading="lazy">
        <span class="dossier-era">{{ selectedChapter.eraCard }}</span>
        <span class="dossier-status">{{ selectedChapter.status }}</span>
      </div>

      <div class="dossier-body">
        <p class="dossier-region">{{ selectedChapter.region }}</p>
        <h4>Chapter {{ selectedChapter.number }}: {{ selectedChapter.title }}</h4>
        <p class="dossier-desc">{{ selectedChapter.description }}</p>

        <div class="dossier-minigame">
          <span>MINI-GAME BUDAYA</span>
          <strong>{{ selectedChapter.minigame }}</strong>
        </div>

        <ul class="dossier-acts">
          <li v-for="act in selectedChapter.acts" :key="act">{{ act }}</li>
        </ul>

        <div class="dossier-tags">
          <span v-for="tag in selectedChapter.opkTags" :key="tag">{{ tag }}</span>
        </div>

        <div class="dossier-actions">
          <button
            type="button"
            class="button button-dark"
            @click="emit('watchChapter', selectedChapter)"
          >
            Tonton di Playthrough Demo <span aria-hidden="true">▶</span>
          </button>
        </div>
      </div>
    </aside>
  </div>
</template>
