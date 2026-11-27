<script setup lang="ts">
useSeoMeta({
  title: 'Cultural Heritage — Back in Culture',
  description: 'Jelajahi inspirasi budaya Jawa dalam Back in Culture: arsitektur, batik, gamelan, wayang, dan nilai luhur.'
})

const heritage = [
  {
    number: '01',
    title: 'Arsitektur Joglo',
    category: 'RUANG YANG MENYAMBUT',
    description: 'Lebih dari sebuah rumah, Joglo adalah ruang berkumpul yang mencerminkan keterbukaan dan kebersamaan.',
    art: 'culture-joglo'
  },
  {
    number: '02',
    title: 'Batik & Cerita di Baliknya',
    category: 'POLA YANG BERMAKNA',
    description: 'Setiap garis dan motif menyimpan simbol, doa, dan kisah yang diwariskan dari satu generasi ke generasi lain.',
    art: 'culture-batik'
  },
  {
    number: '03',
    title: 'Gamelan & Irama Tradisi',
    category: 'BUNYI YANG MENYATUKAN',
    description: 'Nada-nada yang berbeda berpadu menjadi satu harmoni—sebuah cermin tentang hidup bersama.',
    art: 'culture-gamelan'
  },
  {
    number: '04',
    title: 'Wayang Kulit',
    category: 'BAYANGAN YANG BERCERITA',
    description: 'Di balik layar, tokoh dan kisah lama mengajarkan keberanian, kebijaksanaan, dan pilihan hidup.',
    art: 'culture-wayang'
  }
]
</script>

<template>
  <div>
    <section class="page-hero culture-hero">
      <div class="page-hero-image" />
      <div class="page-width page-hero-content">
        <p class="eyebrow"><span class="eyebrow-line" /> CULTURAL HERITAGE</p>
        <h1>Warisan yang<br><em>terus bercerita.</em></h1>
        <p>Kenali nilai, tradisi, dan keindahan budaya yang menghidupkan setiap jejak dalam permainan.</p>
        <a class="text-link" href="#heritage"><span class="play-icon" aria-hidden="true">↓</span> Jelajahi warisan budaya</a>
      </div>
    </section>

    <section class="culture-intro section-pad">
      <div class="page-width culture-intro-grid">
        <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> LEBIH DARI SEKADAR PERMAINAN</p>
        <div>
          <h2>Budaya bukan<br>masa lalu. Ia adalah <em>kita.</em></h2>
          <p>Back in Culture terinspirasi dari kekayaan budaya Jawa. Setiap elemen menjadi undangan untuk mengamati, bertanya, dan mengenal makna di balik tradisi.</p>
        </div>
      </div>
    </section>

    <section id="heritage" class="heritage-section section-pad">
      <div class="page-width">
        <div class="section-heading">
          <div>
            <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> KENALI YANG DIWARISKAN</p>
            <h2>Potongan budaya,<br><em>cerita tak berakhir.</em></h2>
          </div>
          <p class="section-side-copy">Empat jendela kecil menuju warisan yang begitu luas. Materi akan terus bertumbuh bersama perjalanan game.</p>
        </div>
        <div class="heritage-grid">
          <article v-for="item in heritage" :key="item.number" class="heritage-card">
            <div class="heritage-art" :class="item.art"><span>{{ item.number }}</span></div>
            <div class="heritage-card-copy">
              <p class="chapter-place">{{ item.category }}</p>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
              <span class="heritage-read">MATERI PENGENALAN <span aria-hidden="true">↗</span></span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="values-section section-pad">
      <div class="page-width values-grid">
        <div>
          <p class="eyebrow"><span class="eyebrow-line" /> NILAI YANG MENJADI PEGANGAN</p>
          <h2>Hidup baik,<br>bersama <em>sesama.</em></h2>
        </div>
        <div class="value-list">
          <article><span>01</span><div><h3>Tepa Selira</h3><p>Belajar merasakan keadaan orang lain dengan empati.</p></div><span class="value-symbol">✳</span></article>
          <article><span>02</span><div><h3>Andhap Asor</h3><p>Menjaga kerendahan hati dalam setiap langkah.</p></div><span class="value-symbol">✳</span></article>
          <article><span>03</span><div><h3>Rukun</h3><p>Merawat harmoni dan kebersamaan dalam perbedaan.</p></div><span class="value-symbol">✳</span></article>
        </div>
      </div>
    </section>

    <section class="culture-note section-pad">
      <div class="page-width culture-note-inner">
        <img class="cultural-logo" src="~/assets/images/logo back in culture.png" alt="Back in Culture">
        <span class="note-ornament" aria-hidden="true">✳</span>
        <p>“Warisan paling berharga adalah cerita yang terus kita jaga bersama.”</p>
        <span class="note-credit">BACK IN CULTURE · SEBUAH CATATAN</span>
      </div>
    </section>
  </div>
</template>
