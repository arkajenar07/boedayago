<script setup lang="ts">
import { OFFICIAL_LINKS, TEAM_MEMBERS } from '~/data/gameData'

useSeoMeta({
  title: 'Tentang & Tim Kita Gapake AI — Back in Culture',
  description: 'Kenali Tim Kita Gapake AI (SMK Telkom Sidoarjo × BINUS Online Malang), teknologi Godot 4, dan kanal resmi Back in Culture untuk BUDAYA GO! 2026.'
})
</script>

<template>
  <div>
    <section class="page-hero">
      <div class="page-hero-media">
        <img src="/images/posters/thumb_4_sulawesi_1780.jpg" alt="Pelabuhan Perahu Padewakang Sulawesi 1780">
        <div class="page-hero-scrim" />
      </div>
      <div class="page-width page-hero-content">
        <p class="eyebrow"><span class="eyebrow-line" /> ABOUT · BUDAYA GO! 2026</p>
        <h1>Dirancang untuk<br><em>generasi hari ini.</em></h1>
        <p>
          Membawa kekayaan 10 Objek Pemajuan Kebudayaan ke dalam medium gim 3D yang dekat dengan keseharian pelajar SMP–SMA/SMK Indonesia.
        </p>
      </div>
    </section>

    <section class="about-story section-pad">
      <div class="page-width about-story-grid">
        <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> LATAR BELAKANG PROYEK</p>
        <div>
          <h2>Bagaimana jika sebuah gim<br>membawamu <em>pulang ke Nusantara?</em></h2>
          <p class="about-lead">
            Back in Culture adalah gim petualangan edukatif 3D First-Person karya <strong>Tim Kita Gapake AI</strong>
            untuk Kompetisi Inovasi Digital <strong>BUDAYA GO! 2026</strong> (Kementerian Kebudayaan RI — Sub Tema 4: Pembelajaran dan Edukasi Digital Berbasis Budaya).
          </p>
          <p class="about-body">
            Di tengah tingginya konsumsi gim digital pelajar sekaligus minimnya media pembelajaran budaya interaktif bagi remaja,
            kami merancang pengalaman eksplorasi lintas zaman yang 100% dijalankan secara real-time di Godot Engine 4 — lengkap dengan
            5 Chapter Playable, 24 entri Nusantara Codex, 5 mini-game budaya asli, serta musik orisinal bertema Nusantara.
          </p>
        </div>
      </div>
    </section>

    <!-- TEAM SECTION -->
    <section class="about-values section-pad">
      <div class="page-width">
        <div class="section-heading">
          <div>
            <p class="eyebrow"><span class="eyebrow-line" /> TIM PENGEMBANG &amp; PENDAMPING</p>
            <h2>Tim Kita <em>Gapake AI.</em></h2>
          </div>
          <p class="section-side-copy">
            Kolaborasi pelajar SMK Telkom Sidoarjo dan mahasiswa BINUS Online Malang dengan supervisi akademik sekolah.
          </p>
        </div>

        <div class="team-grid">
          <article v-for="(member, idx) in TEAM_MEMBERS" :key="member.name" class="team-card">
            <span class="pillar-number">0{{ idx + 1 }} · {{ member.school.toUpperCase() }}</span>
            <h3>{{ member.name }}</h3>
            <p class="team-role">{{ member.role }}</p>
            <p class="team-focus">{{ member.focus }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- TECHNICAL & PROJECT SPECS -->
    <section class="project-details section-pad">
      <div class="page-width details-grid">
        <div>
          <p class="eyebrow eyebrow-dark"><span class="eyebrow-line" /> SPESIFIKASI &amp; REKAM QA v1.0</p>
          <h2>Dibangun transparan,<br>siap <em>diuji langsung.</em></h2>

          <div class="og-preview-card">
            <img src="/images/posters/og_image_1200x630.jpg" alt="Pratinjau Media Kit Back in Culture">
            <div class="og-preview-meta">
              <span>MEDIA KIT RESMI v3 · 100% IN-ENGINE GODOT 4</span>
              <strong>Tanpa gambar AI · Seluruh visual direkam langsung dari build v1.0</strong>
            </div>
          </div>
        </div>

        <dl class="details-list">
          <div><dt>PRODUK</dt><dd>BACK IN CULTURE: Gim Petualangan Edukatif 3D Nusantara</dd></div>
          <div><dt>KOMPETISI</dt><dd>BUDAYA GO! 2026 — Kementerian Kebudayaan RI (Sub Tema 4)</dd></div>
          <div><dt>ENGINE</dt><dd>Godot Engine 4.x (MIT License, 0% royalti) · Typed GDScript · glTF 2.0</dd></div>
          <div><dt>KONTEN v1.0</dt><dd>5 Chapter Playable (Jawa 1963, Bali 1932, Minang 1895, Sulawesi 1780, Konvergensi) + Epilog 2026</dd></div>
          <div><dt>MINI-GAME</dt><dd>Ritme Gamelan, Tata Air Subak, Gong Kebyar, Tenun Songket, Aksara Lontara</dd></div>
          <div><dt>AUDIO</dt><dd>Skor Orisinal Nusantara 96 BPM (8D WAV) + Suara Gumam Dialog Indie</dd></div>
          <div><dt>HASIL QA</dt><dd>169 / 169 skenario uji lulus · Pengurangan puncak VRAM sebesar −41%</dd></div>
          <div><dt>STATUS</dt><dd><span class="status-dot" /> <strong>v1.0 Playable Build · Siap Demonstrasi Showcase</strong></dd></div>
        </dl>
      </div>
    </section>

    <!-- OFFICIAL LINKS & CONTACT -->
    <section class="about-contact section-pad">
      <div class="page-width about-contact-inner">
        <p class="eyebrow"><span class="eyebrow-line" /> KANAL &amp; BERKAS RESMI</p>
        <h2>Terhubung dengan<br><em>Back in Culture.</em></h2>
        <p>Akses langsung trailer resmi, video showcase 3:55, pitch deck presentasi, dan perkembangan kami di Instagram.</p>

        <div class="closing-actions">
          <a class="button button-light" :href="OFFICIAL_LINKS.youtubeTrailer" target="_blank" rel="noopener noreferrer">
            Trailer YouTube <span aria-hidden="true">▶</span>
          </a>
          <a class="button button-outline" :href="OFFICIAL_LINKS.youtubeShowcase" target="_blank" rel="noopener noreferrer">
            Video Showcase <span aria-hidden="true">↗</span>
          </a>
          <a class="button button-outline" :href="OFFICIAL_LINKS.pitchDeck" target="_blank" rel="noopener noreferrer">
            Pitch Deck (Drive) <span aria-hidden="true">↗</span>
          </a>
          <a class="button button-outline" :href="OFFICIAL_LINKS.instagram" target="_blank" rel="noopener noreferrer">
            Instagram @backin.culture <span aria-hidden="true">↗</span>
          </a>
        </div>

        <span class="contact-placeholder">
          KORESPONDENSI TIM: RAJASIADARI01@GMAIL.COM · SMK TELKOM SIDOARJO × BINUS ONLINE MALANG
        </span>
      </div>
    </section>
  </div>
</template>
