<script setup>
    import { computed } from 'vue';
    import { useRoute } from 'vue-router';
    import { useI18n } from 'vue-i18n';
    import BlockPlaceholder from '../components/BlockPlaceholder.vue';

    const { t } = useI18n()

    const route = useRoute()

    const scheduleLabel = computed(() => {
        return route.params.scheduleId 
        ? t('schedule.scheduleSelected', { id: route.params.scheduleId }) 
        : t('schedule.scheduleNone')
    })
</script>

<template>
    <div class="workspace">
        <BlockPlaceholder :title="t('viewPlaceholders.productionOrders', { label: scheduleLabel })"/>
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