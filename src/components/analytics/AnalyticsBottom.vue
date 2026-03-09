<template>
  <div class="grid grid-cols-2 gap-4">

    <!-- Top Categories -->
    <div class="bg-white rounded-xl border border-[#dcdde5] p-5 shadow-sm">
      <h4 class="text-sm font-bold text-[#111217] mb-4">Top Selling Categories</h4>
      <div class="space-y-3">
        <div v-for="cat in categories" :key="cat.name" class="space-y-1">
          <div class="flex justify-between text-xs">
            <span class="font-medium text-[#111217]">{{ cat.name }}</span>
            <span class="font-bold text-[#111217]">{{ cat.revenue }}</span>
          </div>
          <div class="h-1.5 bg-[#f0f1f4] rounded-full overflow-hidden">
            <div class="h-full bg-primary rounded-full" :style="`width: ${cat.pct}%`"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Top Products -->
    <div class="bg-white rounded-xl border border-[#dcdde5] p-5 shadow-sm">
      <div class="flex justify-between items-center mb-4">
        <h4 class="text-sm font-bold text-[#111217]">Top Performing Products</h4>
        <button class="text-xs font-semibold text-primary hover:underline">View All</button>
      </div>
      <table class="w-full">
        <thead>
          <tr class="border-b border-[#dcdde5]">
            <th v-for="h in ['Product','Sold','Revenue','Trend']" :key="h"
              class="pb-2 text-[10px] font-bold text-[#646887] uppercase tracking-wider text-left">{{ h }}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#dcdde5]">
          <tr v-for="p in topProducts" :key="p.name" class="hover:bg-[#f6f6f8]/40">
            <td class="py-2.5">
              <div class="flex items-center gap-2">
                <img :src="p.img" :alt="p.name" class="w-7 h-7 rounded-lg object-cover border border-[#dcdde5]"/>
                <span class="text-xs font-semibold text-[#111217]">{{ p.name }}</span>
              </div>
            </td>
            <td class="py-2.5 text-xs text-[#646887]">{{ p.sold }}</td>
            <td class="py-2.5 text-xs font-bold text-[#111217]">{{ p.revenue }}</td>
            <td class="py-2.5">
              <span class="material-symbols-outlined" :class="p.up ? 'text-emerald-500' : 'text-red-500'" style="font-size:18px">
                {{ p.up ? 'trending_up' : 'trending_down' }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
const categories = [
  { name: 'Luxury Watches',    revenue: '$42,100', pct: 100 },
  { name: 'Designer Handbags', revenue: '$38,400', pct: 91  },
  { name: 'Fine Jewelry',      revenue: '$22,900', pct: 54  },
  { name: 'Limited Apparel',   revenue: '$18,200', pct: 43  },
]
const topProducts = [
  { name: 'Elysian Chrono', sold: 48, revenue: '$18,240', up: true,  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXh2YIh_jEDuK49iTBIm3fIUlxhsHgo4XA4bvwDeLpSpTNAr3MF_daNLicADIVqFAeABBymkAuaQ4j9TGVjs_9Dgznd1U-Njsbq5Vxb4ICFvdlSgxMMUPeTbhBQJWLNQnm6dcVbkOXjCAVcM8zgukMI5FrSAXxvGeEzifyw8Kdqu2A9P6Egx5_eFIzdpdHrIf6sBh_OKnM3frNM6pIde85w8BJ39rDRTjzQrqm6d0kp6Kbw2odniIBzPXLMesaigYJ5_enSyKV4tE' },
  { name: 'Noir Tote',      sold: 32, revenue: '$12,800', up: true,  img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEASj3iMJKogeErYTtAfjgeFXQtqVDszllXED-s2XW1jbnZC9I-6eIUGl46a8MlHSYF0RHwFG9HCbXy4JWqIm9ho3W1b3BIUoRJwEJDqgHvnTOFNxOTmUFM0x7PGVutkyElNRvwOG8abykyaTaqfb5-pc1Fio31Q5Lftj-7usfu1eK1oqo3PFsK19ia15q17INxEMF0UmBLVeBZKiP24jow7FR76bLGEsx00c2y-ycrP9rN8r0JDZhXAZYcE9I0_cNlTYJQdRktYE' },
  { name: 'Aura Bracelet',  sold: 21, revenue: '$9,450',  up: false, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3PDuAzMF8H9ZtbkEaMcVw4LjWqBpJKkw3zBXNFVb9jIm_7CtwcMy4LAt1PEr7pXaadPIhka-c2seVJlKOIzeOk44InieMvFlNJ__X4omx-AI6Qd28yVVMDUV2wOkseTn9L3TQjR3dA75ILhTQJO5fZ1eJD4NVo0sMMs-wNBV2pmbIaads6zQhRrqoYZRyyogiWuOabNa0VowMOW-MCPhxVYMd2yd6uFzrAJD87rVA0i_IzUNMh7SfIBUiTz1kOOa-F2QUmZhBHsQ' },
]
</script>