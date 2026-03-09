<template>
  <div class="flex flex-1 overflow-hidden">

    <!-- Sub-navigation -->
    <SettingsNav :active="activeTab" @update:active="activeTab = $event" />

    <!-- Content -->
    <div class="flex-1 overflow-y-auto p-5">
      <div class="max-w-2xl mx-auto space-y-5">
        <SettingsGeneral  v-if="activeTab === 'general'"  />
        <SettingsPayments v-if="activeTab === 'payments'" />
        <SettingsShipping v-if="activeTab === 'shipping'" />
        <SettingsAdmins   v-if="activeTab === 'admins'"   />
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import SettingsNav      from '../components/settings/SettingsNav.vue'
import SettingsGeneral  from '../components/settings/SettingsGeneral.vue'
import SettingsPayments from '../components/settings/SettingsPayments.vue'
import SettingsShipping from '../components/settings/SettingsShipping.vue'
import SettingsAdmins   from '../components/settings/SettingsAdmins.vue'

const activeTab = ref('general')
</script>