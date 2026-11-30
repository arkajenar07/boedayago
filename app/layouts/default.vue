<script setup lang="ts">
import { OFFICIAL_LINKS } from '~/data/gameData'

const route = useRoute()
const menuOpen = ref(false)
const scrolled = ref(false)

const links = [
  { label: 'Beranda', to: '/' },
  { label: 'Perjalanan 5 Era', to: '/journey' },
  { label: 'Nusantara Codex', to: '/culture' },
  { label: 'Tentang & Tim', to: '/about' }
]

watch(() => route.path, () => {
  menuOpen.value = false
})

function handleScroll() {
  scrolled.value = window.scrollY > 36
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="site-shell">
    <header class="site-header" :class="{ 'is-scrolled': scrolled || menuOpen }">
      <NuxtLink class="brand" to="/" aria-label="Back in Culture, beranda">
        <img class="brand-logo" src="/images/logos/logo-back-in-culture.png" alt="Back in Culture">
      </NuxtLink>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-label="Buka navigasi"
        @click="menuOpen = !menuOpen"
      >
        <span />
        <span />
      </button>

      <nav class="main-nav" :class="{ 'is-open': menuOpen }" aria-label="Navigasi utama">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          :aria-current="route.path === link.to ? 'page' : undefined"
        >
          {{ link.label }}
        </NuxtLink>
        <NuxtLink class="nav-cta" to="/#gameplay">
          Tonton Demo <span aria-hidden="true">▶</span>
        </NuxtLink>
      </nav>
    </header>

    <main>
      <slot />
    </main>

    <footer class="site-footer">
      <div class="page-width footer-inner">
        <div class="footer-top">
          <div class="footer-brand-col">
            <NuxtLink class="brand footer-brand" to="/">
              <img class="brand-logo footer-logo" src="/images/logos/logo-back-in-culture.png" alt="Back in Culture">
            </NuxtLink>
            <p class="footer-tagline">
              “Budaya bukan sekadar diceritakan — tapi dijalani.”
            </p>
            <p class="footer-sub">
              Gim Petualangan Edukatif 3D Eksplorasi Kebudayaan Nusantara Lintas Zaman · Godot Engine 4 (v1.0).
            </p>
          </div>

          <div class="footer-links-col">
            <h4>Navigasi</h4>
            <ul>
              <li><NuxtLink to="/">Beranda &amp; Gameplay</NuxtLink></li>
              <li><NuxtLink to="/journey">Peta 5 Pulau, 5 Zaman</NuxtLink></li>
              <li><NuxtLink to="/culture">Kitab Nusantara Codex (24 Entri)</NuxtLink></li>
              <li><NuxtLink to="/about">Tim Kita Gapake AI &amp; Info</NuxtLink></li>
            </ul>
          </div>

          <div class="footer-links-col">
            <h4>Kanal Resmi BUDAYA GO! 2026</h4>
            <ul>
              <li><a :href="OFFICIAL_LINKS.youtubeTrailer" target="_blank" rel="noopener noreferrer">Official Trailer v3 (YouTube) ↗</a></li>
              <li><a :href="OFFICIAL_LINKS.youtubeShowcase" target="_blank" rel="noopener noreferrer">Video Showcase 3:55 (YouTube) ↗</a></li>
              <li><a :href="OFFICIAL_LINKS.pitchDeck" target="_blank" rel="noopener noreferrer">Pitch Deck 12 Slide (Drive) ↗</a></li>
              <li><a :href="OFFICIAL_LINKS.instagram" target="_blank" rel="noopener noreferrer">Instagram @backin.culture ↗</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-partners">
          <img src="/images/logos/logo-kemenbud-dark.png" alt="Kementerian Kebudayaan Republik Indonesia" class="partner-logo partner-kemenbud">
          <span class="partner-divider" aria-hidden="true" />
          <img src="/images/logos/logo-budayago-dark.png" alt="BUDAYA GO! 2026" class="partner-logo partner-budayago">
          <span class="partner-divider" aria-hidden="true" />
          <img src="/images/logos/logo-smk-telkom-dark.png" alt="SMK Telkom Sidoarjo" class="partner-logo partner-smk">
        </div>

        <div class="footer-bottom">
          <span>© 2026 Back in Culture · Tim Kita Gapake AI (SMK Telkom Sidoarjo × BINUS Online Malang)</span>
          <span>Kategori Inovasi Digital · Sub Tema 4 · BUDAYA GO! 2026</span>
        </div>
      </div>
    </footer>
  </div>
</template>
