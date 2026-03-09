<template>
  <div class="p-5 space-y-4">
    <OrdersHeader />
    <OrdersFilters />
    <OrdersTable />
  </div>
</template>

<script setup lang="ts">
import OrdersHeader  from '../components/orders/OrdersHeader.vue'
import OrdersFilters from '../components/orders/OrdersFilters.vue'
import OrdersTable   from '../components/orders/OrdersTable.vue'
</script>