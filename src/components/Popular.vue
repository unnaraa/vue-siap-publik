<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Eye, TrendingUp, ArrowRight } from 'lucide-vue-next'
import { popularContent } from '@/data/content'

const router = useRouter()

const formatViews = (views: number) => {
  if (views >= 1000) {
    return (views / 1000).toFixed(1) + 'K'
  }
  return views.toString()
}

const goToDetail = (id: string) => {
  router.push(`/popular/${id}`)
}
</script>

<template>
  <section class="bg-white py-16">
    <div class="container-main">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <!-- LEFT SIDE (Sticky Header) -->
        <div class="lg:col-span-4">
          <div class="lg:sticky lg:top-28">
            <div class="flex items-center gap-2 text-amber-500 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              <TrendingUp class="w-4 h-4" />
              <span>Trending</span>
            </div>

            <h2 class="text-2xl md:text-3xl font-bold text-[#1b2a57] mb-4">
              Konten Populer
            </h2>

            <p class="text-sm md:text-base text-slate-500 mb-6">
              Informasi dan layanan yang paling banyak dicari oleh masyarakat Indonesia
            </p>

            <button
              @click="router.push('/popular')"
              class="inline-flex items-center gap-2 text-[#1f3b8b] font-semibold text-sm hover:gap-3 transition-all"
            >
              Lihat Semua
              <ArrowRight class="w-4 h-4" />
            </button>
          </div>
        </div>

        <!-- RIGHT SIDE (List) -->
        <div class="lg:col-span-8">
          <div class="rounded-2xl border border-slate-100 bg-white shadow-[0_22px_45px_-35px_rgba(15,23,42,0.45)]">
            <div class="divide-y divide-slate-100">
              <button
                v-for="(item, idx) in popularContent"
                :key="item.id"
                @click="goToDetail(item.id)"
                class="group w-full text-left flex items-center gap-4 px-5 py-4 transition hover:bg-slate-50"
              >
                <!-- Rank -->
                <div
                  class="flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold"
                  :class="idx < 3 ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'"
                >
                  {{ idx + 1 }}
                </div>

                <!-- Content -->
                <div class="flex-1 min-w-0">
                  <h3 class="text-sm font-semibold text-[#1b2a57] group-hover:text-[#1f3b8b] transition-colors">
                    {{ item.title }}
                  </h3>

                  <div class="flex flex-wrap items-center gap-3 mt-1">
                    <span class="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-semibold">
                      {{ item.category }}
                    </span>

                    <span class="flex items-center gap-1 text-xs text-slate-500">
                      <Eye class="w-3.5 h-3.5" />
                      {{ formatViews(item.views) }} dilihat
                    </span>
                  </div>
                </div>

                <!-- Arrow -->
                <ArrowRight
                  class="w-5 h-5 text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
