// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      titleTemplate: '%s',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#221308' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'BACK IN CULTURE — BUDAYA GO! 2026' },
        { property: 'og:image', content: '/images/posters/og_image_1200x630.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: '/images/posters/og_image_1200x630.jpg' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/images/logos/logo-back-in-culture.png' }
      ]
    }
  }
})
