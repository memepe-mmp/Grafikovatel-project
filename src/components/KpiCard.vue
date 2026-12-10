<script setup>
    defineProps({
        label: {
            type: String,
            required: true
        },
        value: {
            type: [String, Number],
            required: true
        },
        badge: {
            type: String,
            default: ""
        },
        badgeTone: {
            type: String,
            default: "neutral"
        },
        tone: {
            type: String,
            default: "default" // "default" | "green" | "red" | "blue"
        },
        dotColor: {
            type: String,
            default: ""
        }
    });
</script>

<template>
    <li class="kpi-card">
        <span 
        :class="['kpi-label', { 'kpi-label--with-dot': dotColor }]"
        :style="dotColor ? { '--dot-color': dotColor } : null"
        >
            {{ label }}
        </span>
        <div class="kpi-value-row">
            <p :class="['kpi-number', `kpi-number--${tone}`]">{{ value }}</p>
            <span v-if="badge" :class="['badge', `badge--${badgeTone}`]">{{ badge }}</span>
            <slot></slot>
        </div>
    </li>
</template>

<style scoped>
    .kpi-card {
        display: flex;
        flex-direction: column;
        gap: 9px;
    }

    .kpi-label {
        font-size: 11px;
        color: var(--base-text-color);
        white-space: nowrap;
    }

    .kpi-value-row {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .kpi-number {
        margin: 0;
        font-size: 16px;
        font-weight: 700;
        color: var(--primary-accent-text-color);
    }

    .kpi-number--green { color: var(--primary-green-text-color); }
    .kpi-number--red { color: var(--primary-red-text-color); }
    .kpi-number--blue { color: var(--hover-text-color); }

    .badge {
        padding: 3px 10px;
        border-radius: 8px;
        font-size: 11px;
        font-weight: 700;
        border: 1px solid;
    }

    .badge--neutral { background: rgb(241, 245, 249); color: var(--secondary-accent-text-color); border-color: var(--main-border-color);}
    .badge--green { background: #dcfce7; color: var(--primary-green-text-color); border-color: var(--color-success-accent); }
    .badge--red { background: #fee2e2; color: var(--color-danger); border-color: var(--color-danger-accent); }

    /* Точки статуса у KPI компонентов */
    .kpi-label--with-dot {
        display: inline-flex;
        align-items: center;
        gap: 4px;
    }

    .kpi-label--with-dot::before {
        content: "";
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background-color: var(--dot-color);
        flex-shrink: 0;
    }
</style>