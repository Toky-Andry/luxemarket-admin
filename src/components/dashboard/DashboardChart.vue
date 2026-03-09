<template>
  <div class="bg-white p-5 rounded-xl border border-[#dcdde5] shadow-sm">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h4 class="text-sm font-bold text-[#111217]">Sales Trends</h4>
        <p class="text-xs text-[#646887]">Performance analysis across all channels</p>
      </div>
      <div class="flex gap-1.5">
        <button v-for="p in periods" :key="p"
          class="px-2.5 py-1 text-xs font-semibold rounded-lg transition-colors"
          :class="activePeriod === p ? 'bg-primary text-white' : 'bg-[#f6f6f8] text-[#646887] hover:bg-[#eaeaec]'"
          @click="activePeriod = p">{{ p }}</button>
      </div>
    </div>
    <div class="relative h-[200px] w-full">
      <svg class="w-full h-full" viewBox="0 0 1000 250" preserveAspectRatio="none">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#1f37d6" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#1f37d6" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <line x1="0" x2="1000" y1="60"  y2="60"  stroke="#f0f1f4" stroke-width="1"/>
        <line x1="0" x2="1000" y1="130" y2="130" stroke="#f0f1f4" stroke-width="1"/>
        <line x1="0" x2="1000" y1="200" y2="200" stroke="#f0f1f4" stroke-width="1"/>
        <path d="M0,220 C100,190 200,240 300,150 C400,60 500,120 600,90 C700,60 800,30 900,45 L1000,20 L1000,250 L0,250 Z" fill="url(#grad)"/>
        <path d="M0,220 C100,190 200,240 300,150 C400,60 500,120 600,90 C700,60 800,30 900,45 L1000,20" fill="none" stroke="#1f37d6" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="300" cy="150" r="4" fill="white" stroke="#1f37d6" stroke-width="2"/>
        <circle cx="600" cy="90"  r="4" fill="white" stroke="#1f37d6" stroke-width="2"/>
        <circle cx="900" cy="45"  r="4" fill="white" stroke="#1f37d6" stroke-width="2"/>
      </svg>
    </div>
    <div class="flex justify-between px-2 mt-1">
      <span v-for="w in ['Week 1','Week 2','Week 3','Week 4']" :key="w" class="text-[10px] text-[#646887]">{{ w }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const activePeriod = ref('30 Days')
const periods = ['7 Days', '30 Days', '12 Months']
</script>