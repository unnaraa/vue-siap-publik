<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import MegaMenu from './MegaMenu.vue'
import type { MenuItem } from '@/data/menu'
import { ChevronDown, Search, X } from 'lucide-vue-next'
import logo from '@/assets/images/logo-siap-publik.png'

const props = defineProps<{
  menuItems: MenuItem[]
  activeMenu: string | null
  isMobileOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'open', id: string | null): void
  (e: 'close'): void
  (e: 'mobile-close'): void
}>()

const activeMobile = ref<string | null>(null)
const isSearchOpen = ref(false)
const searchQuery = ref('')

const normalizedQuery = computed(() => searchQuery.value.trim().toLowerCase())

type SearchResult = {
  label: string
  href: string
  section: string
  category?: string
}

const searchResults = computed<SearchResult[]>(() => {
  if (!normalizedQuery.value) return []

  const results: SearchResult[] = []

  props.menuItems.forEach(item => {
    const section = item.label

    if (item.megaMenu) {
      item.megaMenu.forEach(category => {
        category.links.forEach(link => {
          const labelMatch = link.label.toLowerCase().includes(normalizedQuery.value)
          const categoryMatch = category.title
            .toLowerCase()
            .includes(normalizedQuery.value)
          const sectionMatch = section.toLowerCase().includes(normalizedQuery.value)

          if (labelMatch || categoryMatch || sectionMatch) {
            results.push({
              label: link.label,
              href: link.href,
              section,
              category: category.title,
            })
          }
        })
      })
    } else if (item.href) {
      if (item.label.toLowerCase().includes(normalizedQuery.value)) {
        results.push({ label: item.label, href: item.href, section })
      }
    }
  })

  return results
})

const toggleSearch = () => {
  isSearchOpen.value = !isSearchOpen.value
  if (!isSearchOpen.value) {
    searchQuery.value = ''
  }
}

const closeMobileMenu = () => {
  emit('mobile-close')
  activeMobile.value = null
  isSearchOpen.value = false
  searchQuery.value = ''
}

watch(
  () => props.isMobileOpen,
  open => {
    if (!open) {
      activeMobile.value = null
      isSearchOpen.value = false
      searchQuery.value = ''
    }
  }
)
</script>

<template>
  <!-- Desktop Menu -->
  <div class="hidden lg:flex flex-1 items-center justify-center gap-2">
    <div
      v-for="item in props.menuItems"
      :key="item.id"
      class="relative"
      @mouseenter="item.megaMenu ? emit('open', item.id) : emit('open', null)"
      @mouseleave="item.megaMenu && emit('close')"
      @focusin="item.megaMenu && emit('open', item.id)"
    >
      <RouterLink
        v-if="!item.megaMenu && item.href"
        :to="item.href"
        class="px-4 py-2 rounded-full text-sm font-medium flex items-center gap-1 transition text-slate-600 hover:text-slate-800 hover:bg-slate-100"
      >
        {{ item.label }}
      </RouterLink>
      <button
        v-else
        type="button"
        class="px-4 py-2 rounded-full text-sm font-medium flex items-center gap-1 transition"
        :class="
          props.activeMenu === item.id
            ? 'text-[#1f3b8b] bg-slate-100'
            : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100'
        "
        :aria-expanded="props.activeMenu === item.id"
        @click="emit('open', props.activeMenu === item.id ? null : item.id)"
        @keydown.esc="emit('close')"
      >
        {{ item.label }}
        <ChevronDown
          v-if="item.megaMenu"
          class="w-4 h-4 transition-transform"
          :class="props.activeMenu === item.id && 'rotate-180'"
        />
      </button>

      <MegaMenu
        v-if="item.megaMenu && props.activeMenu === item.id"
        :categories="item.megaMenu"
        @mouseenter="emit('open', item.id)"
        @mouseleave="emit('close')"
        @close="emit('close')"
      />
    </div>
  </div>

  <!-- Mobile Menu -->
  <div
    v-if="props.isMobileOpen"
    class="lg:hidden fixed inset-0 z-[60] bg-white/95 backdrop-blur"
    @click.self="closeMobileMenu"
  >
    <div class="container-main h-full flex flex-col">
      <div class="flex items-center justify-between h-16">
        <RouterLink to="/" class="flex items-center gap-3" @click="closeMobileMenu">
          <img
            :src="logo"
            alt="SIAP PUBLIK"
            class="h-11 w-auto"
          />
        </RouterLink>

        <div class="flex items-center gap-2">
          <button
            class="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition"
            aria-label="Search"
            @click="toggleSearch"
          >
            <Search class="w-5 h-5" />
          </button>
          <button
            class="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition"
            @click="closeMobileMenu"
            aria-label="Close"
          >
            <X class="w-5 h-5" />
          </button>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto overscroll-contain pb-8">
        <div v-if="isSearchOpen" class="pt-4">
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Cari layanan, kebijakan, informasi..."
              class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm focus:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1f3b8b]/10"
            />
          </div>

          <div class="mt-4 space-y-3">
            <p class="text-xs uppercase tracking-[0.2em] text-slate-400">Hasil Pencarian</p>

            <div v-if="searchResults.length" class="space-y-2">
              <RouterLink
                v-for="result in searchResults"
                :key="result.href"
                :to="result.href"
                class="block rounded-xl border border-slate-100 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm"
                @click="closeMobileMenu"
              >
                <p class="font-semibold text-[#1b2a57]">{{ result.label }}</p>
                <p class="text-xs text-slate-500">
                  {{ result.section }}
                  <span v-if="result.category">&bull; {{ result.category }}</span>
                </p>
              </RouterLink>
            </div>

            <div v-else class="rounded-xl border border-dashed border-slate-200 p-4 text-sm text-slate-500">
              {{ normalizedQuery ? 'Tidak ada hasil yang cocok.' : 'Ketik kata kunci untuk mencari.' }}
            </div>
          </div>
        </div>

        <div v-else class="py-6 space-y-4">
          <div v-for="item in props.menuItems" :key="item.id" class="border-b border-slate-100 pb-4">
            <RouterLink
              v-if="!item.megaMenu && item.href"
              :to="item.href"
              class="block text-lg font-semibold text-[#1b2a57]"
              @click="closeMobileMenu"
            >
              {{ item.label }}
            </RouterLink>
            <button
              v-else
              type="button"
              class="w-full flex items-center justify-between text-left text-lg font-semibold text-[#1b2a57]"
              @click="item.megaMenu && (activeMobile = activeMobile === item.id ? null : item.id)"
              :aria-expanded="activeMobile === item.id"
            >
              {{ item.label }}
              <ChevronDown
                v-if="item.megaMenu"
                class="w-5 h-5 transition-transform duration-300"
                :class="activeMobile === item.id && 'rotate-180'"
              />
            </button>

            <div
              v-if="item.megaMenu && activeMobile === item.id"
              class="mt-4 rounded-2xl bg-slate-50 p-4 space-y-4"
            >
              <div v-for="cat in item.megaMenu" :key="cat.title" class="space-y-2">
                <h4 class="text-sm font-semibold text-slate-700">{{ cat.title }}</h4>
                <RouterLink
                  v-for="link in cat.links"
                  :key="link.href"
                  :to="link.href"
                  class="block rounded-xl bg-white px-3 py-2 text-sm text-slate-600 shadow-sm"
                  @click="closeMobileMenu"
                >
                  {{ link.label }}
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
