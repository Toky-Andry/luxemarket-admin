<template>
  <div class="bg-white rounded-xl border border-[#dcdde5] p-2.5 flex flex-col lg:flex-row items-center gap-2 shadow-sm">
    <div class="relative w-full lg:flex-1">
      <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#646887]" style="font-size:16px">search</span>
      <input class="w-full pl-9 pr-4 py-2 bg-[#f6f6f8] rounded-lg text-xs border-none focus:outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-[#646887]"
        placeholder="Search products by name, SKU, or category..." />
    </div>
    <div class="flex items-center gap-1.5 w-full lg:w-auto">
      <button v-for="f in filters" :key="f"
        class="flex items-center gap-1 whitespace-nowrap px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors"
        :class="activeFilter === f ? 'bg-primary/10 text-primary' : 'text-[#646887] hover:bg-[#f6f6f8]'"
        @click="activeFilter = f">
        {{ f }}
        <span v-if="f !== 'All Products'" class="material-symbols-outlined" style="font-size:14px">expand_more</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const activeFilter = ref('All Products')
const filters = ['All Products', 'Published', 'Category', 'Price Range']
</script>