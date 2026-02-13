<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { footerDetails } from '@/data/content'

const route = useRoute()
const router = useRouter()

const title = computed(() => {
  const slug = String(route.params.slug || '')
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
})

const section = computed(() =>
  String(route.params.section || 'Informasi')
    .replace('-', ' ')
)

const paragraphs = computed(() => footerDetails[route.path] ?? [])
</script>

<template>
  <section class="bg-white py-16">
    <div class="container-main">
      <button
        type="button"
        class="text-sm font-semibold text-[#1f3b8b]"
        @click="router.push('/')"
      >
        Kembali ke Beranda
      </button>

      <div class="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-6">
        <div class="text-xs uppercase tracking-[0.2em] text-slate-400">
          {{ section }}
        </div>
        <h1 class="mt-3 text-2xl md:text-3xl font-bold text-[#1b2a57]">
          {{ title || 'Informasi' }}
        </h1>
        <div class="mt-3 space-y-3">
          <p
            v-for="(text, idx) in paragraphs"
            :key="idx"
            class="text-sm md:text-base text-slate-600 leading-relaxed"
          >
            {{ text }}
          </p>
          <p v-if="!paragraphs.length" class="text-sm text-slate-500">
            Tambahkan paragraf detail pada `src/data/content.ts` bagian
            `footerDetails`.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
