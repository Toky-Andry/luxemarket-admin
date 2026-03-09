<template>
  <div class="p-5 space-y-4">
    <AnalyticsKpis />
    <AnalyticsChart />
    <AnalyticsBottom />
  </div>
</template>

<script setup lang="ts">
import AnalyticsKpis   from '../components/analytics/AnalyticsKpis.vue'
import AnalyticsChart  from '../components/analytics/AnalyticsChart.vue'
import AnalyticsBottom from '../components/analytics/AnalyticsBottom.vue'
</script>