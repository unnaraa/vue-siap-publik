<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ServiceSection from '@/components/service/ServiceSection.vue'

const route = useRoute()

const category = computed<'layanan' | 'kebijakan'>(() => {
  const value = route.params.category
  return value === 'kebijakan' ? 'kebijakan' : 'layanan'
})
</script>

<template>
  <ServiceSection :initial-category="category" :hide-cta="true" />
</template>
