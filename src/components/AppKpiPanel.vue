<script setup>
    import KpiCard from './KpiCard.vue';
    import ActionButton from './ActionButton.vue';
    import ScheduleSwitcher from './ScheduleSwitcher.vue';
    import { useI18n } from 'vue-i18n';

    const { t } = useI18n()

</script>

<template>
    <section class="kpi-panel">
        <!-- Левая часть: Список KPI -->
        <ul class="kpi-list">
            <KpiCard
                :label="t('kpiHeader.totalInPlan')"
                value="142"
                :badge="t('kpiHeader.selected', { count: 36 } )"
                badge-tone="neutral"
            />    

            <KpiCard
                :label="t('kpiHeader.onTime')"
                value="128"
                badge="90,1%"
                badge-tone="green"
                tone="green"
                dot-color="var(--color-success)"
            />    

            <KpiCard
                :label="t('kpiHeader.delays')"
                value="14"
                badge="9,9%"
                badge-tone="red"
                tone="red"
                dot-color="var(--color-danger)"
            />

            <KpiCard
                :label="t('kpiHeader.changeovers')"
                value="18,5 ч"
                dot-color="var(--color-warning)"
            />

            <KpiCard
                :label="t('kpiHeader.equipmentLoad')"
                value="84%"
                tone="blue"
            >
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 84%;"></div>
                </div>
            </KpiCard>

        </ul>

        <!-- Правая часть: переключатели графиков и кнопки действий -->
        <div class="kpi-actions">
            <ScheduleSwitcher @select="(schedule) => $emit('select', schedule)"></ScheduleSwitcher>

            <div class="action-buttons">
                <ActionButton variant="dark">{{ t('actionButtons.calculate') }}</ActionButton>
                <ActionButton variant="ok">{{ t('actionButtons.collisions') }}</ActionButton> 
                <ActionButton variant="primary">{{ t('actionButtons.approve') }}</ActionButton>
            </div>
        </div>
    </section>
</template>

<style scoped>
    .kpi-panel {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 12px 14px;
        padding: 10px 13px;
        background-color: var(--main-block-color);
        border: 1px solid var(--main-border-color);
        border-radius: 0.7em;
        gap: 16px;
    }

    .kpi-list {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        margin: 0;
        padding: 0;
        list-style: none;
        gap: 28px;
    }

    .progress-bar {
        width: 56px;
        height: 6px;
        background-color: #dbeafe;
        border-radius: 50px;
        overflow: hidden;
    }

    .progress-fill {
        border-radius: 50px;
        height: 100%;
        background-color: var(--hover-text-color);
    }

    .kpi-actions {
        display: flex;
        align-items: center;
        gap: 14px;
    }

    .action-buttons {
        white-space: nowrap;
        display: flex;
        align-items: center;
        gap: 8px;
    }

    /* Адаптив KPI-шапки */
    @media (max-width: 1300px) {
        .kpi-actions {
            gap: 20px;
        }

        .action-buttons {
            flex-direction: column;
        }
        .action-btn {
            width: 100%;
        }

        .schedule-switcher {
            flex-direction: column;
        }
    }

</style>