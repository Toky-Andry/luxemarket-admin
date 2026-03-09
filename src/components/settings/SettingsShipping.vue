<template>
  <div class="space-y-4">
    <h3 class="text-base font-bold text-[#111217]">Shipping Rules</h3>

    <div class="bg-white rounded-xl border border-[#dcdde5] p-5 shadow-sm space-y-5">
      <!-- Thresholds -->
      <div class="flex items-center justify-between">
        <div class="flex gap-3">
          <div class="px-4 py-2.5 bg-primary/10 rounded-lg">
            <p class="text-[10px] uppercase font-bold text-primary/60">Free Shipping Threshold</p>
            <p class="text-lg font-bold text-primary">$150.00</p>
          </div>
          <div class="px-4 py-2.5 bg-[#f6f6f8] rounded-lg">
            <p class="text-[10px] uppercase font-bold text-[#646887]">Global Flat Rate</p>
            <p class="text-lg font-bold text-[#111217]">$12.50</p>
          </div>
        </div>
        <button class="px-3 py-2 border border-[#dcdde5] rounded-lg text-xs font-bold hover:bg-[#f6f6f8] transition-colors">
          Manage Zones
        </button>
      </div>

      <!-- Zones -->
      <div class="space-y-2">
        <div v-for="zone in zones" :key="zone.name"
          class="flex items-center justify-between p-3.5 border border-[#dcdde5] rounded-xl hover:border-primary/30 transition-all group cursor-pointer">
          <div class="flex items-center gap-3">
            <span class="material-symbols-outlined text-[#646887] text-base">{{ zone.icon }}</span>
            <div>
              <p class="text-xs font-semibold text-[#111217]">{{ zone.name }}</p>
              <p class="text-[10px] text-[#646887]">{{ zone.carriers }}</p>
            </div>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-xs font-bold text-[#646887]">{{ zone.count }}</span>
            <span class="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors text-base">chevron_right</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const zones = [
  { name: 'Domestic (USA)',  carriers: 'FedEx Ground, USPS Priority',  count: '2 Carriers', icon: 'public' },
  { name: 'International',   carriers: 'DHL Express, UPS Worldwide',    count: '2 Carriers', icon: 'flight_takeoff' },
]
</script>