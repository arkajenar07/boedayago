<script setup lang="ts">
// import trailerUrl from '~/assets/video/trailer.mp4'
import trailerPoster from '~/assets/images/back in culture bg 2.png'

useSeoMeta({
  title: 'Back in Culture — A Journey Through Indonesian Heritage',
  description: 'Follow a mysterious signal through an adventure of Indonesian history and culture.'
})

const chapters = [
  { number: '01', title: 'Desa yang Penuh Cerita', place: 'Kampung halaman', image: 'journey-village' },
  { number: '02', title: 'Warna dan Irama Tradisi', place: 'Jantung kebudayaan', image: 'journey-culture' },
  { number: '03', title: 'Warisan Sang Leluhur', place: 'Rahasia masa lalu', image: 'journey-heritage' }
]
</script>

<template>
  <div>
    <section class="hero">
      <div class="hero-backdrop" />
      <div class="hero-content page-width">
        <p class="eyebrow"><span class="eyebrow-line" /> A HISTORICAL ADVENTURE GAME</p>
        <h1>Setiap masa<br>meninggalkan <em>jejak.</em></h1>
        <p class="hero-copy">
          Sebuah sinyal dari masa lalu. Sebuah perjalanan untuk menemukan
          kembali cerita yang hampir terlupakan.
        </p>
        <div class="hero-actions">
          <NuxtLink class="button button-light" to="/journey">Jelajahi perjalanan <span aria-hidden="true">↗</span></NuxtLink>
          <a class="text-link" href="#gameplay"><span class="play-icon" aria-hidden="true">▶</span> Lihat cuplikan game</a>
        </div>
        <div class="hero-index"><span>01</span> — 04 <span class="index-divider" /> JAWA, INDONESIA</div>
      </div>
      <div class="hero-caption"><span class="caption-dot" /> SEBUAH KISAH TENTANG WAKTU, INGATAN, DAN RUMAH</div>
      <div class="hero-scroll" aria-hidden="true"><span /> SCROLL TO EXPLORE</div>
    </section>

    <section id="gameplay" class="intro-section section-pad">
      <div class="page-width intro-grid">
        <div>
          <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> SEBUAH PETUALANGAN INTERAKTIF</p>
          <h2>Masa lalu bukan<br>sekadar <em>cerita.</em></h2>
        </div>
        <div class="intro-copy">
          <p>
            Ketika sebuah radio tua menangkap frekuensi misterius, perjalanan
            melintasi waktu pun dimulai. Jelajahi desa, pecahkan teka-teki,
            dan temukan warisan yang menghubungkan generasi.
          </p>
          <NuxtLink class="arrow-link" to="/about">Kenali lebih dekat <span aria-hidden="true">↗</span></NuxtLink>
        </div>
      </div>

      <div class="page-width gameplay-card">
        <div class="gameplay-image">
          <video class="gameplay-video" controls playsinline preload="metadata" :poster="trailerPoster">
            <!-- <source :src="trailerUrl" type="video/mp4"> -->
            Browser Anda tidak mendukung pemutaran video.
          </video>
        </div>
        <div class="gameplay-caption"><span>OFFICIAL TRAILER</span><span>BACK IN CULTURE</span><span>EXPLORATION · PUZZLE · STORY</span></div>
      </div>
    </section>

    <section class="features-section section-pad">
      <div class="page-width">
        <div class="section-heading">
          <div>
            <p class="eyebrow"><span class="eyebrow-line" /> TEMUKAN DUNIA DI BALIK FREKUENSI</p>
            <h2>Lebih dari sekadar<br><em>perjalanan.</em></h2>
          </div>
          <p class="section-side-copy">Dengarkan. Amati. Hubungkan kepingan cerita untuk mengungkap rahasia yang tersembunyi.</p>
        </div>
        <div class="feature-grid">
          <article class="feature-card">
            <span class="feature-number">01 / EXPLORE</span>
            <span class="feature-icon" aria-hidden="true">⌖</span>
            <h3>Jelajahi tempat<br>yang hidup</h3>
            <p>Temukan sudut-sudut desa, rumah, dan lanskap yang menyimpan kisahnya sendiri.</p>
          </article>
          <article class="feature-card">
            <span class="feature-number">02 / SOLVE</span>
            <span class="feature-icon" aria-hidden="true">⌁</span>
            <h3>Ikuti petunjuk<br>yang tersembunyi</h3>
            <p>Susun petunjuk dan pecahkan teka-teki untuk menangkap kembali sinyal masa lalu.</p>
          </article>
          <article class="feature-card">
            <span class="feature-number">03 / DISCOVER</span>
            <span class="feature-icon" aria-hidden="true">✳</span>
            <h3>Kenali warisan<br>yang berharga</h3>
            <p>Belajar tentang tradisi dan nilai budaya melalui pengalaman bermain yang personal.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="chapter-section section-pad">
      <div class="page-width">
        <div class="section-heading">
          <div>
            <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> TIGA BABAK, SATU PERJALANAN</p>
            <h2>Cerita yang<br>menunggu <em>dibuka.</em></h2>
          </div>
          <NuxtLink class="arrow-link" to="/journey">Lihat seluruh perjalanan <span aria-hidden="true">↗</span></NuxtLink>
        </div>
        <div class="chapter-grid">
          <NuxtLink v-for="chapter in chapters" :key="chapter.number" class="chapter-card" to="/journey">
            <div class="chapter-art" :class="chapter.image">
              <span class="chapter-no">{{ chapter.number }}</span>
              <span class="chapter-arrow" aria-hidden="true">↗</span>
            </div>
            <p class="chapter-place">{{ chapter.place }}</p>
            <h3>{{ chapter.title }}</h3>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="closing-cta">
      <div class="closing-inner page-width">
        <p class="eyebrow"><span class="eyebrow-line" /> APAKAH KAMU MENDENGARNYA?</p>
        <h2>Frekuensi itu<br>memanggil <em>namamu.</em></h2>
        <NuxtLink class="button button-light" to="/journey">Mulai perjalanan <span aria-hidden="true">↗</span></NuxtLink>
      </div>
    </section>
  </div>
</template>
