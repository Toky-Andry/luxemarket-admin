<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <h3 class="text-base font-bold text-[#111217]">Admin Management</h3>
      <button class="flex items-center gap-1.5 text-primary text-xs font-bold bg-primary/10 px-3 py-2 rounded-lg hover:bg-primary/20 transition-all">
        <span class="material-symbols-outlined text-sm">person_add</span>
        Invite New Admin
      </button>
    </div>

    <div class="bg-white rounded-xl border border-[#dcdde5] overflow-hidden shadow-sm">
      <table class="w-full text-left">
        <thead class="bg-[#f6f6f8] border-b border-[#dcdde5]">
          <tr>
            <th v-for="h in ['User','Role','Status','Actions']" :key="h"
              class="px-5 py-3 text-[10px] font-bold text-[#646887] uppercase tracking-wider">{{ h }}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#dcdde5]">
          <tr v-for="u in admins" :key="u.name" class="hover:bg-[#f6f6f8]/50 transition-colors">
            <td class="px-5 py-3">
              <div class="flex items-center gap-2.5">
                <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" :style="`background:${u.bg};color:${u.fg}`">{{ u.initials }}</div>
                <div>
                  <p class="text-xs font-semibold text-[#111217]">{{ u.name }}</p>
                  <p class="text-[10px] text-[#646887]" :class="u.pending ? 'italic' : ''">{{ u.email }}</p>
                </div>
              </div>
            </td>
            <td class="px-5 py-3">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded" :class="u.roleClass">{{ u.role }}</span>
            </td>
            <td class="px-5 py-3">
              <span class="flex items-center gap-1.5 text-xs font-medium" :class="u.active ? 'text-green-600' : 'text-[#646887]'">
                <span class="w-1.5 h-1.5 rounded-full" :class="u.active ? 'bg-green-500' : 'bg-slate-300'"></span>
                {{ u.active ? 'Active' : 'Inactive' }}
              </span>
            </td>
            <td class="px-5 py-3">
              <button class="text-[#646887] hover:text-primary transition-colors">
                <span class="material-symbols-outlined text-lg">more_horiz</span>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
const admins = [
  { name: 'Julian Dash',   email: 'julian@luxemarket.com', initials: 'JD', bg: '#ede9fe', fg: '#7c3aed', role: 'Super Admin',       roleClass: 'bg-purple-100 text-purple-600', active: true,  pending: false },
  { name: 'Marcus Wright', email: 'marcus@luxemarket.com', initials: 'MW', bg: '#fff7ed', fg: '#ea580c', role: 'Inventory Manager',  roleClass: 'bg-blue-100 text-blue-600',    active: true,  pending: false },
  { name: 'Sarah Kim',     email: 'Invite pending...',     initials: 'SK', bg: '#f1f5f9', fg: '#64748b', role: 'Support Agent',     roleClass: 'bg-slate-100 text-slate-600',  active: false, pending: true  },
]
</script>