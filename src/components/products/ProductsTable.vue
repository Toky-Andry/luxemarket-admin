<template>
  <div class="bg-white rounded-xl border border-[#dcdde5] overflow-hidden shadow-sm">
    <table class="w-full text-left">
      <thead>
        <tr class="border-b border-[#dcdde5] bg-[#f6f6f8]/50">
          <th v-for="h in headers" :key="h" class="px-5 py-3 text-[10px] font-bold text-[#646887] uppercase tracking-wider">{{ h }}</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-[#dcdde5]">
        <tr v-for="p in products" :key="p.sku" class="hover:bg-[#f6f6f8]/40 transition-colors group">
          <td class="px-5 py-3.5">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg bg-cover bg-center border border-[#dcdde5] shrink-0" :style="`background-image: url('${p.image}')`"></div>
              <div>
                <p class="text-xs font-bold text-[#111217]">{{ p.name }}</p>
                <p class="text-[10px] text-[#646887]">SKU: {{ p.sku }}</p>
              </div>
            </div>
          </td>
          <td class="px-5 py-3.5 text-xs text-[#646887]">{{ p.category }}</td>
          <td class="px-5 py-3.5 text-xs font-semibold text-[#111217]">{{ p.price }}</td>
          <td class="px-5 py-3.5">
            <div class="flex flex-col gap-1">
              <span class="text-xs font-bold" :class="stockColor(p.stock)">{{ p.stock }} in stock</span>
              <div class="w-20 h-1.5 bg-[#f0f1f4] rounded-full overflow-hidden">
                <div class="h-full rounded-full" :class="stockBarColor(p.stock)" :style="`width: ${stockWidth(p.stock)}%`"></div>
              </div>
            </div>
          </td>
          <td class="px-5 py-3.5">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold" :class="p.status === 'Published' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'">{{ p.status }}</span>
          </td>
          <td class="px-5 py-3.5">
            <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button class="p-1.5 text-[#646887] hover:text-primary hover:bg-primary/10 rounded-lg">
                <span class="material-symbols-outlined" style="font-size:16px">edit</span>
              </button>
              <button class="p-1.5 text-[#646887] hover:text-red-600 hover:bg-red-50 rounded-lg">
                <span class="material-symbols-outlined" style="font-size:16px">delete</span>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    <div class="px-5 py-3.5 flex items-center justify-between border-t border-[#dcdde5]">
      <p class="text-xs text-[#646887]">Showing <span class="font-bold text-[#111217]">1 to 4</span> of <span class="font-bold text-[#111217]">124</span> results</p>
      <div class="flex items-center gap-1">
        <button class="p-1.5 border border-[#dcdde5] rounded-lg text-[#646887] hover:bg-[#f6f6f8]">
          <span class="material-symbols-outlined" style="font-size:16px">chevron_left</span>
        </button>
        <button v-for="p in [1,2,3,'...',31]" :key="p"
          class="w-8 h-8 flex items-center justify-center rounded-lg text-xs font-bold"
          :class="p === 1 ? 'bg-primary text-white shadow-sm' : 'text-[#646887] hover:bg-[#f6f6f8]'">{{ p }}</button>
        <button class="p-1.5 border border-[#dcdde5] rounded-lg text-[#646887] hover:bg-[#f6f6f8]">
          <span class="material-symbols-outlined" style="font-size:16px">chevron_right</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const headers = ['Product', 'Category', 'Price', 'Stock', 'Status', '']
const products = [
  { name: 'Luxe Leather Handbag', sku: 'HB-0091-L', category: 'Accessories', price: '$450.00', stock: 42,  status: 'Published', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXh2YIh_jEDuK49iTBIm3fIUlxhsHgo4XA4bvwDeLpSpTNAr3MF_daNLicADIVqFAeABBymkAuaQ4j9TGVjs_9Dgznd1U-Njsbq5Vxb4ICFvdlSgxMMUPeTbhBQJWLNQnm6dcVbkOXjCAVcM8zgukMI5FrSAXxvGeEzifyw8Kdqu2A9P6Egx5_eFIzdpdHrIf6sBh_OKnM3frNM6pIde85w8BJ39rDRTjzQrqm6d0kp6Kbw2odniIBzPXLMesaigYJ5_enSyKV4tE' },
  { name: 'Vortex Running Shoes',  sku: 'SH-1102-R', category: 'Footwear',    price: '$120.00', stock: 8,   status: 'Published', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEASj3iMJKogeErYTtAfjgeFXQtqVDszllXED-s2XW1jbnZC9I-6eIUGl46a8MlHSYF0RHwFG9HCbXy4JWqIm9ho3W1b3BIUoRJwEJDqgHvnTOFNxOTmUFM0x7PGVutkyElNRvwOG8abykyaTaqfb5-pc1Fio31Q5Lftj-7usfu1eK1oqo3PFsK19ia15q17INxEMF0UmBLVeBZKiP24jow7FR76bLGEsx00c2y-ycrP9rN8r0JDZhXAZYcE9I0_cNlTYJQdRktYE' },
  { name: 'Noir Edition Sneakers', sku: 'SH-4432-B', category: 'Apparel',     price: '$310.00', stock: 0,   status: 'Draft',     image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzIlSCayfPoyjXNEnB26r5-S5UC4uv2F5hwGWTiTnIQzmXftu-SIcWKXvRDl3WXXt8E4jojnrqzX60kLzKN6xW2SNsbfQegvMjZN7qma3UNC3lYlKoGc6KZPlYUBNXXc56KhaYe5OB2UTpaxEgCu0jAh-BvHgW9GG_9etl5H0cyUZ5sL72GD5BAKu72wieH7FJzLaVOdEtQ2vk31ehsip3SUePePx0zZ1KPyxIwrN6WzjIIYRpswHznZUTBenYyL98OvQMNEOIIag' },
  { name: 'Aviator Shades',        sku: 'AC-2291-S', category: 'Accessories', price: '$85.00',  stock: 156, status: 'Published', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG93JqJsVIIntjtbbzerK3vAwaCYnP7S-NT3-of30H78wYyy_FNW51n9znyDMeSINoFlG9uuNoJecDpNY2Nd2uHDYgX1uTfCleA0IqKTThBiLFocnuKziRvrS6ZcZEu3HzRkDtMrx7ao5tYDvgXHpbpVH7fsPBfhfy9e0Z8GDF9yHTLL6JdurZo7dsKZtI7W6DJGnhmpyjw23uedOtfC8jexHcUMqyDERsKQtS8olStfd0mpeS7paXLVshIB3ul4Ivfzhw7mJREVA' },
]

const stockColor    = (s: number) => s === 0 ? 'text-[#646887]' : s <= 10 ? 'text-amber-600' : 'text-[#111217]'
const stockBarColor = (s: number) => s === 0 ? 'bg-gray-300' : s <= 10 ? 'bg-amber-500' : 'bg-emerald-500'
const stockWidth    = (s: number) => s === 0 ? 0 : s <= 10 ? 15 : Math.min(s, 100)
</script>