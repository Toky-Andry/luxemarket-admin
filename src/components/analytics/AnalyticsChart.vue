<template>
  <div class="grid grid-cols-12 gap-4">

    <!-- Sales Over Time -->
    <div class="col-span-8 bg-white rounded-xl border border-[#dcdde5] p-5 shadow-sm">
      <div class="flex items-center justify-between mb-4">
        <h4 class="text-sm font-bold text-[#111217]">Sales Over Time</h4>
        <div class="flex gap-1.5">
          <button v-for="p in ['Daily','Weekly']" :key="p"
            class="px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors"
            :class="activeView === p ? 'bg-primary text-white' : 'bg-[#f6f6f8] text-[#646887] hover:bg-[#eaeaec]'"
            @click="activeView = p">{{ p }}</button>
        </div>
      </div>
      <div class="relative h-[180px]">
        <svg class="w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="none">
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#1f37d6" stop-opacity="0.12"/>
              <stop offset="100%" stop-color="#1f37d6" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <line x1="0" x2="800" y1="40"  y2="40"  stroke="#f0f1f4" stroke-width="1"/>
          <line x1="0" x2="800" y1="100" y2="100" stroke="#f0f1f4" stroke-width="1"/>
          <line x1="0" x2="800" y1="160" y2="160" stroke="#f0f1f4" stroke-width="1"/>
          <path d="M0,160 C80,155 160,150 240,145 C320,140 400,138 480,135 C560,132 640,128 720,125 L800,122 L800,200 L0,200 Z" fill="#f0f1f4" opacity="0.5"/>
          <path d="M0,160 C80,155 160,150 240,145 C320,140 400,138 480,135 C560,132 640,128 720,125 L800,122" fill="none" stroke="#dcdde5" stroke-width="1.5" stroke-dasharray="4,3"/>
          <path d="M0,150 C80,140 160,130 240,115 C320,100 400,95 480,75 C560,55 640,50 720,40 L800,45 L800,200 L0,200 Z" fill="url(#grad1)"/>
          <path d="M0,150 C80,140 160,130 240,115 C320,100 400,95 480,75 C560,55 640,50 720,40 L800,45" fill="none" stroke="#1f37d6" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="480" cy="75" r="5" fill="#1f37d6"/>
          <circle cx="480" cy="75" r="9" fill="#1f37d6" opacity="0.15"/>
        </svg>
        <div class="absolute top-6 left-[52%] bg-[#111217] text-white rounded-lg px-3 py-2 text-[10px] leading-relaxed shadow-lg">
          <p class="font-bold">Oct 21 - Oct 27</p>
          <p>Sales: $34,200</p>
          <p class="text-emerald-400">+14% vs LW</p>
        </div>
      </div>
      <div class="flex justify-between px-1 mt-2">
        <span v-for="w in ['Week 1','Week 2','Week 3','Week 4']" :key="w" class="text-[10px] text-[#646887] font-medium uppercase tracking-wider">{{ w }}</span>
      </div>
    </div>

    <!-- Traffic Donut -->
    <div class="col-span-4 bg-white rounded-xl border border-[#dcdde5] p-5 shadow-sm">
      <h4 class="text-sm font-bold text-[#111217] mb-4">Traffic Sources</h4>
      <div class="flex justify-center mb-4">
        <div class="relative w-32 h-32">
          <svg viewBox="0 0 36 36" class="w-full h-full -rotate-90">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e8eaf5" stroke-width="3.5"/>
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#1f37d6" stroke-width="3.5" stroke-dasharray="42 58" stroke-dashoffset="0"/>
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#4f67e8" stroke-width="3.5" stroke-dasharray="28 72" stroke-dashoffset="-42"/>
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#93a3f5" stroke-width="3.5" stroke-dasharray="18 82" stroke-dashoffset="-70"/>
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#c7d0fa" stroke-width="3.5" stroke-dasharray="12 88" stroke-dashoffset="-88"/>
          </svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center">
            <p class="text-lg font-black text-[#111217]">14.2k</p>
            <p class="text-[9px] text-[#646887] font-medium uppercase tracking-wider">Visitors</p>
          </div>
        </div>
      </div>
      <div class="space-y-2">
        <div v-for="s in sources" :key="s.label" class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="w-2 h-2 rounded-full" :style="`background:${s.color}`"></div>
            <span class="text-xs text-[#646887]">{{ s.label }}</span>
          </div>
          <span class="text-xs font-bold text-[#111217]">{{ s.pct }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const activeView = ref('Weekly')
const sources = [
  { label: 'Direct',         pct: '42%', color: '#1f37d6' },
  { label: 'Organic Search', pct: '28%', color: '#4f67e8' },
  { label: 'Social Media',   pct: '18%', color: '#93a3f5' },
  { label: 'Referral',       pct: '12%', color: '#c7d0fa' },
]
</script>