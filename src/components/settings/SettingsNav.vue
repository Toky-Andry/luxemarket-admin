<template>
  <nav class="w-44 border-r border-[#dcdde5] p-3 flex flex-col gap-1 shrink-0 bg-[#f6f6f8]">
    <button
      v-for="item in tabs" :key="item.key"
      class="flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-all"
      :class="active === item.key
        ? 'bg-white text-primary font-semibold shadow-sm border border-[#dcdde5]'
        : 'text-[#646887] hover:bg-white/60 font-medium'"
      @click="$emit('update:active', item.key)"
    >
      <span class="material-symbols-outlined" style="font-size:16px">{{ item.icon }}</span>
      {{ item.label }}
    </button>

    <!-- System Status -->
    <div class="mt-auto p-2.5 bg-primary/5 rounded-lg">
      <p class="text-[9px] uppercase font-bold text-primary/60 mb-1.5">System Status</p>
      <div class="flex items-center gap-1.5">
        <span class="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
        <span class="text-[10px] font-medium text-[#646887]">API Connected</span>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
defineProps<{ active: string }>()
defineEmits(['update:active'])

const tabs = [
  { key: 'general',  icon: 'info',           label: 'General'         },
  { key: 'payments', icon: 'payments',        label: 'Paiements'       },
  { key: 'shipping', icon: 'local_shipping',  label: 'Livraison'       },
  { key: 'admins',   icon: 'manage_accounts', label: 'Admins'          },
]
</script>