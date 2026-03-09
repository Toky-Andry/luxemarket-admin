<template>
  <Transition name="fade">
    <div v-if="!isOnline" class="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-white gap-6">
      <div class="flex flex-col items-center gap-4 text-center px-8">
        <!-- Icone -->
        <div class="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center">
          <span class="material-symbols-outlined text-red-400" style="font-size:32px">wifi_off</span>
        </div>
        <div>
          <h2 class="text-[#111217] text-xl font-bold">Connection Required</h2>
          <p class="text-[#646887] text-sm mt-1.5 max-w-xs leading-relaxed">
            This admin panel requires an active internet connection to load icons and resources.
          </p>
        </div>
        <!-- Status -->
        <div class="flex items-center gap-2 bg-red-50 border border-red-100 rounded-lg px-4 py-2">
          <div class="w-2 h-2 rounded-full bg-red-400 animate-pulse"></div>
          <span class="text-red-500 text-xs font-semibold">No internet connection detected</span>
        </div>
        <!-- Retry -->
        <button
          @click="retry"
          class="mt-2 flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-primary/90 transition-all shadow-sm"
        >
          <span class="material-symbols-outlined" style="font-size:16px">refresh</span>
          Retry
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isOnline = ref(navigator.onLine)

const updateStatus = () => { isOnline.value = navigator.onLine }
const retry = () => { isOnline.value = navigator.onLine }

onMounted(() => {
  window.addEventListener('online', updateStatus)
  window.addEventListener('offline', updateStatus)
})
onUnmounted(() => {
  window.removeEventListener('online', updateStatus)
  window.removeEventListener('offline', updateStatus)
})
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>