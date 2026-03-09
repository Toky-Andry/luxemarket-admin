<template>
  <div class="bg-white rounded-xl border border-[#dcdde5] shadow-sm overflow-hidden">
    <div class="px-5 py-4 border-b border-[#dcdde5] flex justify-between items-center">
      <h4 class="text-sm font-bold text-[#111217]">Recent Orders</h4>
      <RouterLink to="/orders" class="text-xs font-semibold text-primary hover:underline">View All Orders</RouterLink>
    </div>
    <table class="w-full text-left">
      <thead>
        <tr class="bg-[#f6f6f8]/50 border-b border-[#dcdde5]">
          <th v-for="h in headers" :key="h" class="px-5 py-3 text-[10px] font-bold text-[#646887] uppercase tracking-wider">{{ h }}</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-[#dcdde5]">
        <tr v-for="order in orders" :key="order.id" class="hover:bg-[#f6f6f8]/30 transition-colors">
          <td class="px-5 py-3 text-xs font-medium text-[#111217]">{{ order.id }}</td>
          <td class="px-5 py-3">
            <div class="flex items-center gap-2">
              <div class="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[9px] font-bold">{{ order.initials }}</div>
              <span class="text-xs font-medium text-[#111217]">{{ order.customer }}</span>
            </div>
          </td>
          <td class="px-5 py-3 text-xs text-[#646887]">{{ order.product }}</td>
          <td class="px-5 py-3 text-xs text-[#646887]">{{ order.date }}</td>
          <td class="px-5 py-3 text-xs font-bold text-[#111217]">{{ order.amount }}</td>
          <td class="px-5 py-3">
            <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide" :class="statusClass(order.status)">{{ order.status }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'

const headers = ['Order ID', 'Customer', 'Product', 'Date', 'Amount', 'Status']
const orders = [
  { id: '#LX-9231', initials: 'EM', customer: 'Elena Moretti',   product: 'Gold Chronograph',  date: 'Oct 12, 2023', amount: '$2,450.00', status: 'Paid'    },
  { id: '#LX-9230', initials: 'JD', customer: 'Julian De Luca',  product: 'Silk Evening Gown', date: 'Oct 11, 2023', amount: '$1,890.00', status: 'Pending' },
  { id: '#LX-9229', initials: 'SK', customer: 'Sofia Kuznetsov', product: 'Leather Tote Bag',  date: 'Oct 11, 2023', amount: '$3,100.00', status: 'Shipped' },
  { id: '#LX-9228', initials: 'MW', customer: 'Marcus Webb',     product: 'Cashmere Overcoat', date: 'Oct 10, 2023', amount: '$4,200.00', status: 'Paid'    },
  { id: '#LX-9227', initials: 'AR', customer: 'Ana Rivera',      product: 'Velvet Loafers',    date: 'Oct 10, 2023', amount: '$950.00',   status: 'Shipped' },
]

const statusClass = (s: string) => ({
  'Paid':    'bg-emerald-100 text-emerald-700',
  'Pending': 'bg-amber-100 text-amber-700',
  'Shipped': 'bg-blue-100 text-blue-700',
}[s] ?? '')
</script>