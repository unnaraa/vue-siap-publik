<script setup lang="ts">
import {
  IdCard,
  Heart,
  GraduationCap,
  Car,
  Users,
  Syringe,
  Award,
  Receipt,
  Store,
  Leaf,
  Wifi,
  HandCoins
} from 'lucide-vue-next'

import type { Service } from '@/data/content'

const props = defineProps<{
  service: Service
  delay: number
}>()

const iconMap: Record<string, any> = {
  'id-card': IdCard,
  heart: Heart,
  'graduation-cap': GraduationCap,
  car: Car,
  users: Users,
  syringe: Syringe,
  award: Award,
  receipt: Receipt,
  store: Store,
  leaf: Leaf,
  wifi: Wifi,
  'hand-coins': HandCoins
}

const IconComponent = iconMap[props.service.icon] || IdCard
</script>

<template>
  <div
    class="group cursor-pointer rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.45)] transition hover:-translate-y-1 hover:shadow-[0_22px_48px_-32px_rgba(15,23,42,0.5)]"
    :style="{ animationDelay: delay + 'ms' }"
  >
    <div class="flex items-start gap-4">
      <div
        class="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#1f3b8b] transition group-hover:bg-[#1f3b8b] group-hover:text-white flex-shrink-0"
      >
        <component :is="IconComponent" class="w-6 h-6" />
      </div>

      <div class="flex-1 min-w-0">
        <h3
          class="text-sm font-semibold text-[#1b2a57] group-hover:text-[#1f3b8b] transition-colors mb-1"
        >
          {{ service.title }}
        </h3>

        <p class="text-xs text-slate-500 leading-relaxed">
          {{ service.description }}
        </p>

        <div class="mt-3 flex items-center gap-2">
          <span
            class="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-semibold"
          >
            {{ service.subcategory }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
