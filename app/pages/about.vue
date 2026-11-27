<script setup lang="ts">
useSeoMeta({
  title: 'About — Back in Culture',
  description: 'Kenali ide dan tujuan di balik Back in Culture, sebuah game petualangan edukatif.'
})
</script>

<template>
  <div>
    <section class="page-hero about-hero">
      <div class="page-hero-image" />
      <div class="page-width page-hero-content">
        <p class="eyebrow"><span class="eyebrow-line" /> ABOUT THE GAME</p>
        <h1>Dirancang dari<br>rasa <em>ingin tahu.</em></h1>
        <p>Kenali ide sederhana di balik sebuah perjalanan untuk mendengar, memahami, dan merayakan cerita Nusantara.</p>
      </div>
    </section>

    <section class="about-story section-pad">
      <div class="page-width about-story-grid">
        <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> SEBUAH PROYEK DENGAN CERITA</p>
        <div>
          <h2>Bagaimana jika<br>sebuah game membawamu <em>pulang?</em></h2>
          <p class="about-lead">Back in Culture adalah game petualangan edukatif tentang seorang pemain yang mengikuti sinyal radio misterius ke dalam cerita dan budaya Jawa.</p>
          <p class="about-body">Kami ingin membuat pengalaman yang menyenangkan sekaligus mengundang pemain untuk mengenal tradisi, nilai, dan kisah yang dekat dengan kehidupan Indonesia. Situs ini adalah jendela awal menuju dunia tersebut—detail game akan terus dikembangkan.</p>
        </div>
      </div>
    </section>

    <section class="about-values section-pad">
      <div class="page-width">
        <div class="section-heading">
          <div>
            <p class="eyebrow"><span class="eyebrow-line" /> APA YANG KAMI BAWA</p>
            <h2>Belajar sambil<br><em>menjelajah.</em></h2>
          </div>
          <p class="section-side-copy">Tiga hal sederhana yang menjadi dasar dari dunia Back in Culture.</p>
        </div>
        <div class="about-pillars">
          <article><span class="pillar-number">01</span><h3>Rasa ingin tahu</h3><p>Setiap perjalanan dimulai dari keberanian untuk bertanya dan melihat lebih dekat.</p></article>
          <article><span class="pillar-number">02</span><h3>Belajar lewat cerita</h3><p>Sejarah dan budaya terasa dekat saat kita menemukan kisah manusia di dalamnya.</p></article>
          <article><span class="pillar-number">03</span><h3>Merawat warisan</h3><p>Mengenal budaya hari ini adalah langkah kecil untuk menjaganya tetap hidup esok hari.</p></article>
        </div>
      </div>
    </section>

    <section class="project-details section-pad">
      <div class="page-width details-grid">
        <div>
          <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> CATATAN PROYEK</p>
          <h2>Sebuah dunia<br>yang sedang <em>dibangun.</em></h2>
        </div>
        <dl class="details-list">
          <div><dt>JUDUL</dt><dd>Back in Culture</dd></div>
          <div><dt>JENIS</dt><dd>Historical Adventure · Exploration · Puzzle</dd></div>
          <div><dt>INSPIRASI</dt><dd>Sejarah, tradisi, dan budaya Indonesia</dd></div>
          <div><dt>STATUS</dt><dd><span class="status-dot" /> Dalam pengembangan</dd></div>
        </dl>
      </div>
    </section>

    <section class="about-contact section-pad">
      <div class="page-width about-contact-inner">
        <p class="eyebrow"><span class="eyebrow-line" /> SAMPAI JUMPA DI PERJALANAN</p>
        <h2>Ceritanya belum<br><em>selesai.</em></h2>
        <p>Ikuti perkembangan dunia Back in Culture. Lebih banyak cerita segera hadir.</p>
        <NuxtLink class="button button-light" to="/">Kembali ke beranda <span aria-hidden="true">↗</span></NuxtLink>
        <span class="contact-placeholder">MEDIA SOSIAL & KONTAK · SEGERA HADIR</span>
      </div>
    </section>
  </div>
</template>
