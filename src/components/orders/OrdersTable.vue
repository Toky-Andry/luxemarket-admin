<template>
  <div class="bg-white rounded-xl border border-[#dcdde5] overflow-hidden shadow-sm">
    <table class="w-full text-left">
      <thead>
        <tr class="border-b border-[#dcdde5] bg-[#f6f6f8]/50">
          <th v-for="h in headers" :key="h" class="px-5 py-3 text-[10px] font-bold text-[#646887] uppercase tracking-wider">{{ h }}</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-[#dcdde5]">
        <tr v-for="order in orders" :key="order.id" class="hover:bg-[#f6f6f8]/40 transition-colors group">
          <td class="px-5 py-3.5"><span class="text-xs font-bold text-primary cursor-pointer hover:underline">{{ order.id }}</span></td>
          <td class="px-5 py-3.5">
            <div class="flex items-center gap-2.5">
              <img :src="order.avatar" :alt="order.name" class="w-7 h-7 rounded-full object-cover" />
              <div>
                <p class="text-xs font-bold text-[#111217]">{{ order.name }}</p>
                <p class="text-[10px] text-[#646887]">{{ order.email }}</p>
              </div>
            </div>
          </td>
          <td class="px-5 py-3.5 text-xs text-[#646887]">{{ order.date }}</td>
          <td class="px-5 py-3.5 text-xs font-bold text-[#111217]">{{ order.total }}</td>
          <td class="px-5 py-3.5">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold" :class="paymentClass(order.payment)">{{ order.payment }}</span>
          </td>
          <td class="px-5 py-3.5">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold" :class="fulfillmentClass(order.fulfillment)">{{ order.fulfillment }}</span>
          </td>
          <td class="px-5 py-3.5">
            <button class="p-1.5 text-[#646887] hover:text-primary hover:bg-primary/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
              <span class="material-symbols-outlined" style="font-size:18px">visibility</span>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    <div class="px-5 py-3.5 flex items-center justify-between border-t border-[#dcdde5]">
      <p class="text-xs text-[#646887]">Showing <span class="font-bold text-[#111217]">1 to 10</span> of <span class="font-bold text-[#111217]">1,284</span> results</p>
      <div class="flex items-center gap-1">
        <button class="p-1.5 border border-[#dcdde5] rounded-lg text-[#646887] hover:bg-[#f6f6f8]">
          <span class="material-symbols-outlined" style="font-size:16px">chevron_left</span>
        </button>
        <button v-for="p in [1,2,3,'...',129]" :key="p"
          class="w-8 h-8 flex items-center justify-center rounded-lg text-xs font-bold transition-colors"
          :class="p === 1 ? 'bg-primary text-white' : 'text-[#646887] hover:bg-[#f6f6f8]'">{{ p }}</button>
        <button class="p-1.5 border border-[#dcdde5] rounded-lg text-[#646887] hover:bg-[#f6f6f8]">
          <span class="material-symbols-outlined" style="font-size:16px">chevron_right</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const headers = ['Order ID', 'Customer', 'Date', 'Total', 'Payment', 'Fulfillment', '']

const orders = [
  { id: '#LM-9021', name: 'Eleanor Shellstrop', email: 'eleanor@shrimp.com',    date: 'Oct 28, 2023', total: '$1,240.00', payment: 'Paid',     fulfillment: 'Shipped',    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuUW4OLGfYq37jurejWBAtG5LC0QdWGzf9DuR1HczmuSedpyz40xMTIL7VghZDES3nPjaIft9liBkd5DmUL4_tPwjKO9uhZfooZY4Pu3Xp0wdhNYq77IhRY3pRZfQwrVb5cek8yylwqb0hm_mdrPAammVWcpIyVCXgrTR7P1EQF7IjJH-2GIaRTKj4y5_nfxmcuw4Qe6eDCN_CVNq1yFRnPlZj8gjyQXOi-NCH_ifjVzxb8iL-FvU82Eau83HfGMlQna2gvunM9sY' },
  { id: '#LM-9020', name: 'Chidi Anagonye',     email: 'philosophy@ethics.edu', date: 'Oct 27, 2023', total: '$89.00',    payment: 'Pending',  fulfillment: 'Processing', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsjdlbY9eCy1Ehx4gKUnkfjkEHaTlRID8dL6nbUL83tTBxFKUEbwh2iy7gcdduqJD4Ch2f-Wopfz05MhZMtbIwVPYOQxrOpz5g4EYzZyeLSsv1UL_uP3TMDWvK15AdwindeGPu6vwFTaMfT80c5E33hmBhLFCCwVxtcdG0TCcepRJ083QkLaZ_prKyZ-IcKDr1KFOb8e-7umSj7ey6AE_F0tMTTSa1nHDLfcW3tTCnfu4CkfZXrBF_L8axKRmQ7iN8TYuH5a82lAs' },
  { id: '#LM-9019', name: 'Tahani Al-Jamil',    email: 'tahani@glamour.uk',     date: 'Oct 27, 2023', total: '$4,500.00', payment: 'Paid',     fulfillment: 'Shipped',    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEASj3iMJKogeErYTtAfjgeFXQtqVDszllXED-s2XW1jbnZC9I-6eIUGl46a8MlHSYF0RHwFG9HCbXy4JWqIm9ho3W1b3BIUoRJwEJDqgHvnTOFNxOTmUFM0x7PGVutkyElNRvwOG8abykyaTaqfb5-pc1Fio31Q5Lftj-7usfu1eK1oqo3PFsK19ia15q17INxEMF0UmBLVeBZKiP24jow7FR76bLGEsx00c2y-ycrP9rN8r0JDZhXAZYcE9I0_cNlTYJQdRktYE' },
  { id: '#LM-9018', name: 'Jason Mendoza',      email: 'jason@molotov.com',     date: 'Oct 26, 2023', total: '$32.50',   payment: 'Refunded', fulfillment: 'Cancelled',  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3PDuAzMF8H9ZtbkEaMcVw4LjWqBpJKkw3zBXNFVb9jIm_7CtwcMy4LAt1PEr7pXaadPIhka-c2seVJlKOIzeOk44InieMvFlNJ__X4omx-AI6Qd28yVVMDUV2wOkseTn9L3TQjR3dA75ILhTQJO5fZ1eJD4NVo0sMMs-wNBV2pmbIaads6zQhRrqoYZRyyogiWuOabNa0VowMOW-MCPhxVYMd2yd6uFzrAJD87rVA0i_IzUNMh7SfIBUiTz1kOOa-F2QUmZhBHsQ' },
]

const paymentClass = (s: string) => ({ 'Paid': 'bg-emerald-100 text-emerald-700', 'Pending': 'bg-amber-100 text-amber-700', 'Refunded': 'bg-red-100 text-red-600' }[s] ?? '')
const fulfillmentClass = (s: string) => ({ 'Shipped': 'bg-blue-100 text-blue-700', 'Processing': 'bg-[#f6f6f8] text-[#646887]', 'Cancelled': 'bg-[#f6f6f8] text-[#646887]' }[s] ?? '')
</script>