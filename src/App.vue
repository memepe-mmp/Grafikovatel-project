<script setup>
import AppTopHeader from './components/AppTopHeader.vue';
import AppKpiPanel from './components/AppKpiPanel.vue';
import BlockPlaceholder from './components/BlockPlaceholder.vue';
</script>

<template>
  <div class="app-layout">
    <AppTopHeader></AppTopHeader>
    <AppKpiPanel></AppKpiPanel>

    <main class="workspace">
      <BlockPlaceholder title="Заказы на производство" />
      <BlockPlaceholder title="Диаграмма Ганта - Оборудование (РЦ)" />
    </main>
  </div>
</template>

<style scoped>
  .app-layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .workspace {
    flex: 1;
    display: grid;
    grid-template-columns: 1.5fr 2fr;
    gap: 12px;
    padding: 0 14px;
  }
</style>
