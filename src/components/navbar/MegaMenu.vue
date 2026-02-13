<script setup lang="ts">
import type { MegaMenuCategory } from '@/data/menu'

defineProps<{
  categories: MegaMenuCategory[]
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()
</script>

<template>
  <div
    class="fixed left-0 right-0 top-20 z-40 border-t border-slate-100 bg-white/95 backdrop-blur shadow-[0_28px_45px_-35px_rgba(15,23,42,0.45)]"
  >
    <div class="container-main grid grid-cols-2 md:grid-cols-4 gap-8 py-8">
      <div
        v-for="(category, idx) in categories"
        :key="idx"
        class="space-y-3"
      >
        <div>
          <h3 class="text-sm font-semibold text-[#1b2a57]">
            {{ category.title }}
          </h3>
          <p v-if="category.description" class="text-xs text-slate-500">
            {{ category.description }}
          </p>
        </div>

        <ul class="space-y-1">
          <li v-for="link in category.links" :key="link.href">
            <RouterLink
              :to="link.href"
              class="block rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-[#1f3b8b]"
              @click="emit('close')"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
