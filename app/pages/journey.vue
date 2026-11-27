<script setup lang="ts">
useSeoMeta({
  title: 'The Journey — Back in Culture',
  description: 'Ikuti kisah di balik frekuensi radio misterius, dari desa yang penuh cerita hingga warisan leluhur.'
})

const chapters = [
  {
    number: 'PROLOGUE',
    title: 'The Lost Frequency',
    description: 'Di antara debu dan benda-benda lama, sebuah radio kembali menyala. Suara samar itu membawa sebuah nama dan petunjuk pertama.',
    setting: 'SEBUAH RADIO TUA · MALAM YANG SUNYI',
    scene: 'scene-radio'
  },
  {
    number: 'CHAPTER 01',
    title: 'Desa yang Penuh Cerita',
    description: 'Ikuti sinyal menuju sebuah desa yang menyimpan lebih banyak rahasia daripada yang terlihat. Setiap orang punya cerita untuk dibagikan.',
    setting: 'DESA JAWA · AWAL PERJALANAN',
    scene: 'scene-village'
  },
  {
    number: 'CHAPTER 02',
    title: 'Warna dan Irama Tradisi',
    description: 'Di balik motif batik dan alunan gamelan, temukan petunjuk yang menyatukan tradisi dengan misteri yang sedang kamu ungkap.',
    setting: 'SANGGAR BUDAYA · JEJAK TRADISI',
    scene: 'scene-culture'
  },
  {
    number: 'CHAPTER 03',
    title: 'Warisan Sang Leluhur',
    description: 'Semua jawaban mengarah ke satu tempat. Saatnya memahami pesan yang diwariskan dan menentukan cerita apa yang akan terus hidup.',
    setting: 'RUMAH LELUHUR · AKHIR YANG BARU',
    scene: 'scene-heritage'
  }
]
</script>

<template>
  <div>
    <section class="page-hero journey-hero">
      <div class="page-hero-image" />
      <div class="page-width page-hero-content">
        <p class="eyebrow"><span class="eyebrow-line" /> THE JOURNEY</p>
        <h1>Satu sinyal.<br><em>Banyak cerita.</em></h1>
        <p>Ikuti frekuensi yang menuntunmu melintasi tempat, tradisi, dan kenangan yang membentuk sebuah warisan.</p>
        <a class="text-link" href="#chapters"><span class="play-icon" aria-hidden="true">↓</span> Temukan babak perjalanan</a>
      </div>
    </section>

    <section id="chapters" class="journey-intro section-pad">
      <div class="page-width intro-grid">
        <div>
          <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> DARI SEBUAH SUARA KECIL</p>
          <h2>Setiap petunjuk<br>membawamu <em>pulang.</em></h2>
        </div>
        <p class="journey-lead">Sebuah radio tua menangkap sesuatu yang seharusnya sudah hilang. Dengarkan baik-baik—kisah ini baru saja dimulai.</p>
      </div>
    </section>

    <section class="journey-list">
      <article v-for="(chapter, index) in chapters" :key="chapter.number" class="journey-chapter">
        <div class="page-width journey-row">
          <div class="journey-art" :class="chapter.scene">
            <span class="chapter-stamp">{{ chapter.number }}</span>
            <span class="art-caption">{{ chapter.setting }}</span>
          </div>
          <div class="journey-copy">
            <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> {{ chapter.number }}</p>
            <span class="journey-index">0{{ index + 1 }}</span>
            <h2>{{ chapter.title }}</h2>
            <p>{{ chapter.description }}</p>
            <span class="coming-soon"><span /> PREVIEW CERITA SEGERA HADIR</span>
          </div>
        </div>
      </article>
    </section>

    <section class="journey-end section-pad">
      <div class="page-width journey-end-inner">
        <p class="eyebrow"><span class="eyebrow-line" /> CERITA INI MASIH BERKEMBANG</p>
        <h2>Petualanganmu<br>dimulai <em>di sini.</em></h2>
        <NuxtLink class="button button-light" to="/culture">Kenali warisan budaya <span aria-hidden="true">↗</span></NuxtLink>
      </div>
    </section>
  </div>
</template>
