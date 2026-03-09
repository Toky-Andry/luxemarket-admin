<template>
  <Transition name="loader-fade">
    <div v-if="visible" class="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white">
      <div class="flex flex-col items-center gap-5">
        <!-- Logo animé -->
        <div class="bg-primary w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
          <span class="material-symbols-outlined text-white" style="font-size:28px">diamond</span>
        </div>
        <div class="text-center">
          <h1 class="text-[#111217] text-lg font-bold">LuxeMarket</h1>
          <p class="text-[#646887] text-xs font-medium uppercase tracking-widest mt-0.5">Admin Console</p>
        </div>
        <!-- Barre de progression -->
        <div class="w-48 h-1 bg-[#f0f0f5] rounded-full overflow-hidden">
          <div class="h-full bg-primary rounded-full animate-loading-bar"></div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const visible = ref(true)

onMounted(() => {
  setTimeout(() => {
    visible.value = false
  }, 1800)
})
</script>

<style scoped>
.loader-fade-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.loader-fade-leave-to {
  opacity: 0;
  transform: scale(1.03);
}

@keyframes loading-bar {
  0%   { width: 0%;   margin-left: 0; }
  60%  { width: 80%;  margin-left: 0; }
  100% { width: 100%; margin-left: 0; }
}
.animate-loading-bar {
  animation: loading-bar 1.6s ease-in-out forwards;
}
</style>