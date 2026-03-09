<template>
  <div>
    <!-- Header bar -->
    <div class="flex items-center justify-between">
      <p class="text-xs text-[#646887]">124 Total Products available in your store</p>
      <button @click="open = true" class="flex items-center gap-2 bg-primary text-white px-3 py-2 rounded-lg text-xs font-bold hover:bg-primary/90 transition-colors shadow-sm">
        <span class="material-symbols-outlined" style="font-size:16px">add</span>
        Add Product
      </button>
    </div>

    <!-- Low Stock Alert -->
    <div class="flex items-center justify-between gap-4 bg-white rounded-xl border border-[#dcdde5] p-4 shadow-sm mt-4">
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-full bg-amber-50 flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-amber-500" style="font-size:20px">warning</span>
        </div>
        <div>
          <p class="text-xs font-bold text-[#111217]">Low Stock Alert</p>
          <p class="text-[10px] text-[#646887]">5 products are below threshold levels. Review inventory to avoid stockouts.</p>
        </div>
      </div>
      <button class="shrink-0 bg-primary/10 text-primary hover:bg-primary/20 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors">View Alerts</button>
    </div>

    <!-- Modal Overlay -->
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" @click.self="open = false">
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">

            <!-- Modal Header -->
            <div class="flex items-center justify-between px-6 py-4 border-b border-[#dcdde5]">
              <div class="flex items-center gap-2">
                <span class="material-symbols-outlined text-primary text-base">inventory_2</span>
                <h3 class="text-sm font-bold text-[#111217]">Add New Product</h3>
              </div>
              <button @click="open = false" class="p-1.5 text-[#646887] hover:bg-[#f6f6f8] rounded-lg transition-colors">
                <span class="material-symbols-outlined text-base">close</span>
              </button>
            </div>

            <!-- Modal Body -->
            <div class="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">

              <!-- Image Upload -->
              <div class="border-2 border-dashed border-[#dcdde5] rounded-xl p-5 flex flex-col items-center gap-2 bg-[#f6f6f8] hover:bg-primary/5 cursor-pointer transition-colors group">
                <div class="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span class="material-symbols-outlined text-primary text-base">cloud_upload</span>
                </div>
                <p class="text-xs font-medium text-[#646887]">Click to upload product image</p>
                <p class="text-[10px] text-slate-400">PNG, JPG or WEBP (max. 2MB)</p>
              </div>

              <!-- Name + SKU -->
              <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1.5">
                  <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Product Name *</label>
                  <input v-model="form.name" class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="e.g. Luxe Leather Bag" />
                </div>
                <div class="space-y-1.5">
                  <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">SKU *</label>
                  <input v-model="form.sku" class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="e.g. HB-0091-L" />
                </div>
              </div>

              <!-- Category + Price -->
              <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1.5">
                  <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Category *</label>
                  <select v-model="form.category" class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary outline-none">
                    <option value="">Select category</option>
                    <option>Accessories</option>
                    <option>Footwear</option>
                    <option>Apparel</option>
                    <option>Jewelry</option>
                    <option>Watches</option>
                  </select>
                </div>
                <div class="space-y-1.5">
                  <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Price *</label>
                  <div class="relative">
                    <span class="absolute left-3 top-1/2 -translate-y-1/2 text-[#646887] text-xs">$</span>
                    <input v-model="form.price" type="number" class="w-full pl-6 pr-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="0.00" />
                  </div>
                </div>
              </div>

              <!-- Stock + Status -->
              <div class="grid grid-cols-2 gap-3">
                <div class="space-y-1.5">
                  <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Stock Quantity</label>
                  <input v-model="form.stock" type="number" class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="0" />
                </div>
                <div class="space-y-1.5">
                  <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Status</label>
                  <select v-model="form.status" class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary outline-none">
                    <option>Draft</option>
                    <option>Published</option>
                  </select>
                </div>
              </div>

              <!-- Description -->
              <div class="space-y-1.5">
                <label class="text-[10px] font-bold text-[#646887] uppercase tracking-wider">Description</label>
                <textarea v-model="form.description" rows="3" class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none" placeholder="Brief product description..."></textarea>
              </div>

            </div>

            <!-- Modal Footer -->
            <div class="px-6 py-4 border-t border-[#dcdde5] flex items-center justify-between">
              <button @click="open = false" class="px-4 py-2 border border-[#dcdde5] rounded-lg text-xs font-bold text-[#646887] hover:bg-[#f6f6f8] transition-colors">
                Cancel
              </button>
              <div class="flex items-center gap-2">
                <button @click="saveDraft" class="px-4 py-2 bg-[#f6f6f8] border border-[#dcdde5] rounded-lg text-xs font-bold text-[#646887] hover:bg-[#eaeaec] transition-colors">
                  Save as Draft
                </button>
                <button @click="publish" class="px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary/90 transition-colors shadow-sm">
                  Publish Product
                </button>
              </div>
            </div>

          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const form = ref({ name: '', sku: '', category: '', price: '', stock: '', status: 'Draft', description: '' })

const reset = () => { form.value = { name: '', sku: '', category: '', price: '', stock: '', status: 'Draft', description: '' } }

const saveDraft = () => {
  form.value.status = 'Draft'
  console.log('Draft saved:', form.value)
  open.value = false
  reset()
}

const publish = () => {
  form.value.status = 'Published'
  console.log('Published:', form.value)
  open.value = false
  reset()
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>