<script setup>
import { useRouter, useRoute } from 'vue-router';
import AppTopHeader from './components/AppTopHeader.vue';
import AppKpiPanel from './components/AppKpiPanel.vue';
import { computed } from 'vue';

const route = useRoute()
const router = useRouter()

const showKpiPanel = computed(() => Boolean(route.meta.hasKpiPanel))

function onScheduleSelect(schedule) {
  const currentSection = route.path.split('/')[1] || 'resources'
  router.push(`/${currentSection}/${schedule.id}`)
}

</script>

<template>
  <div class="app-layout">
    <AppTopHeader></AppTopHeader>
    <AppKpiPanel v-if="showKpiPanel" @select="onScheduleSelect"></AppKpiPanel>

    <main class="workspace">
      <RouterView />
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
    display: flex;
    flex-direction: column;
    flex: 1;
  }

</style>
