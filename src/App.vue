<script setup lang="ts">
import Navbar from './components/navbar/Navbar.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div id="app" class="min-h-screen flex flex-col bg-slate-50">
    <Navbar />

    <main class="flex-1 pt-24 md:pt-28">
      <RouterView />
    </main>

    <Footer />
  </div>
</template>
