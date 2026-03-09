<template>
  <aside class="w-56 bg-white border-r border-[#dcdde5] flex flex-col shrink-0 shadow-sm">

    <!-- Logo -->
    <div class="p-5 flex items-center gap-3 border-b border-[#dcdde5]">
      <div class="bg-primary w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0">
        <span class="material-symbols-outlined" style="font-size:18px">diamond</span>
      </div>
      <div>
        <h1 class="text-[#111217] text-sm font-bold leading-none">LuxeMarket</h1>
        <p class="text-[#646887] text-[10px] font-medium uppercase tracking-wider mt-0.5">Admin Console</p>
      </div>
    </div>

    <!-- Nav -->
    <nav class="flex-1 px-3 py-4 space-y-0.5">
      <RouterLink
        v-for="item in navItems" :key="item.path"
        :to="item.path"
        class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-150"
        :class="isActive(item.path)
          ? 'bg-primary/10 text-primary font-semibold'
          : 'text-[#646887] hover:bg-background-light hover:text-[#111217] font-medium'"
      >
        <span class="material-symbols-outlined" style="font-size:20px">{{ item.icon }}</span>
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>

    <!-- Export Button -->
    <div class="p-4 border-t border-[#dcdde5]">
      <button class="w-full flex items-center justify-center gap-2 bg-primary text-white py-2.5 rounded-lg text-xs font-bold hover:bg-primary/90 transition-all shadow-sm">
        <span class="material-symbols-outlined" style="font-size:16px">file_download</span>
        Export Reports
      </button>
    </div>

  </aside>
</template>

<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { path: '/dashboard', icon: 'dashboard',    label: 'Dashboard' },
  { path: '/orders',    icon: 'shopping_bag', label: 'Orders'    },
  { path: '/products',  icon: 'inventory_2',  label: 'Products'  },
  { path: '/customers', icon: 'group',        label: 'Customers' },
  { path: '/analytics', icon: 'monitoring',   label: 'Analytics' },
  { path: '/settings',  icon: 'settings',     label: 'Settings'  },
]

const isActive = (path: string) => route.path === path
</script>