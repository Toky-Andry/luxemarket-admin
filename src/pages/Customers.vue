<template>
  <div class="p-5 space-y-4">
    <CustomersKpis />
    <CustomersFilters />
    <CustomersTable />
  </div>
</template>

<script setup lang="ts">
import CustomersKpis    from '../components/customers/CustomersKpis.vue'
import CustomersFilters from '../components/customers/CustomersFilters.vue'
import CustomersTable   from '../components/customers/CustomersTable.vue'
</script>