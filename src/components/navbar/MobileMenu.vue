<script setup lang="ts">
import DesktopMenu from './DesktopMenu.vue'
import type { MenuItem } from '@/data/menu'

defineProps<{
  menuItems: MenuItem[]
  activeMenu: string | null
  isMobileOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'open', id: string | null): void
  (e: 'close'): void
  (e: 'mobile-close'): void
}>()
</script>

<template>
  <DesktopMenu
    :menu-items="menuItems"
    :active-menu="activeMenu"
    :is-mobile-open="isMobileOpen"
    @open="emit('open', $event)"
    @close="emit('close')"
    @mobile-close="emit('mobile-close')"
  />
</template>
