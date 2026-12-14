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
        <BlockPlaceholder :title="t('placeholders.productionOrders', { label: scheduleLabel })"/>
        <BlockPlaceholder :title="t('placeholders.resourceGannt', { label: scheduleLabel })"/>
    </div>

</template>

<style scoped>
    .workspace {
        flex: 1;
        display: grid;
        grid-template-columns: 1.5fr 2fr;
        gap: 12px;
        padding: 0 14px;
    }

    /* Адаптив под планшет */
    @media (max-width: 820px) {
        .workspace {
            grid-template-columns: 1fr;
            grid-template-rows: repeat(2, 2fr);
        }
    }
</style>