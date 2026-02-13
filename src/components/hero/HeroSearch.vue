<script setup lang="ts">
interface SearchResult {
  id: string
  title: string
  type: 'news' | 'service'
}

const props = defineProps<{
  currentTime: Date
  query: string
  searchResults: SearchResult[]
  formatDate: (d: Date) => string
  formatTime: (d: Date) => string
  onSelect: (item: SearchResult) => void
}>()

const emit = defineEmits<{
  (e: 'update:query', value: string): void
}>()

const onInput = (event: Event) => {
  emit('update:query', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs text-slate-500">{{ props.formatDate(props.currentTime) }}</p>
        <p class="text-lg font-semibold text-slate-900 tracking-tight">
          {{ props.formatTime(props.currentTime) }}
        </p>
      </div>

      <div
        class="flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700"
      >
        <span
          class="flex h-6 w-6 items-center justify-center rounded-full bg-white text-sky-600 shadow-sm"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            class="h-4 w-4"
          >
            <circle cx="12" cy="12" r="4"></circle>
            <path
              d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
            ></path>
          </svg>
        </span>
        <span>Jakarta 29&deg; C, Cerah</span>
      </div>
    </div>

    <div class="mt-6 max-w-3xl">
      <h1
        class="text-3xl font-bold leading-tight text-[#1b2a57] md:text-4xl lg:text-5xl"
      >
        Akses Layanan Publik Indonesia,
        <span class="text-[#e83d78]">Lebih Mudah &amp; Terpadu</span>
      </h1>
      <p class="mt-3 text-sm text-slate-500 md:text-base">
        Portal resmi layanan publik Indonesia. Temukan informasi, ajukan
        permohonan, dan pantau status layanan Anda dengan mudah.
      </p>
    </div>

    <div class="relative mt-6 max-w-2xl">
      <div class="relative">
        <span
          class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            class="h-5 w-5"
          >
            <circle cx="11" cy="11" r="7"></circle>
            <path d="M20 20l-3.5-3.5"></path>
          </svg>
        </span>
        <input
          :value="props.query"
          type="text"
          placeholder="Cari layanan, informasi, atau kebijakan..."
          class="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-24 text-sm text-slate-700 shadow-sm transition focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1f3b8b]/10"
          @input="onInput"
        />
        <button
          type="button"
          class="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-[#1f3b8b] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1b2f6f]"
        >
          Cari
        </button>
      </div>

      <div
        v-if="props.query && props.searchResults.length"
        class="absolute z-20 mt-3 w-full overflow-hidden rounded-xl border border-slate-100 bg-white shadow-lg"
      >
        <button
          v-for="item in props.searchResults.slice(0, 8)"
          :key="`${item.type}-${item.id}`"
          type="button"
          class="w-full border-b border-slate-100 px-4 py-3 text-left transition last:border-b-0 hover:bg-slate-50"
          @click="props.onSelect(item)"
        >
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="text-sm font-semibold text-slate-900">{{ item.title }}</p>
              <p class="text-xs text-slate-500">
                {{ item.type === 'news' ? 'Berita' : 'Layanan Publik' }}
              </p>
            </div>
            <span
              class="mt-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500"
            >
              {{ item.type === 'news' ? 'NEWS' : 'SERVICE' }}
            </span>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>
