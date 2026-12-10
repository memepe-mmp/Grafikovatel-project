<script setup>
import KpiCard from './KpiCard.vue';
import ActionButton from './ActionButton.vue';
</script>

<template>
    <section class="kpi-panel">
        <!-- Левая часть: Список KPI -->
        <ul class="kpi-list">
            <KpiCard
                label="Всего заказов в плане"
                value="142"
                badge="Выбр. 36"
                badge-tone="neutral"
            />    

            <KpiCard
                label="Заказов в срок"
                value="128"
                badge="90,1%"
                badge-tone="green"
                tone="green"
                dot-color="var(--color-success)"
            />    

            <KpiCard
                label="Срывов (просрочка)"
                value="14"
                badge="9,9%"
                badge-tone="red"
                tone="red"
                dot-color="var(--color-danger)"
            />

            <KpiCard
                label="Наладки и переналадки (ПЗВ)"
                value="18,5 ч"
                dot-color="var(--color-warning)"
            />

            <KpiCard
                label="Загрузка парка РЦ"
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
            <div class="schedule-switcher">
                <button type="button" class="switch-btn switch-btn--active">
                    График 1
                </button>
                <button type="button" class="switch-btn">График 2</button>
                <button type="button" class="switch-btn switch-btn--draft">+ Черновик</button>
            </div>

            <div class="action-buttons">
                <ActionButton variant="dark">▶ Рассчитать ↻</ActionButton>
                <ActionButton variant="ok">✓ Коллизии: 0</ActionButton> 
                <ActionButton variant="primary">Утвердить</ActionButton>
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

    .schedule-switcher {
        display: flex;
        align-items: center;
        padding: 3px;
        background-color: rgb(241, 245, 249);
        border: 1px solid var(--main-border-color);
        border-radius: 8px;
        gap: 4px;
    }

    .switch-btn {
        white-space: nowrap;
        padding: 7px 20px;
        border: none;
        border-radius: 6px;
        background: transparent;
        font-size: 12px;
        font-weight: 500;
        color: var(--secondary-accent-text-color);
        cursor: pointer;
    }

    .switch-btn--active {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        background-color: var(--main-block-color);
        border: 1px solid rgb(203, 213, 225);
        color: var(--primary-accent-text-color);
        font-weight: 600;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
    }

    /* Точка для активной вкладки */
    .switch-btn--active::before {
        content: "";
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background-color: var(--color-accent);
        flex-shrink: 0;
    }

    .switch-btn--draft {
        color: var(--hover-text-color);
        font-weight: 600;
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