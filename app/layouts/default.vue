<script setup lang="ts">
const route = useRoute()
const menuOpen = ref(false)

const links = [
  { label: 'Home', to: '/' },
  { label: 'The Journey', to: '/journey' },
  { label: 'Culture', to: '/culture' },
  { label: 'About', to: '/about' }
]

watch(() => route.path, () => {
  menuOpen.value = false
})
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <NuxtLink class="brand" to="/" aria-label="Back in Culture, beranda">
        <img class="brand-logo" src="~/assets/images/logo back in culture.png" alt="Back in Culture">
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
        <NuxtLink class="nav-cta" to="/journey">Play the Game <span aria-hidden="true">↗</span></NuxtLink>
      </nav>
    </header>

    <main>
      <slot />
    </main>

    <footer class="site-footer">
      <NuxtLink class="brand footer-brand" to="/">
        <img class="brand-logo" src="~/assets/images/logo back in culture.png" alt="Back in Culture">
      </NuxtLink>
      <p>Sebuah perjalanan untuk mengenal cerita dan warisan budaya Indonesia.</p>
      <span class="footer-note">© 2025 Back in Culture · Made with care in Indonesia</span>
    </footer>
  </div>
</template>
