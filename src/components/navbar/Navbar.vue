<script setup lang="ts">
/**
 * Navbar - Vue 3 version
 * - Scroll detection
 * - Desktop hover mega menu
 * - Mobile accordion menu
 */

import { ref, onMounted, onUnmounted, watch } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import { menuItems } from '@/data/menu'
import { useRoute } from 'vue-router'
import logo from '@/assets/images/logo-siap-publik.png'
import DesktopMenu from './DesktopMenu.vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const activeMenu = ref<string | null>(null)
const closeTimer = ref<number | null>(null)
const route = useRoute()

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

const cancelClose = () => {
  if (closeTimer.value) {
    window.clearTimeout(closeTimer.value)
    closeTimer.value = null
  }
}

const openMenu = (id: string | null) => {
  cancelClose()
  activeMenu.value = id
}

const scheduleClose = () => {
  cancelClose()
  closeTimer.value = window.setTimeout(() => {
    activeMenu.value = null
    closeTimer.value = null
  }, 180)
}

const toggleMobile = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobile = () => {
  isMobileMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  cancelClose()
})

watch(
  () => route.fullPath,
  () => {
    activeMenu.value = null
    isMobileMenuOpen.value = false
  }
)
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
      isScrolled
        ? 'bg-white/95 backdrop-blur-md shadow-sm border-slate-100'
        : 'bg-white border-transparent'
    ]"
    @mouseleave="scheduleClose"
    @mouseenter="cancelClose"
  >
    <nav class="container-main">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-3">
          <img
            :src="logo"
            alt="SIAP PUBLIK"
            class="h-12 md:h-14 transition-transform hover:scale-105"
          />
        </RouterLink>

        <!-- Desktop -->
        <DesktopMenu
          :menu-items="menuItems"
          :active-menu="activeMenu"
          :is-mobile-open="isMobileMenuOpen"
          @open="openMenu"
          @close="scheduleClose"
          @mobile-close="closeMobile"
        />

        <!-- Mobile toggle -->
        <button
          class="lg:hidden p-2.5 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition"
          @click="toggleMobile"
        >
          <span class="sr-only">Toggle Menu</span>
          <Menu v-if="!isMobileMenuOpen" class="w-5 h-5" />
          <X v-else class="w-5 h-5" />
        </button>
      </div>
    </nav>

  </header>
</template>
