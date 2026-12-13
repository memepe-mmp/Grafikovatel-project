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
        <BlockPlaceholder :title="`Заказы на производство (${scheduleLabel})`"/>
        <BlockPlaceholder :title="`Диаграмма Ганта - Оборудование (РЦ) (${scheduleLabel})`"/>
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