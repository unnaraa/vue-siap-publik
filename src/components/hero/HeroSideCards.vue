<script setup lang="ts">
import type { Announcement, Agenda } from '@/data/content'

const props = defineProps<{
  announcements: Announcement[]
  agendas: Agenda[]
}>()
</script>

<template>
  <div class="space-y-6">
    <div class="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_16px_35px_-28px_rgba(15,23,42,0.35)]">
      <div class="flex items-center gap-2 text-sm font-semibold text-slate-900">
        <span class="flex h-7 w-7 items-center justify-center rounded-full bg-amber-50 text-amber-500">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            class="h-4 w-4"
          >
            <path d="M15 17h-6"></path>
            <path d="M12 3v4"></path>
            <path d="M12 21v-2"></path>
            <path d="M4.2 17.4a9 9 0 1 1 15.6 0"></path>
          </svg>
        </span>
        <span>Pengumuman Penting</span>
      </div>

      <ul class="mt-4 space-y-3">
        <li v-for="item in props.announcements" :key="item.id" class="flex gap-3">
          <span
            class="mt-1 h-2 w-2 rounded-full"
            :class="item.priority === 'high' ? 'bg-amber-400' : 'bg-slate-300'"
          ></span>
          <div>
            <p class="text-sm font-semibold text-slate-900">{{ item.title }}</p>
            <p class="mt-1 text-xs text-slate-400">{{ item.date }}</p>
          </div>
        </li>
      </ul>
    </div>

    <div class="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_16px_35px_-28px_rgba(15,23,42,0.35)]">
      <div class="flex items-center gap-2 text-sm font-semibold text-slate-900">
        <span class="flex h-7 w-7 items-center justify-center rounded-full bg-pink-50 text-pink-500">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            class="h-4 w-4"
          >
            <rect x="3" y="4" width="18" height="17" rx="2"></rect>
            <path d="M8 2v4M16 2v4"></path>
            <path d="M3 10h18"></path>
          </svg>
        </span>
        <span>Agenda Nasional</span>
      </div>

      <ul class="mt-4 space-y-3">
        <li v-for="item in props.agendas" :key="item.id" class="space-y-1">
          <p class="text-sm font-semibold text-slate-900">{{ item.title }}</p>
          <p class="text-xs text-slate-400">
            {{ item.date }} &bull; {{ item.location }}
          </p>
        </li>
      </ul>
    </div>
  </div>
</template>
