<template>
  <div class="flex items-center justify-between">
    <h3 class="text-sm font-bold text-[#111217]">1,284 total</h3>
    <div class="flex items-center gap-2">
      <button class="flex items-center gap-2 border border-[#dcdde5] bg-white px-3 py-2 rounded-lg text-xs font-semibold text-[#646887] hover:bg-[#f6f6f8] transition-colors">
        <span class="material-symbols-outlined" style="font-size:16px">file_download</span>
        Export CSV
      </button>
      <button @click="open = true" class="flex items-center gap-2 bg-primary text-white px-3 py-2 rounded-lg text-xs font-bold hover:bg-primary/90 transition-colors shadow-sm">
        <span class="material-symbols-outlined" style="font-size:16px">add</span>
        Create Order
      </button>
    </div>
  </div>

  <!-- Modal -->
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" @click.self="open = false">
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">

          <!-- Header -->
          <div class="flex items-center justify-between px-6 py-4 border-b border-[#dcdde5]">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-primary text-base">shopping_bag</span>
              <h3 class="text-sm font-bold text-[#111217]">Create New Order</h3>
            </div>
            <button @click="open = false" class="p-1.5 text-[#646887] hover:bg-[#f6f6f8] rounded-lg transition-colors">
              <span class="material-symbols-outlined text-base">close</span>
            </button>
          </div>

          <!-- Body -->
          <div class="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">

            <!-- Customer -->
            <div class="space-y-1.5">
              <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Customer *</label>
              <div class="relative">
                <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#646887]" style="font-size:15px">person_search</span>
                <input v-model="form.customer" class="w-full pl-9 pr-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="Search customer name or email..." />
              </div>
            </div>

            <!-- Product + Qty -->
            <div class="grid grid-cols-3 gap-3">
              <div class="col-span-2 space-y-1.5">
                <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Product *</label>
                <select v-model="form.product" class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary outline-none">
                  <option value="">Select product</option>
                  <option>Luxe Leather Handbag — $450.00</option>
                  <option>Vortex Running Shoes — $120.00</option>
                  <option>Noir Edition Sneakers — $310.00</option>
                  <option>Aviator Shades — $85.00</option>
                </select>
              </div>
              <div class="space-y-1.5">
                <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Qty</label>
                <input v-model="form.qty" type="number" min="1" class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="1" />
              </div>
            </div>

            <!-- Shipping address -->
            <div class="space-y-1.5">
              <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Shipping Address *</label>
              <input v-model="form.address" class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="Street, City, Country" />
            </div>

            <!-- Payment + Fulfillment -->
            <div class="grid grid-cols-2 gap-3">
              <div class="space-y-1.5">
                <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Payment</label>
                <select v-model="form.payment" class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary outline-none">
                  <option>Paid</option>
                  <option>Pending</option>
                  <option>Refunded</option>
                </select>
              </div>
              <div class="space-y-1.5">
                <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Fulfillment</label>
                <select v-model="form.fulfillment" class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary outline-none">
                  <option>Processing</option>
                  <option>Shipped</option>
                  <option>Cancelled</option>
                </select>
              </div>
            </div>

            <!-- Notes -->
            <div class="space-y-1.5">
              <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Order Notes</label>
              <textarea v-model="form.notes" rows="2" class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none" placeholder="Internal notes (optional)..."></textarea>
            </div>

            <!-- Order Summary -->
            <div class="bg-primary/5 rounded-xl p-3 border border-primary/10 flex items-center justify-between">
              <span class="text-xs font-semibold text-[#646887]">Estimated Total</span>
              <span class="text-sm font-black text-primary">{{ estimatedTotal }}</span>
            </div>

          </div>

          <!-- Footer -->
          <div class="px-6 py-4 border-t border-[#dcdde5] flex items-center justify-between">
            <button @click="open = false" class="px-4 py-2 border border-[#dcdde5] rounded-lg text-xs font-bold text-[#646887] hover:bg-[#f6f6f8] transition-colors">
              Cancel
            </button>
            <button @click="createOrder" class="px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary/90 transition-colors shadow-sm flex items-center gap-1.5">
              <span class="material-symbols-outlined" style="font-size:15px">check_circle</span>
              Confirm Order
            </button>
          </div>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const open = ref(false)
const form = ref({ customer: '', product: '', qty: 1, address: '', payment: 'Pending', fulfillment: 'Processing', notes: '' })

const priceMap: Record<string, number> = {
  'Luxe Leather Handbag — $450.00': 450,
  'Vortex Running Shoes — $120.00': 120,
  'Noir Edition Sneakers — $310.00': 310,
  'Aviator Shades — $85.00': 85,
}

const estimatedTotal = computed(() => {
  const price = priceMap[form.value.product] ?? 0
  const total = price * (form.value.qty || 1)
  return total > 0 ? `$${total.toFixed(2)}` : '—'
})

const reset = () => { form.value = { customer: '', product: '', qty: 1, address: '', payment: 'Pending', fulfillment: 'Processing', notes: '' } }

const createOrder = () => {
  console.log('Order created:', form.value)
  open.value = false
  reset()
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>