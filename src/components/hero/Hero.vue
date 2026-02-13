<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import {
  heroSlides,
  announcements,
  agendas,
  newsItems,
  services,
  type NewsItem,
  type Service,
} from '@/data/content'

import heroImage from '@/assets/images/hero-indonesia.jpg'
import serviceCenter from '@/assets/images/service-center.jpg'
import education from '@/assets/images/education.jpg'

import HeroSearch from './HeroSearch.vue'
import HeroSlider from './HeroSlider.vue'
import HeroSideCards from './HeroSideCards.vue'

type SearchResult = (NewsItem | Service) & { type: 'news' | 'service' }

const router = useRouter()

const imageMap: Record<string, string> = {
  'hero-indonesia': heroImage,
  'service-center': serviceCenter,
  education: education,
}

const currentTime = ref(new Date())
const currentSlide = ref(0)
const searchQuery = ref('')

/* ===== Time ===== */
onMounted(() => {
  const timer = setInterval(() => {
    currentTime.value = new Date()
  }, 1000)

  const slider = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % heroSlides.length
  }, 5000)

  onUnmounted(() => {
    clearInterval(timer)
    clearInterval(slider)
  })
})

/* ===== Computed ===== */
const searchResults = computed<SearchResult[]>(() => {
  if (!searchQuery.value.trim()) return []

  const q = searchQuery.value.toLowerCase()

  const news = newsItems
    .filter(n => n.title.toLowerCase().includes(q))
    .map(n => ({ ...n, type: 'news' as const }))

  const service = services
    .filter(s => s.title.toLowerCase().includes(q))
    .map(s => ({ ...s, type: 'service' as const }))

  return [...news, ...service]
})

const formatDate = (d: Date) =>
  d.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

const formatTime = (d: Date) =>
  d.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }) + ' WIB'

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % heroSlides.length
}
const prevSlide = () => {
  currentSlide.value =
    (currentSlide.value - 1 + heroSlides.length) % heroSlides.length
}

const handleSelect = (item: SearchResult) => {
  router.push(item.type === 'news' ? `/news/${item.id}` : `/service/${item.id}`)
}
</script>

<template>
  <section class="pb-16">
    <div class="container-main">
      <HeroSearch
        v-model:query="searchQuery"
        :current-time="currentTime"
        :search-results="searchResults"
        :format-date="formatDate"
        :format-time="formatTime"
        :on-select="handleSelect"
      />

      <div
        class="mt-10 grid gap-6 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)]"
      >
        <HeroSlider
          :slides="heroSlides"
          :current-slide="currentSlide"
          :image-map="imageMap"
          :next-slide="nextSlide"
          :prev-slide="prevSlide"
        />
        <HeroSideCards :announcements="announcements" :agendas="agendas" />
      </div>
    </div>
  </section>
</template>
