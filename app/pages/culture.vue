<script setup lang="ts">
import { CODEX_ENTRIES, type CodexEntry } from '~/data/gameData'

useSeoMeta({
  title: 'Nusantara Codex — Warisan Budaya | Back in Culture',
  description: 'Jelajahi 24 entri Nusantara Codex terpetakan ke 10 Objek Pemajuan Kebudayaan dari Jawa, Bali, Minangkabau, dan Sulawesi.'
})

type RegionFilter = 'Semua' | 'Jawa' | 'Bali' | 'Minangkabau' | 'Sulawesi'

const filters: RegionFilter[] = ['Semua', 'Jawa', 'Bali', 'Minangkabau', 'Sulawesi']
const activeFilter = ref<RegionFilter>('Semua')
const searchQuery = ref('')
const selectedEntry = ref<CodexEntry | null>(null)

const filteredEntries = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return CODEX_ENTRIES.filter((entry) => {
    const matchRegion = activeFilter.value === 'Semua' || entry.islandGroup === activeFilter.value
    if (!matchRegion) return false
    if (!q) return true
    return (
      entry.title.toLowerCase().includes(q) ||
      entry.opk.toLowerCase().includes(q) ||
      entry.region.toLowerCase().includes(q) ||
      entry.summary.toLowerCase().includes(q)
    )
  })
})

function countByRegion(region: RegionFilter) {
  if (region === 'Semua') return CODEX_ENTRIES.length
  return CODEX_ENTRIES.filter((e) => e.islandGroup === region).length
}

function openEntry(entry: CodexEntry) {
  selectedEntry.value = entry
}

function closeEntry() {
  selectedEntry.value = null
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && selectedEntry.value) {
    closeEntry()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

const coreValues = [
  { no: '01', region: 'JAWA', title: 'Tepa Selira & Sambatan', desc: 'Merawat empati antarwarga dan kerja kolektif gotong royong demi kepentingan bersama desa.' },
  { no: '02', region: 'BALI', title: 'Tri Hita Karana & Ngayah', desc: 'Menjaga keseimbangan dengan Sang Pencipta, sesama manusia, dan alam lewat pengabdian tulus.' },
  { no: '03', region: 'MINANGKABAU', title: 'Alam Takambang Jadi Guru', desc: 'Belajar membaca tanda alam, menjaga musyawarah, serta bertutur santun lewat Kato Nan Ampek.' },
  { no: '04', region: 'SULAWESI', title: 'Siri’ na Pacce', desc: 'Memegang teguh martabat diri seraya ikut merasakan penderitaan sesama demi solidaritas.' }
]
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="page-hero-media">
        <img src="/images/posters/thumb_3_minangkabau_1895.jpg" alt="Nagari Rumah Gadang Minangkabau 1895">
        <div class="page-hero-scrim" />
      </div>
      <div class="page-width page-hero-content">
        <p class="eyebrow"><span class="eyebrow-line" /> KITAB NUSANTARA CODEX · 10 OPK</p>
        <h1>Warisan yang<br><em>terus bercerita.</em></h1>
        <p>
          24 entri budaya asli dari arsip gim Back in Culture — mencakup arsitektur, aksara, tata air, tenun, musik, permainan rakyat, dan falsafah hidup lintas pulau.
        </p>
        <a class="text-link" href="#codex"><span class="play-icon" aria-hidden="true">↓</span> Telusuri 24 Entri Codex</a>
      </div>
    </section>

    <section class="culture-intro section-pad">
      <div class="page-width culture-intro-grid">
        <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> LANDASAN UU NO. 5 TAHUN 2017</p>
        <div>
          <h2>Budaya bukan sekadar dekorasi.<br>Ia adalah <em>mekanik bermain.</em></h2>
          <p>
            Di Back in Culture, pengetahuan budaya bukan tempelan teks pasif. Pemain mempelajari fungsi <strong>Soko Guru</strong>,
            pembagian air <strong>Subak</strong>, etika <strong>Kato Nan Ampek</strong>, hingga <strong>Aksara Lontara</strong> langsung untuk memecahkan misi.
          </p>
        </div>
      </div>
    </section>

    <!-- INTERACTIVE 24-ENTRY CODEX -->
    <section id="codex" class="heritage-section section-pad">
      <div class="page-width">
        <div class="section-heading">
          <div>
            <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> ARSIP INTERAKTIF KITAB LONTAR</p>
            <h2>Nusantara Codex,<br><em>24 jejak tradisi.</em></h2>
          </div>
          <p class="section-side-copy">
            Seluruh potret diambil langsung dari aset 3D dalam gim Godot 4. Klik kartu mana saja untuk membaca ringkasan, filosofi, dan relevansi masa kininya.
          </p>
        </div>

        <div class="codex-toolbar">
          <div class="codex-filters" role="tablist" aria-label="Filter wilayah Nusantara">
            <button
              v-for="region in filters"
              :key="region"
              type="button"
              role="tab"
              class="filter-pill"
              :class="{ 'is-active': activeFilter === region }"
              :aria-selected="activeFilter === region"
              @click="activeFilter = region"
            >
              {{ region }} <span>{{ countByRegion(region) }}</span>
            </button>
          </div>

          <label class="codex-search">
            <span class="sr-only">Cari entri budaya</span>
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Cari: Gamelan, Subak, Lontara, Songket..."
            >
          </label>
        </div>

        <div class="heritage-grid">
          <article
            v-for="(item, idx) in filteredEntries"
            :key="item.id"
            class="heritage-card is-clickable"
            role="button"
            tabindex="0"
            @click="openEntry(item)"
            @keydown.enter.prevent="openEntry(item)"
          >
            <div class="heritage-art">
              <img :src="item.image" :alt="item.title" loading="lazy">
              <span class="heritage-no">{{ String(idx + 1).padStart(2, '0') }} · {{ item.islandGroup.toUpperCase() }}</span>
            </div>
            <div class="heritage-card-copy">
              <p class="chapter-place">{{ item.opk }}</p>
              <h3>{{ item.title }}</h3>
              <p>{{ item.summary }}</p>
              <span class="heritage-read">BACA KITAB LONTAR <span aria-hidden="true">↗</span></span>
            </div>
          </article>
        </div>

        <p v-if="!filteredEntries.length" class="codex-empty">
          Tidak ada entri Codex yang cocok dengan kata kunci “{{ searchQuery }}”.
        </p>
      </div>
    </section>

    <!-- CORE VALUES -->
    <section class="values-section section-pad">
      <div class="page-width values-grid">
        <div>
          <p class="eyebrow"><span class="eyebrow-line" /> FALSAFAH LINTAS PULAU</p>
          <h2>Hidup baik,<br>bersama <em>sesama.</em></h2>
          <p class="values-sub">
            Empat nilai luhur dari empat wilayah Nusantara yang menjadi inti pilihan moral Budi dan Seto sepanjang permainan.
          </p>
        </div>
        <div class="value-list">
          <article v-for="v in coreValues" :key="v.no">
            <span>{{ v.no }}</span>
            <div>
              <small class="value-region">{{ v.region }}</small>
              <h3>{{ v.title }}</h3>
              <p>{{ v.desc }}</p>
            </div>
            <span class="value-symbol" aria-hidden="true">✳</span>
          </article>
        </div>
      </div>
    </section>

    <!-- EDITORIAL CLOSING NOTE -->
    <section class="culture-note section-pad">
      <div class="page-width culture-note-inner">
        <img class="cultural-logo" src="/images/logos/logo-back-in-culture.png" alt="Back in Culture">
        <span class="note-ornament" aria-hidden="true">✳</span>
        <p>“Warisan paling berharga adalah cerita yang terus kita jaga dan jalani bersama.”</p>
        <span class="note-credit">BACK IN CULTURE · CATATAN KURASI NUSANTARA CODEX</span>
      </div>
    </section>

    <!-- KITAB LONTAR READER MODAL -->
    <Teleport to="body">
      <div v-if="selectedEntry" class="codex-modal-backdrop" @click.self="closeEntry">
        <div class="codex-modal" role="dialog" aria-modal="true" :aria-label="selectedEntry.title">
          <button type="button" class="modal-close" aria-label="Tutup jendela" @click="closeEntry">✕</button>

          <div class="modal-grid">
            <div class="modal-media">
              <img :src="selectedEntry.image" :alt="selectedEntry.title">
              <span class="modal-island-stamp">{{ selectedEntry.islandGroup }}</span>
            </div>

            <div class="modal-content">
              <span class="modal-opk">{{ selectedEntry.opk }}</span>
              <h3>{{ selectedEntry.title }}</h3>
              <p class="modal-meta">{{ selectedEntry.region }} · {{ selectedEntry.era }}</p>

              <div class="modal-block">
                <h4>Ringkasan Budaya</h4>
                <p>{{ selectedEntry.summary }}</p>
              </div>

              <div class="modal-block is-philosophy">
                <h4>Filosofi &amp; Makna</h4>
                <p>{{ selectedEntry.philosophy }}</p>
              </div>

              <div class="modal-block">
                <h4>Relevansi Masa Kini</h4>
                <p>{{ selectedEntry.relevance }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
