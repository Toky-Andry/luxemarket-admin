<template>
  <div class="relative" ref="el">
    <button @click="toggle" class="relative p-1.5 text-[#646887] hover:bg-[#f6f6f8] rounded-lg transition-colors">
      <span class="material-symbols-outlined" style="font-size:20px">notifications</span>
      <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
    </button>
    <Transition name="pop">
      <div v-if="show" class="absolute right-0 top-10 w-80 bg-white rounded-xl border border-[#dcdde5] shadow-xl z-50 overflow-hidden">
        <div class="px-4 py-3 border-b border-[#dcdde5] flex items-center justify-between">
          <h4 class="text-xs font-bold text-[#111217]">Notifications</h4>
          <button class="text-[10px] font-semibold text-primary hover:underline">Mark all read</button>
        </div>
        <div class="divide-y divide-[#dcdde5] max-h-72 overflow-y-auto">
          <div v-for="n in notifications" :key="n.id"
            class="flex items-start gap-3 px-4 py-3 hover:bg-[#f6f6f8] cursor-pointer transition-colors">
            <div class="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5" :class="n.iconBg">
              <span class="material-symbols-outlined" :class="n.iconColor" style="font-size:16px">{{ n.icon }}</span>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-xs font-semibold text-[#111217] leading-tight">{{ n.title }}</p>
              <p class="text-[10px] text-[#646887] mt-0.5 leading-relaxed">{{ n.body }}</p>
              <p class="text-[9px] text-[#646887] mt-1">{{ n.time }}</p>
            </div>
            <div v-if="!n.read" class="w-2 h-2 bg-primary rounded-full shrink-0 mt-1"></div>
          </div>
        </div>
        <div class="px-4 py-2.5 border-t border-[#dcdde5] text-center">
          <button class="text-xs font-semibold text-primary hover:underline">View all notifications</button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const show = ref(false)
const el   = ref<HTMLElement | null>(null)

const toggle = () => show.value = !show.value

const handleOutside = (e: MouseEvent) => {
  if (el.value && !el.value.contains(e.target as Node)) show.value = false
}
onMounted(() => document.addEventListener('click', handleOutside))
onUnmounted(() => document.removeEventListener('click', handleOutside))

const notifications = ref([
  { id: 1, icon: 'shopping_bag',   iconBg: 'bg-blue-100',    iconColor: 'text-blue-600',    title: 'New order #LM-9025',     body: 'Eleanor Shellstrop placed a $1,240 order.',    time: '2 min ago',  read: false },
  { id: 2, icon: 'warning',        iconBg: 'bg-amber-100',   iconColor: 'text-amber-600',   title: 'Low stock alert',         body: 'Vortex Running Shoes — only 3 left in stock.', time: '18 min ago', read: false },
  { id: 3, icon: 'person_add',     iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600', title: 'New VIP customer',        body: 'Sophia Muller just reached VIP status.',       time: '1h ago',     read: true  },
  { id: 4, icon: 'payments',       iconBg: 'bg-purple-100',  iconColor: 'text-purple-600',  title: 'Payment refunded',        body: 'Order #LM-9018 — $32.50 refunded to Jason.',  time: '3h ago',     read: true  },
  { id: 5, icon: 'local_shipping', iconBg: 'bg-blue-100',    iconColor: 'text-blue-600',    title: 'Order shipped #LM-9019', body: 'Tahani Al-Jamil — DHL tracking updated.',      time: 'Yesterday',  read: true  },
])

defineExpose({ close: () => show.value = false })
</script>

<style scoped>
.pop-enter-active, .pop-leave-active { transition: opacity 0.15s ease, transform 0.15s ease; }
.pop-enter-from, .pop-leave-to { opacity: 0; transform: translateY(-6px) scale(0.97); }
</style>