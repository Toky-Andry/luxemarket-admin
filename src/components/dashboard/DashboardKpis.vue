<template>
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
    <div v-for="kpi in kpis" :key="kpi.label" class="bg-white p-4 rounded-xl border border-[#dcdde5] shadow-sm">
      <div class="flex justify-between items-start mb-2">
        <p class="text-xs font-medium text-[#646887]">{{ kpi.label }}</p>
        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5"
          :class="kpi.up ? 'text-emerald-700 bg-emerald-100' : 'text-red-600 bg-red-100'">
          <span class="material-symbols-outlined text-[12px]">{{ kpi.up ? 'trending_up' : 'trending_down' }}</span>
          {{ kpi.change }}
        </span>
      </div>
      <h3 class="text-xl font-bold text-[#111217] tracking-tight">{{ kpi.value }}</h3>
      <p class="text-[10px] text-[#646887] mt-0.5">{{ kpi.sub }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const kpis = [
  { label: 'Total Revenue',   value: '$128,430', change: '12%',  up: true,  sub: 'vs. last month $114,670' },
  { label: 'Total Orders',    value: '1,240',    change: '5.2%', up: true,  sub: 'Direct sales increased'  },
  { label: 'New Customers',   value: '450',      change: '8.1%', up: true,  sub: 'Acquisition cost $42.50' },
  { label: 'Conversion Rate', value: '3.24%',    change: '0.4%', up: false, sub: 'Optimization required'   },
]
</script>