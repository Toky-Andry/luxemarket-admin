<template>
  <div class="bg-white rounded-xl border border-[#dcdde5] overflow-hidden shadow-sm">
    <table class="w-full text-left">
      <thead>
        <tr class="border-b border-[#dcdde5] bg-[#f6f6f8]/50">
          <th v-for="h in headers" :key="h" class="px-5 py-3 text-[10px] font-bold text-[#646887] uppercase tracking-wider">{{ h }}</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-[#dcdde5]">
        <tr v-for="c in customers" :key="c.email" class="hover:bg-[#f6f6f8]/40 transition-colors">
          <td class="px-5 py-3.5">
            <div class="flex items-center gap-3">
              <img :src="c.avatar" :alt="c.name" class="w-9 h-9 rounded-full object-cover border border-[#dcdde5]" />
              <div>
                <p class="text-xs font-bold text-[#111217]">{{ c.name }}</p>
                <p class="text-[10px] text-[#646887]">{{ c.email }}</p>
              </div>
            </div>
          </td>
          <td class="px-5 py-3.5 text-xs text-[#646887]">{{ c.joinDate }}</td>
          <td class="px-5 py-3.5">
            <span class="px-2.5 py-1 rounded-full text-[10px] font-bold border"
              :class="c.status === 'VIP' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-[#f6f6f8] text-[#646887] border-[#dcdde5]'">
              {{ c.status }}
            </span>
          </td>
          <td class="px-5 py-3.5 text-xs font-semibold text-[#111217] text-center">{{ c.orders }}</td>
          <td class="px-5 py-3.5 text-xs font-bold text-[#111217]">{{ c.spent }}</td>
          <td class="px-5 py-3.5">
            <div class="flex items-center gap-2">
              <button class="p-1.5 text-[#646887] hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                <span class="material-symbols-outlined" style="font-size:16px">visibility</span>
              </button>
              <button class="px-3 py-1.5 bg-primary text-white rounded-lg text-[10px] font-bold hover:bg-primary/90 transition-colors">Contact</button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Pagination -->
    <div class="px-5 py-3.5 flex items-center justify-between border-t border-[#dcdde5]">
      <p class="text-xs text-[#646887]">Showing <span class="font-bold text-[#111217]">1-5</span> of <span class="font-bold text-[#111217]">12,845</span> customers</p>
      <div class="flex items-center gap-1">
        <button class="p-1.5 border border-[#dcdde5] rounded-lg text-[#646887] hover:bg-[#f6f6f8]">
          <span class="material-symbols-outlined" style="font-size:16px">chevron_left</span>
        </button>
        <button v-for="p in [1, 2, 3, '...', 256]" :key="p"
          class="w-8 h-8 flex items-center justify-center rounded-lg text-xs font-bold transition-colors"
          :class="p === 1 ? 'bg-primary text-white shadow-sm' : 'text-[#646887] hover:bg-[#f6f6f8]'">{{ p }}</button>
        <button class="p-1.5 border border-[#dcdde5] rounded-lg text-[#646887] hover:bg-[#f6f6f8]">
          <span class="material-symbols-outlined" style="font-size:16px">chevron_right</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const headers = ['Customer', 'Join Date', 'Status', 'Orders', 'Total Spent', 'Actions']

const customers = [
  { name: 'Sarah Jenkins',   email: 'sarah.j@example.com',  joinDate: 'Oct 12, 2023', status: 'VIP',      orders: 42, spent: '$12,450.00', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAs0AtbJ088sb6dp817QtvsU3Uf-BsjnIj3YtCcGJzyYoJ9U5coEfOORV0yutUpnu1AWqWBvcoICL5JXnCdx3NgWYQ6rxGCrZr4i27sRJ5SdJRMrn-_ex26i-tK4vEBtXV4RziJafHHtWICI-CgsUvAKt1IDmGMtFiVjDotf3h19vtnMlkMbbObqVbK9srfvHhzDpCcNhhG-sknWNcoVDElNsLBJ797NndDw0pErIOGW0ysQr30JsopDdMQkbx0qRJ3a3BJjYAYuAI' },
  { name: 'Michael Chen',    email: 'm.chen@luxury.net',     joinDate: 'Nov 03, 2023', status: 'Standard', orders: 8,  spent: '$1,240.50',  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsjdlbY9eCy1Ehx4gKUnkfjkEHaTlRID8dL6nbUL83tTBxFKUEbwh2iy7gcdduqJD4Ch2f-Wopfz05MhZMtbIwVPYOQxrOpz5g4EYzZyeLSsv1UL_uP3TMDWvK15AdwindeGPu6vwFTaMfT80c5E33hmBhLFCCwVxtcdG0TCcepRJ083QkLaZ_prKyZ-IcKDr1KFOb8e-7umSj7ey6AE_F0tMTTSa1nHDLfcW3tTCnfu4CkfZXrBF_L8axKRmQ7iN8TYuH5a82lAs' },
  { name: 'Elena Rodriguez', email: 'elena.r@design.co',     joinDate: 'Dec 15, 2023', status: 'VIP',      orders: 24, spent: '$8,920.00',  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEASj3iMJKogeErYTtAfjgeFXQtqVDszllXED-s2XW1jbnZC9I-6eIUGl46a8MlHSYF0RHwFG9HCbXy4JWqIm9ho3W1b3BIUoRJwEJDqgHvnTOFNxOTmUFM0x7PGVutkyElNRvwOG8abykyaTaqfb5-pc1Fio31Q5Lftj-7usfu1eK1oqo3PFsK19ia15q17INxEMF0UmBLVeBZKiP24jow7FR76bLGEsx00c2y-ycrP9rN8r0JDZhXAZYcE9I0_cNlTYJQdRktYE' },
  { name: 'David Kim',       email: 'dkim@techcorp.com',     joinDate: 'Jan 02, 2024', status: 'Standard', orders: 3,  spent: '$450.00',    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3PDuAzMF8H9ZtbkEaMcVw4LjWqBpJKkw3zBXNFVb9jIm_7CtwcMy4LAt1PEr7pXaadPIhka-c2seVJlKOIzeOk44InieMvFlNJ__X4omx-AI6Qd28yVVMDUV2wOkseTn9L3TQjR3dA75ILhTQJO5fZ1eJD4NVo0sMMs-wNBV2pmbIaads6zQhRrqoYZRyyogiWuOabNa0VowMOW-MCPhxVYMd2yd6uFzrAJD87rVA0i_IzUNMh7SfIBUiTz1kOOa-F2QUmZhBHsQ' },
  { name: 'Sophia Müller',   email: 's.mueller@boutique.de', joinDate: 'Jan 10, 2024', status: 'VIP',      orders: 15, spent: '$6,200.25',  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuUW4OLGfYq37jurejWBAtG5LC0QdWGzf9DuR1HczmuSedpyz40xMTIL7VghZDES3nPjaIft9liBkd5DmUL4_tPwjKO9uhZfooZY4Pu3Xp0wdhNYq77IhRY3pRZfQwrVb5cek8yylwqb0hm_mdrPAammVWcpIyVCXgrTR7P1EQF7IjJH-2GIaRTKj4y5_nfxmcuw4Qe6eDCN_CVNq1yFRnPlZj8gjyQXOi-NCH_ifjVzxb8iL-FvU82Eau83HfGMlQna2gvunM9sY' },
]
</script>