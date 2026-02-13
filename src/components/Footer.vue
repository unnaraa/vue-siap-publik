<script setup lang="ts">
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
} from 'lucide-vue-next'

import logoSiapPublik from '@/assets/images/logo-siap-publik.png'

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const currentYear = new Date().getFullYear()

const footerLinks = {
  layanan: [
    { label: 'Kependudukan', href: '/footer/layanan/kependudukan' },
    { label: 'Kesehatan', href: '/footer/layanan/kesehatan' },
    { label: 'Pendidikan', href: '/footer/layanan/pendidikan' },
    { label: 'Transportasi', href: '/footer/layanan/transportasi' },
  ],
  kebijakan: [
    { label: 'Ekonomi', href: '/footer/kebijakan/ekonomi' },
    { label: 'Lingkungan', href: '/footer/kebijakan/lingkungan' },
    { label: 'Digitalisasi', href: '/footer/kebijakan/digitalisasi' },
    { label: 'Sosial', href: '/footer/kebijakan/sosial' },
  ],
  informasi: [
    { label: 'Berita Terkini', href: '/footer/informasi/berita-terkini' },
    { label: 'Data Publik', href: '/footer/informasi/data-publik' },
    { label: 'Pengumuman', href: '/footer/informasi/pengumuman' },
    { label: 'FAQ', href: '/footer/informasi/faq' },
  ],
}
</script>

<template>
  <footer class="relative bg-[#13294b] text-white">
    <!-- Back to Top -->
    <button
      @click="scrollToTop"
      class="absolute -top-6 left-1/2 -translate-x-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#1f3b8b] text-white shadow-lg transition hover:bg-[#1b2f6f]"
      aria-label="Kembali ke atas"
    >
      <ArrowUp class="w-5 h-5" />
    </button>

    <div class="container-main pt-16 pb-8">
      <!-- Main Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
        <!-- Brand -->
        <div class="lg:col-span-2">
          <div class="flex items-center gap-3 mb-4">
            <img
              :src="logoSiapPublik"
              alt="SIAP PUBLIK Logo"
              class="h-12 w-auto brightness-0 invert"
            />
          </div>

          <p class="text-white/70 mb-6 max-w-sm text-sm leading-relaxed">
            Portal resmi layanan publik Indonesia yang menyediakan akses mudah ke
            berbagai layanan pemerintah dan informasi publik.
          </p>

          <div class="space-y-3">
            <a
              href="mailto:info@siappublik.go.id"
              class="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
            >
              <Mail class="w-4 h-4" />
              <span class="text-sm">info@siappublik.go.id</span>
            </a>

            <a
              href="tel:1500500"
              class="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
            >
              <Phone class="w-4 h-4" />
              <span class="text-sm">1500-500</span>
            </a>

            <div class="flex items-start gap-3 text-white/70">
              <MapPin class="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span class="text-sm">
                Jl. Medan Merdeka Barat No. 9, Jakarta Pusat, DKI Jakarta 10110
              </span>
            </div>
          </div>
        </div>

        <!-- Link Columns -->
        <div v-for="(links, key) in footerLinks" :key="key">
          <h4 class="font-semibold text-white mb-4 capitalize">{{ key }}</h4>
          <ul class="space-y-2">
            <li v-for="(link, idx) in links" :key="idx">
              <RouterLink
                :to="link.href"
                class="text-sm text-white/70 hover:text-white transition-colors"
              >
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom -->
      <div class="pt-8 border-t border-white/10">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <!-- Social -->
          <div class="flex items-center gap-3">
            <span class="text-sm text-white/70">Ikuti kami:</span>
            <div class="flex items-center gap-2">
              <a
                href="#"
                class="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
              >
                <Facebook class="w-4 h-4" />
              </a>
              <a
                href="#"
                class="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
              >
                <Twitter class="w-4 h-4" />
              </a>
              <a
                href="#"
                class="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
              >
                <Instagram class="w-4 h-4" />
              </a>
              <a
                href="#"
                class="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white"
              >
                <Youtube class="w-4 h-4" />
              </a>
            </div>
          </div>

          <!-- Copyright -->
          <p class="text-sm text-white/60">
            © {{ currentYear }} SIAP PUBLIK. Hak Cipta Dilindungi.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>
