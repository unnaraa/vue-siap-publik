<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Eye, Clock, ArrowRight, Newspaper } from 'lucide-vue-next'
import { newsItems } from '@/data/content'

import serviceCenterImg from '@/assets/images/service-center.jpg'
import healthcareImg from '@/assets/images/healthcare.jpg'
import educationImg from '@/assets/images/education.jpg'
import transportationImg from '@/assets/images/transportation.jpg'

const router = useRouter()

const imageMap: Record<string, string> = {
  'service-center': serviceCenterImg,
  healthcare: healthcareImg,
  education: educationImg,
  transportation: transportationImg,
}

const formatViews = (views: number) => {
  if (views >= 1000) {
    return `${(views / 1000).toFixed(1)}K`
  }
  return views.toString()
}

const goToNews = (id: string) => {
  router.push(`/news/${id}`)
}
</script>

<template>
  <section class="bg-white py-16">
    <div class="container-main">
      <!-- Header -->
      <div class="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <div
            class="flex items-center gap-2 text-[#1f3b8b] uppercase tracking-[0.2em] text-xs font-semibold mb-3"
          >
            <Newspaper class="w-4 h-4" />
            <span>Berita & Informasi</span>
          </div>
          <h2 class="text-2xl md:text-3xl font-bold text-[#1b2a57]">
            Kabar Terbaru
          </h2>
        </div>

        <button
          @click="router.push('/news')"
          class="inline-flex items-center gap-2 text-[#1f3b8b] font-semibold text-sm hover:gap-3 transition-all"
        >
          Lihat Semua Berita
          <ArrowRight class="w-4 h-4" />
        </button>
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <button
          v-for="(news, idx) in newsItems"
          :key="news.id"
          @click="goToNews(news.id)"
          class="group overflow-hidden rounded-2xl border border-slate-100 bg-white text-left shadow-[0_18px_40px_-30px_rgba(15,23,42,0.45)] transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-32px_rgba(15,23,42,0.5)]"
        >
          <!-- Image -->
          <div class="aspect-[4/3] overflow-hidden">
            <img
              :src="imageMap[news.image]"
              :alt="news.title"
              class="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            />
          </div>

          <!-- Content -->
          <div class="p-5">
            <!-- Category -->
            <span
              class="inline-flex text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 mb-3"
            >
              {{ news.category }}
            </span>

            <!-- Title -->
            <h3 class="text-sm font-semibold text-[#1b2a57] mb-2 group-hover:text-[#1f3b8b] transition-colors">
              {{ news.title }}
            </h3>

            <!-- Excerpt -->
            <p class="text-xs text-slate-500 leading-relaxed mb-4">
              {{ news.excerpt }}
            </p>

            <!-- Meta -->
            <div class="flex items-center gap-4 text-xs text-slate-500">
              <span class="flex items-center gap-1">
                <Clock class="w-3.5 h-3.5" />
                {{ news.publishedAt }}
              </span>

              <span class="flex items-center gap-1">
                <Eye class="w-3.5 h-3.5" />
                {{ formatViews(news.views) }}
              </span>
            </div>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>
