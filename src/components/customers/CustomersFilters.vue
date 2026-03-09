<template>
  <div class="flex items-center gap-3">
    <div class="relative flex-1 max-w-md">
      <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#646887]" style="font-size:16px">search</span>
      <input
        class="w-full pl-9 pr-4 py-2 bg-white rounded-xl border border-[#dcdde5] text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-[#646887] shadow-sm"
        placeholder="Search name, email, or order ID..."
      />
    </div>
    <button class="flex items-center gap-2 px-3 py-2 bg-white border border-[#dcdde5] rounded-xl text-xs font-semibold text-[#646887] hover:bg-[#f6f6f8] shadow-sm">
      <span class="material-symbols-outlined" style="font-size:16px">filter_list</span>
      Filter
    </button>
    <select class="px-3 py-2 bg-white border border-[#dcdde5] rounded-xl text-xs font-semibold text-[#646887] focus:outline-none shadow-sm">
      <option>Status: All</option>
      <option>VIP</option>
      <option>Standard</option>
    </select>
    <select class="px-3 py-2 bg-white border border-[#dcdde5] rounded-xl text-xs font-semibold text-[#646887] focus:outline-none shadow-sm">
      <option>Joined: Last 30 Days</option>
      <option>Last 7 Days</option>
      <option>Last 90 Days</option>
      <option>All Time</option>
    </select>
  </div>
</template>