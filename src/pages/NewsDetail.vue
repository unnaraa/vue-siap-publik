<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Eye, Clock } from 'lucide-vue-next'
import { newsItems, newsDetails } from '@/data/content'

import serviceCenterImg from '@/assets/images/service-center.jpg'
import healthcareImg from '@/assets/images/healthcare.jpg'
import educationImg from '@/assets/images/education.jpg'
import transportationImg from '@/assets/images/transportation.jpg'

const router = useRouter()
const route = useRoute()

const imageMap: Record<string, string> = {
  'service-center': serviceCenterImg,
  healthcare: healthcareImg,
  education: educationImg,
  transportation: transportationImg,
}

const news = computed(() =>
  newsItems.find(item => item.id === String(route.params.id))
)

const paragraphs = computed(() => {
  const id = news.value?.id ?? ''
  return newsDetails[id] ?? []
})

const formatViews = (views?: number) => {
  if (!views) return '0'
  if (views >= 1000) return `${(views / 1000).toFixed(1)}K`
  return views.toString()
}
</script>

<template>
  <section class="bg-white py-16">
    <div class="container-main">
      <button
        type="button"
        class="text-sm font-semibold text-[#1f3b8b]"
        @click="router.push('/news')"
      >
        Kembali ke daftar berita
      </button>

      <div class="mt-4 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_18px_40px_-30px_rgba(15,23,42,0.45)]">
        <div class="aspect-[16/9]">
          <img
            v-if="news"
            :src="imageMap[news.image]"
            :alt="news.title"
            class="h-full w-full object-cover"
          />
          <div v-else class="h-full w-full bg-slate-100"></div>
        </div>

        <div class="p-6">
          <span class="inline-flex text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 mb-3">
            {{ news?.category ?? 'Informasi' }}
          </span>

          <h1 class="text-2xl md:text-3xl font-bold text-[#1b2a57]">
            {{ news?.title ?? 'Berita Tidak Ditemukan' }}
          </h1>

          <div class="mt-2 flex items-center gap-4 text-xs text-slate-500">
            <span class="flex items-center gap-1">
              <Clock class="w-3.5 h-3.5" />
              {{ news?.publishedAt ?? '-' }}
            </span>
            <span class="flex items-center gap-1">
              <Eye class="w-3.5 h-3.5" />
              {{ formatViews(news?.views) }}
            </span>
          </div>

          <p class="mt-4 text-sm md:text-base text-slate-600 leading-relaxed">
            {{
              news?.excerpt ??
              'Konten berita lengkap akan ditampilkan pada halaman ini.'
            }}
          </p>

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
              `newsDetails`.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
