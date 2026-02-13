<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { menuItems } from '@/data/menu'
import { megaMenuDetails } from '@/data/content'

const route = useRoute()

const linkInfo = computed(() => {
  const path = route.path

  for (const item of menuItems) {
    if (!item.megaMenu) continue

    for (const category of item.megaMenu) {
      for (const link of category.links) {
        if (link.href === path) {
          return {
            title: link.label,
            description: link.description,
            section: item.label,
            category: category.title,
          }
        }
      }
    }
  }

  return null
})

const fallbackTitle = computed(() => {
  const slug = (route.params.slug as string) || ''
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
})

const paragraphs = computed(() => megaMenuDetails[route.path] ?? [])
</script>

<template>
  <section class="bg-white py-16">
    <div class="container-main">
      <div class="text-xs uppercase tracking-[0.2em] text-slate-400">
        {{ linkInfo?.section ?? 'Informasi' }}
        <span v-if="linkInfo?.category">&bull; {{ linkInfo?.category }}</span>
      </div>

      <h1 class="mt-3 text-3xl md:text-4xl font-bold text-[#1b2a57]">
        {{ linkInfo?.title ?? fallbackTitle }}
      </h1>

      <p class="mt-2 text-sm md:text-base text-slate-500 max-w-2xl">
        {{
          linkInfo?.description ??
          'Halaman ini berisi informasi lengkap terkait layanan atau kebijakan yang Anda pilih.'
        }}
      </p>

      <div class="mt-8 rounded-2xl border border-slate-100 bg-slate-50 p-6">
        <div class="space-y-3">
          <p
            v-for="(text, idx) in paragraphs"
            :key="idx"
            class="text-sm md:text-base text-slate-600 leading-relaxed"
          >
            {{ text }}
          </p>
          <p v-if="!paragraphs.length" class="text-sm text-slate-500">
            Tambahkan paragraf detail pada `src/data/content.ts` bagian
            `megaMenuDetails`.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
