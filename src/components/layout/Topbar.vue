<template>
  <header class="sticky top-0 z-10 flex items-center justify-between bg-white border-b border-[#dcdde5] px-6 py-3 shadow-sm">

    <!-- Left -->
    <div class="flex items-center gap-4">
      <h2 class="text-[#111217] text-base font-bold tracking-tight whitespace-nowrap">{{ pageTitle }}</h2>
      <div class="relative">
        <span class="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-[#646887]" style="font-size:16px">search</span>
        <input class="w-52 pl-8 pr-3 py-1.5 bg-[#f6f6f8] rounded-lg text-xs border border-[#dcdde5] focus:outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-[#646887]"
          placeholder="Search..." type="text" />
      </div>
    </div>

    <!-- Right -->
    <div class="flex items-center gap-1">
      <TopbarNotifications />
      <TopbarChat />

      <div class="w-px h-6 bg-[#dcdde5] mx-2"></div>

      <div class="flex items-center gap-2.5">
        <div class="text-right">
          <p class="text-xs font-bold text-[#111217] leading-tight">Alexander Pierce</p>
          <p class="text-[10px] text-[#646887]">Senior Manager</p>
        </div>
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0_4Z1aEShXvZp4ssh9LBHkqkfRejCstugChzg87281CgvcQsr0jLWvBtyE_HjCZ6wD8siusRvxTVJb-tl9IGAo7APV9leeAPUQgW5bIP_UNVspgG9PLAdgjR_rDXZHuxuPLEJqL5FKvR-fti8bN46IDUcviQ3pgjX2cnnW20au1PNU1sMP33M7S3R2JsjBtNze1xObW0wz-mpGDWM1EdLayFIQ6BPh0QV7UmV9KL4SlKkhYCLUwl-Sf4R4fI8aPEpegIeHDkW8Tw"
          alt="Admin" class="w-8 h-8 rounded-full object-cover border border-[#dcdde5]" />
      </div>
    </div>

  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TopbarNotifications from './TopbarNotifications.vue'
import TopbarChat from './TopbarChat.vue'

const route = useRoute()
const titles: Record<string, string> = {
  '/dashboard': 'Dashboard Overview', '/orders': 'Orders', '/products': 'Products',
  '/customers': 'Customers', '/analytics': 'Analytics', '/settings': 'Settings',
}
const pageTitle = computed(() => titles[route.path] ?? 'Dashboard Overview')
</script>