<template>
  <div class="bg-white rounded-xl border border-[#dcdde5] p-3 flex flex-col lg:flex-row items-center gap-3 shadow-sm">
    <div class="relative w-full lg:flex-1">
      <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#646887]" style="font-size:16px">search</span>
      <input class="w-full pl-9 pr-4 py-2 bg-[#f6f6f8] rounded-lg text-xs border-none focus:outline-none focus:ring-2 focus:ring-primary/20 placeholder:text-[#646887]"
        placeholder="Search by order ID, customer name or email..." />
    </div>
    <div class="flex items-center gap-2 w-full lg:w-auto">
      <select class="px-3 py-2 rounded-lg border border-[#dcdde5] text-xs font-semibold text-[#646887] bg-white focus:outline-none">
        <option>Payment: All Status</option>
        <option>Paid</option>
        <option>Pending</option>
        <option>Refunded</option>
      </select>
      <select class="px-3 py-2 rounded-lg border border-[#dcdde5] text-xs font-semibold text-[#646887] bg-white focus:outline-none">
        <option>Fulfillment: All</option>
        <option>Shipped</option>
        <option>Processing</option>
        <option>Cancelled</option>
      </select>
      <button class="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#dcdde5] text-xs font-semibold text-[#646887] bg-white hover:bg-[#f6f6f8]">
        <span class="material-symbols-outlined" style="font-size:14px">calendar_today</span>
        Oct 1 - Oct 31, 2023
      </button>
    </div>
  </div>
</template>