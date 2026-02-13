<script setup lang="ts">
interface Slide {
  id: string
  title: string
  description: string
  image: string
}

const props = defineProps<{
  slides: Slide[]
  currentSlide: number
  imageMap: Record<string, string>
  nextSlide: () => void
  prevSlide: () => void
}>()
</script>

<template>
  <div class="group relative overflow-hidden rounded-2xl bg-slate-200 shadow-[0_20px_45px_-35px_rgba(15,23,42,0.55)]">
    <div class="relative h-[320px] sm:h-[360px] lg:h-[420px]">
      <div
        v-for="(slide, idx) in props.slides"
        :key="slide.id"
        class="absolute inset-0 transition-opacity duration-700"
        :class="idx === props.currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'"
      >
        <img
          :src="props.imageMap[slide.image]"
          class="h-full w-full object-cover"
          :alt="slide.title"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent"></div>
        <div class="absolute bottom-6 left-6 right-6 text-white">
          <p class="text-lg font-semibold md:text-xl">{{ slide.title }}</p>
          <p class="mt-1 text-sm text-white/80">{{ slide.description }}</p>
        </div>
      </div>
    </div>

    <button
      type="button"
      class="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/80 px-3 py-2 text-slate-700 shadow-sm transition hover:bg-white group-hover:flex"
      aria-label="Slide sebelumnya"
      @click="props.prevSlide"
    >
      &lsaquo;
    </button>
    <button
      type="button"
      class="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/80 px-3 py-2 text-slate-700 shadow-sm transition hover:bg-white group-hover:flex"
      aria-label="Slide berikutnya"
      @click="props.nextSlide"
    >
      &rsaquo;
    </button>

    <div class="absolute bottom-5 right-6 flex items-center gap-2">
      <span
        v-for="(slide, idx) in props.slides"
        :key="`${slide.id}-dot`"
        class="h-2 w-2 rounded-full"
        :class="idx === props.currentSlide ? 'bg-white' : 'bg-white/40'"
      ></span>
    </div>
  </div>
</template>
