<script setup>
    import { computed } from 'vue';
    import { useRoute } from 'vue-router';
    import BlockPlaceholder from '../components/BlockPlaceholder.vue';

    const route = useRoute()

    const scheduleLabel = computed(() => {
        return route.params.scheduleId ? `График ${route.params.scheduleId}` : 'График не выбран'
    })
</script>

<template>
    <div class="workspace">
        <BlockPlaceholder :title="`Диаграмма Ганта - Заказы на производство (${scheduleLabel})`"/>
    </div>
</template>

<style scoped>
    .workspace {
        flex: 1;
        display: grid;
        grid-template-columns: 1fr;
        gap: 12px;
        padding: 0 14px;
    }
</style>