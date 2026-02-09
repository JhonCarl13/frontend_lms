// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['vuetify-nuxt-module'],
  vuetify: {
    moduleOptions: {
      /* module specific options */
    },
    vuetifyOptions: {
      /* vuetify options */
    }
  },
  runtimeConfig: {
    public: {
      apiBase: 'http://localhost:1337/api' // Strapi URL
    }
  }
})