<template>
  <div class="p-5 space-y-4">
    <ProductsHeader />
    <ProductsFilters />
    <ProductsTable />
  </div>
</template>

<script setup lang="ts">
import ProductsHeader  from '../components/products/ProductsHeader.vue'
import ProductsFilters from '../components/products/ProductsFilters.vue'
import ProductsTable   from '../components/products/ProductsTable.vue'
</script>