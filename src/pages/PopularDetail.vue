<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { popularContent, popularDetails } from '@/data/content'
import { Eye } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()

const item = computed(() =>
  popularContent.find(entry => entry.id === String(route.params.id))
)

const paragraphs = computed(() => {
  const id = item.value?.id ?? ''
  return popularDetails[id] ?? []
})

const formatViews = (views?: number) => {
  if (!views) return '0'
  if (views >= 1000) return (views / 1000).toFixed(1) + 'K'
  return views.toString()
}
</script>

<template>
  <section class="bg-white py-16">
    <div class="container-main">
      <button
        type="button"
        class="text-sm font-semibold text-[#1f3b8b]"
        @click="router.push('/popular')"
      >
        Kembali ke konten populer
      </button>

      <div class="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-6">
        <h1 class="text-2xl md:text-3xl font-bold text-[#1b2a57]">
          {{ item?.title ?? 'Konten Tidak Ditemukan' }}
        </h1>
        <div class="mt-2 flex items-center gap-3 text-sm text-slate-500">
          <span class="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600">
            {{ item?.category ?? 'Informasi' }}
          </span>
          <span class="flex items-center gap-1 text-xs">
            <Eye class="w-3.5 h-3.5" />
            {{ formatViews(item?.views) }} dilihat
          </span>
        </div>

        <div class="mt-4 space-y-3">
          <p
            v-for="(text, idx) in paragraphs"
            :key="idx"
            class="text-sm md:text-base text-slate-600 leading-relaxed"
          >
            {{ text }}
          </p>
          <p
            v-if="!paragraphs.length"
            class="text-sm md:text-base text-slate-500"
          >
            Tambahkan paragraf detail pada `src/data/content.ts` bagian
            `popularDetails`.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
