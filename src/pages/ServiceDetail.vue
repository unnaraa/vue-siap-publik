<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { services, serviceDetails } from '@/data/content'

const route = useRoute()
const router = useRouter()

const service = computed(() =>
  services.find(item => item.id === String(route.params.id))
)

const paragraphs = computed(() => {
  const id = service.value?.id ?? ''
  return serviceDetails[id] ?? []
})

const backToList = () => {
  router.push(`/services/${service.value?.category ?? 'layanan'}`)
}
</script>

<template>
  <section class="bg-white py-16">
    <div class="container-main">
      <button
        type="button"
        class="text-sm font-semibold text-[#1f3b8b]"
        @click="backToList"
      >
        Kembali ke daftar layanan
      </button>

      <div class="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-6">
        <h1 class="text-2xl md:text-3xl font-bold text-[#1b2a57]">
          {{ service?.title ?? 'Layanan Tidak Ditemukan' }}
        </h1>
        <p class="mt-2 text-sm text-slate-500">
          {{ service?.subcategory ?? 'Layanan Publik' }}
        </p>

        <p class="mt-4 text-sm md:text-base text-slate-600 leading-relaxed">
          {{
            service?.description ??
            'Konten detail untuk layanan ini akan segera tersedia.'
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
            `serviceDetails`.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
