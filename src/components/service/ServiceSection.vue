<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'

import { services, subcategories } from '@/data/content'
import type { Service } from '@/data/content'
import ServiceCard from './ServiceCard.vue'

const props = defineProps<{
  initialCategory?: 'layanan' | 'kebijakan'
  hideCta?: boolean
}>()

const router = useRouter()

const activeCategory = ref<'layanan' | 'kebijakan'>(
  props.initialCategory ?? 'layanan'
)
const activeSubcategory = ref<string | null>(null)

const filteredServices = computed(() => {
  return services.filter((service: Service) => {
    if (service.category !== activeCategory.value) return false
    if (
      activeSubcategory.value &&
      service.subcategory !== activeSubcategory.value
    )
      return false
    return true
  })
})

const handleCategoryChange = (category: 'layanan' | 'kebijakan') => {
  activeCategory.value = category
  activeSubcategory.value = null
}

const navigateToAll = () => {
  router.push(`/services/${activeCategory.value}`)
}

watch(
  () => props.initialCategory,
  value => {
    if (value && value !== activeCategory.value) {
      activeCategory.value = value
      activeSubcategory.value = null
    }
  }
)
</script>

<template>
  <section class="py-16 bg-slate-50">
    <div class="container-main">

      <!-- Header -->
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-bold text-[#1b2a57] mb-3">
          Layanan & Kebijakan
        </h2>
        <p class="text-sm md:text-base text-slate-500 max-w-2xl mx-auto">
          Temukan berbagai layanan publik dan informasi kebijakan pemerintah
          Indonesia
        </p>
      </div>

      <!-- Category Tabs -->
      <div class="flex justify-center mb-6">
        <div
          class="inline-flex items-center rounded-full bg-white p-1.5 shadow-sm ring-1 ring-slate-100"
        >
          <button
            @click="handleCategoryChange('layanan')"
            :class="[
              'px-5 py-2 rounded-full text-sm font-semibold transition',
              activeCategory === 'layanan'
                ? 'bg-[#1f3b8b] text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            ]"
          >
            Layanan Publik
          </button>

          <button
            @click="handleCategoryChange('kebijakan')"
            :class="[
              'px-5 py-2 rounded-full text-sm font-semibold transition',
              activeCategory === 'kebijakan'
                ? 'bg-[#1f3b8b] text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            ]"
          >
            Kebijakan
          </button>
        </div>
      </div>

      <!-- Subcategory -->
      <div class="flex flex-wrap justify-center gap-2 mb-10">
        <button
          @click="activeSubcategory = null"
          :class="[
            'px-3.5 py-1.5 rounded-full text-xs md:text-sm font-medium transition',
            !activeSubcategory
              ? 'bg-white border border-slate-200 text-[#1b2a57] shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          ]"
        >
          Semua
        </button>

        <button
          v-for="sub in subcategories[activeCategory]"
          :key="sub"
          @click="activeSubcategory = sub"
          :class="[
            'px-3.5 py-1.5 rounded-full text-xs md:text-sm font-medium transition',
            activeSubcategory === sub
              ? 'bg-white border border-slate-200 text-[#1b2a57] shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          ]"
        >
          {{ sub }}
        </button>
      </div>

      <!-- Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <RouterLink
          v-for="(service, idx) in filteredServices"
          :key="service.id"
          :to="`/service/${service.id}`"
          class="block"
        >
          <ServiceCard
            :service="service"
            :delay="idx * 50"
          />
        </RouterLink>
      </div>

      <!-- View All -->
      <div v-if="!props.hideCta" class="text-center mt-10">
        <button
          @click="navigateToAll"
          class="inline-flex items-center gap-2 rounded-full bg-[#1f3b8b] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1b2f6f] group"
        >
          Lihat Semua
          
          {{ activeCategory === 'layanan' ? 'Layanan' : 'Kebijakan' }}
          <ArrowRight
            class="text-white w-4 h-4 group-hover:translate-x-1 transition-transform"
          />
        </button>
      </div>

    </div>
  </section>
</template>
