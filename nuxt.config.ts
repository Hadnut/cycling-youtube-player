// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', 'shadcn-nuxt'],
  shadcn: {
    /**
     * Prefix for all the imported component
     */
    prefix: '',
    componentDir: './app/components/ui'
  },
  runtimeConfig: {
    mongoDbConnectionString: 'mongodb://root:mongodb@localhost:27017/auth?authSource=admin',
  }
})