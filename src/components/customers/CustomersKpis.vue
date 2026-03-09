<template>
  <div class="grid grid-cols-3 gap-4">
    <div v-for="kpi in kpis" :key="kpi.label" class="bg-white rounded-xl border border-[#dcdde5] p-4 shadow-sm">
      <p class="text-xs text-[#646887] font-medium mb-1">{{ kpi.label }}</p>
      <div class="flex items-end gap-2">
        <h3 class="text-2xl font-black text-[#111217] tracking-tight">{{ kpi.value }}</h3>
        <span class="text-xs font-bold text-emerald-600 mb-0.5">{{ kpi.change }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const kpis = [
  { label: 'Total Customers',     value: '12,845', change: '+3.2%'  },
  { label: 'VIP Customers',       value: '1,204',  change: '+12.5%' },
  { label: 'Avg. Lifetime Value', value: '$2,480', change: '+5.8%'  },
]
</script>