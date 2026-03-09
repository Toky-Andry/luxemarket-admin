<template>
  <div class="space-y-6">
    <h3 class="text-base font-bold text-[#111217]">General Settings</h3>

    <div class="bg-white rounded-xl border border-[#dcdde5] p-5 shadow-sm space-y-5">
      <div class="grid grid-cols-2 gap-4">
        <div class="space-y-1.5">
          <label class="text-xs font-semibold text-[#646887]">Site Name</label>
          <input class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" value="LuxeMarket Premium" />
        </div>
        <div class="space-y-1.5">
          <label class="text-xs font-semibold text-[#646887]">Support Email</label>
          <input class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" value="support@luxemarket.com" type="email" />
        </div>
        <div class="space-y-1.5">
          <label class="text-xs font-semibold text-[#646887]">Currency</label>
          <select class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-sm focus:border-primary outline-none">
            <option>EUR (€)</option>
            <option>USD ($)</option>
            <option>GBP (£)</option>
          </select>
        </div>
        <div class="space-y-1.5">
          <label class="text-xs font-semibold text-[#646887]">Timezone</label>
          <select class="w-full px-3 py-2 rounded-lg border border-[#dcdde5] bg-[#f6f6f8] text-sm focus:border-primary outline-none">
            <option>Europe/Paris (UTC+1)</option>
            <option>America/New_York (UTC-5)</option>
            <option>Asia/Tokyo (UTC+9)</option>
          </select>
        </div>
      </div>

      <!-- Logo Upload -->
      <div class="space-y-1.5">
        <label class="text-xs font-semibold text-[#646887]">Store Logo</label>
        <div class="border-2 border-dashed border-[#dcdde5] rounded-xl p-8 flex flex-col items-center justify-center gap-3 bg-[#f6f6f8] hover:bg-primary/5 transition-colors cursor-pointer group">
          <div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <span class="material-symbols-outlined">cloud_upload</span>
          </div>
          <div class="text-center">
            <p class="text-xs font-medium text-[#646887]">Click to upload or drag and drop</p>
            <p class="text-[10px] text-slate-400 mt-0.5">SVG, PNG, JPG or GIF (max. 800x400px)</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>