<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <h3 class="text-base font-bold text-[#111217]">Payment Methods</h3>
      <span class="text-xs font-medium text-[#646887]">2 Connected</span>
    </div>

    <div class="grid grid-cols-2 gap-4">
      <div v-for="p in providers" :key="p.name"
        class="bg-white rounded-xl border border-[#dcdde5] p-4 shadow-sm flex flex-col">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-lg flex items-center justify-center text-white" :style="`background:${p.color}`">
              <span class="material-symbols-outlined text-sm">{{ p.icon }}</span>
            </div>
            <div>
              <h4 class="text-sm font-bold text-[#111217]">{{ p.name }}</h4>
              <p class="text-[10px] font-semibold text-green-500">{{ p.status }}</p>
            </div>
          </div>
          <button class="text-primary text-xs font-bold hover:underline">Configure</button>
        </div>
        <p class="text-xs text-[#646887] mb-4 flex-1">{{ p.desc }}</p>
        <div class="flex items-center justify-between p-2.5 bg-[#f6f6f8] rounded-lg">
          <span class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Environment</span>
          <span class="px-2 py-0.5 rounded bg-green-100 text-green-600 text-[10px] font-bold">Live Mode</span>
        </div>
      </div>
    </div>

    <!-- Add payment method -->
    <div class="border-2 border-dashed border-[#dcdde5] rounded-xl p-4 flex items-center justify-center gap-2 cursor-pointer hover:border-primary hover:bg-primary/5 transition-all">
      <span class="material-symbols-outlined text-[#646887] text-base">add_circle</span>
      <span class="text-xs font-bold text-[#646887]">Add Payment Method</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const providers = [
  { name: 'Stripe',  icon: 'payments',     color: '#635BFF', status: 'Active', desc: 'Process all major credit cards and digital wallets globally.' },
  { name: 'PayPal',  icon: 'account_balance_wallet', color: '#003087', status: 'Active', desc: 'Allow customers to pay via PayPal, Venmo, and Pay Later.' },
]
</script>