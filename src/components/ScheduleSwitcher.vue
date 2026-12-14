<script setup>
import { computed, ref } from 'vue'; 
import { useI18n } from 'vue-i18n';

    defineProps({
        disabled: {
            type: Boolean,
            default: false
        }
    })

    const { t } = useI18n()

    const emit = defineEmits(["select"])

    const activeId = ref(null)
    const schedules = ref([])

    /* Всего элементов в scheduleSwitcher */
    const isOverflowGrid = computed(() => schedules.value.length + 1 > 4);

    function createDraft() {
        const nextNumber = schedules.value.length + 1;
        const newSchedule = {
            id: nextNumber,
            title: t('schedule.scheduleSelected', { id: nextNumber })
        };

        schedules.value.push(newSchedule);
        activeId.value = newSchedule.id;
        emit("select", newSchedule);
    }

    function selectSchedule(schedule) {
        activeId.value = schedule.id;
        emit("select", schedule);
    }
</script>

<template>
    <div :class="['schedule-switcher', { 'schedule-switcher--grid': isOverflowGrid }]">
        <ul class="schedule-list" v-if="schedules.length > 0">
            <li 
                v-for="schedule in schedules"
                :key=schedule.id
                class="schedule-item"
            >
                <button type="button"
                :class="['switch-btn', { 'switch-btn--active': schedule.id === activeId }]"
                :disabled="disabled"
                @click="selectSchedule(schedule)"
                >
                    {{ schedule.title }}
                </button>
            </li>
        </ul>
        <button type="button" 
        class="switch-btn switch-btn--draft"
        :disabled="disabled"
        @click="createDraft"
        >{{ t('actionButtons.draft') }}</button>
    </div>
</template>

<style scoped>
    .schedule-switcher {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 3px;
        background-color: rgb(241, 245, 249);
        border: 1px solid var(--main-border-color);
        border-radius: 8px;
    }

    .schedule-list {
        display: flex;
        align-items: center;
        gap: 4px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .schedule-item {
        display: flex;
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

    /* Когда элементов > 4 (4+ графиков + "+ Черновик"): 2 колонки со скроллом на списке */
    .schedule-switcher--grid {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
    }

    .schedule-switcher--grid .schedule-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(90px, 1fr));
    max-height: 64px;
    overflow-y: auto;
    padding-right: 2px;
    }

    .schedule-switcher--grid .switch-btn {
    width: 100%;
    }

    .schedule-switcher--grid .switch-btn--draft {
    background-color: var(--main-block-color);
    border: 1px solid var(--main-border-color);
    }

    /* Адаптив под планшет */
    @media(max-width: 765px) {
        .schedule-list {
            flex-direction: column;
        }
    }
    
</style>

