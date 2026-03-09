<template>
  <div class="p-5 space-y-4">
    <DashboardKpis />
    <DashboardChart />
    <DashboardOrders />
  </div>
</template>

<script setup lang="ts">
import DashboardKpis   from '../components/dashboard/DashboardKpis.vue'
import DashboardChart  from '../components/dashboard/DashboardChart.vue'
import DashboardOrders from '../components/dashboard/DashboardOrders.vue'
</script>