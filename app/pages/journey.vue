<script setup lang="ts">
import { CHAPTERS, EXPANSION_ROADMAP, type ChapterItem } from '~/data/gameData'

useSeoMeta({
  title: 'Perjalanan 5 Era — Back in Culture',
  description: 'Ikuti perjalanan lintas waktu Budi & Seto melintasi Jawa 1963, Bali 1932, Minangkabau 1895, Sulawesi 1780, hingga Konvergensi Suara Nusantara.'
})

const router = useRouter()

function watchInGameplay(chapter: ChapterItem) {
  router.push({ path: '/', query: { tab: 'gameplay', t: String(chapter.seekSec) }, hash: '#gameplay' })
}
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="page-hero-media">
        <img src="/images/posters/thumb_5_konvergensi.jpg" alt="Lembah Konvergensi Empat Zaman Back in Culture">
        <div class="page-hero-scrim" />
      </div>
      <div class="page-width page-hero-content">
        <p class="eyebrow"><span class="eyebrow-line" /> THE JOURNEY · 5 PULAU, 5 ZAMAN</p>
        <h1>Satu sinyal.<br><em>Lima zaman Nusantara.</em></h1>
        <p>
          Setiap babak terdiri atas 4 Act utuh, satu titik balik naratif, mini-game tradisi daerah, serta rekaman frekuensi untuk menyatukan Suara Nusantara.
        </p>
        <a class="text-link" href="#peta-radio"><span class="play-icon" aria-hidden="true">↓</span> Buka Peta Frekuensi Radio Tua</a>
      </div>
    </section>

    <section id="peta-radio" class="radio-section section-pad">
      <div class="page-width">
        <div class="section-heading">
          <div>
            <p class="eyebrow"><span class="eyebrow-line" /> INTERAKTIF · RADIO TUA</p>
            <h2>Peta Frekuensi<br><em>Nusantara.</em></h2>
          </div>
          <p class="section-side-copy">
            Dipetakan langsung dari sistem <em>RadioRoadmap</em> di dalam gim Godot 4. Pilih pulau untuk meninjau misi dan memutar cuplikan gameplay-nya.
          </p>
        </div>

        <RadioMap @watch-chapter="watchInGameplay" />
      </div>
    </section>

    <!-- PROLOGUE + 5 PLAYABLE CHAPTERS -->
    <section id="chapters" class="journey-list">
      <article class="journey-chapter">
        <div class="page-width journey-row">
          <div class="journey-art">
            <img src="/images/posters/poster_gameplay_1920x1080.jpg" alt="Prolog 2026 menuju Desa Wonosari 1963" loading="lazy">
            <span class="chapter-stamp">PROLOG · 2026</span>
            <span class="art-caption">RUMAH TUA KELUARGA · RADIO TUA</span>
          </div>
          <div class="journey-copy">
            <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> AWAL FREKUENSI</p>
            <span class="journey-index">00</span>
            <h2>The Lost Frequency</h2>
            <p>
              Di rumah lama keluarga tahun 2026, Budi dan Seto menemukan Radio Tua yang tiba-tiba memancarkan frekuensi aneh.
              Begitu tombolnya tersentuh, terowongan waktu 3D menarik keduanya mundur menuju Desa Wonosari tahun 1963.
            </p>
            <div class="journey-footer-row">
              <span class="status-pill is-ready"><span class="status-dot" /> TERSEDIA DI v1.0</span>
              <NuxtLink class="arrow-link" :to="{ path: '/', query: { tab: 'trailer', t: '20' }, hash: '#gameplay' }">
                Tonton Prolog di Trailer <span aria-hidden="true">▶</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </article>

      <article v-for="(chapter, index) in CHAPTERS" :key="chapter.id" class="journey-chapter">
        <div class="page-width journey-row" :class="{ 'is-reversed': index % 2 === 0 }">
          <div class="journey-art">
            <img :src="chapter.image" :alt="chapter.title" loading="lazy">
            <span class="chapter-stamp">CHAPTER {{ chapter.number }} · {{ chapter.year }}</span>
            <span class="art-caption">{{ chapter.eraCard }}</span>
          </div>

          <div class="journey-copy">
            <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> {{ chapter.island }} · {{ chapter.frequency }}</p>
            <span class="journey-index">{{ chapter.number }}</span>
            <h2>{{ chapter.title }}</h2>
            <p class="journey-region-sub">{{ chapter.region }}</p>
            <p>{{ chapter.description }}</p>

            <ul class="chapter-act-list">
              <li v-for="act in chapter.acts" :key="act">{{ act }}</li>
            </ul>

            <div class="chapter-opk-strip">
              <span v-for="tag in chapter.opkTags" :key="tag">{{ tag }}</span>
            </div>

            <p v-if="chapter.curationNote" class="curation-callout">
              <strong>Catatan Kurasi Historis:</strong> {{ chapter.curationNote }}
            </p>

            <div class="journey-footer-row">
              <span class="status-pill is-ready"><span class="status-dot" /> {{ chapter.status }}</span>
              <button type="button" class="arrow-link btn-link" @click="watchInGameplay(chapter)">
                Putar di Playthrough Demo <span aria-hidden="true">▶</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    </section>

    <!-- CHAPTER 6+ LIVE-SERVICE EXPANSION -->
    <section class="expansion-section section-pad">
      <div class="page-width">
        <div class="section-heading">
          <div>
            <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> {{ EXPANSION_ROADMAP.status }}</p>
            <h2>{{ EXPANSION_ROADMAP.title }}</h2>
          </div>
          <p class="section-side-copy">{{ EXPANSION_ROADMAP.description }}</p>
        </div>

        <div class="expansion-grid">
          <article v-for="(reg, i) in EXPANSION_ROADMAP.regions" :key="reg.name" class="expansion-card">
            <span class="exp-no">0{{ i + 6 }}</span>
            <h3>{{ reg.name }}</h3>
            <p>{{ reg.focus }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="journey-end section-pad">
      <div class="page-width journey-end-inner">
        <p class="eyebrow"><span class="eyebrow-line" /> 24 ENTRI NUSANTARA CODEX</p>
        <h2>Kenali makna di balik<br>setiap <em>artefak.</em></h2>
        <NuxtLink class="button button-light" to="/culture">Buka Nusantara Codex <span aria-hidden="true">↗</span></NuxtLink>
      </div>
    </section>
  </div>
</template>
