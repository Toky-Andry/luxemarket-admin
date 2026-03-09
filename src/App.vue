<template>
  <PageLoader />
  <NoInternet />
  
  <div class="flex h-screen overflow-hidden bg-background-light font-display">
    <Sidebar />
    <div class="flex-1 flex flex-col overflow-hidden">
      <Topbar />
      <main class="flex-1 overflow-y-auto">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import Sidebar from './components/layout/Sidebar.vue'
import Topbar from './components/layout/Topbar.vue'
import PageLoader from './components/layout/PageLoader.vue'
import NoInternet from './components/layout/NoInternet.vue'
</script>