<template>
  <div class="grid grid-cols-4 gap-4">
    <div v-for="kpi in kpis" :key="kpi.label" class="bg-white rounded-xl border border-[#dcdde5] p-4 shadow-sm">
      <div class="flex justify-between items-start mb-2">
        <p class="text-xs text-[#646887] font-medium">{{ kpi.label }}</p>
        <span class="text-[10px] font-bold" :class="kpi.up ? 'text-emerald-600' : 'text-red-500'">{{ kpi.change }}</span>
      </div>
      <h3 class="text-xl font-black text-[#111217] tracking-tight mb-2">{{ kpi.value }}</h3>
      <div class="flex items-end gap-0.5 h-8">
        <div v-for="(bar, i) in kpi.bars" :key="i"
          class="flex-1 rounded-sm"
          :class="i === kpi.bars.length - 1 ? 'bg-primary' : 'bg-[#e8eaf5]'"
          :style="`height: ${bar}%`"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const kpis = [
  { label: 'Total Sales',      value: '$128,430', change: '+12.5%', up: true,  bars: [30,45,35,50,40,55,45,60,55,70,65,100] },
  { label: 'Conversion Rate',  value: '3.24%',    change: '-0.4%',  up: false, bars: [60,55,65,50,60,55,50,45,55,50,45,40]  },
  { label: 'Avg. Order Value', value: '$1,840',   change: '+5.2%',  up: true,  bars: [40,45,50,55,45,60,55,65,60,70,75,100] },
  { label: 'Active Sessions',  value: '14,209',   change: '+22.1%', up: true,  bars: [20,35,30,45,40,55,50,65,60,75,85,100] },
]
</script>