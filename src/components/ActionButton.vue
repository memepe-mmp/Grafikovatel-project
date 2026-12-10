<script setup>
    defineProps({
        variant: {
            type: String,
            default: "dark" // "dark" | "ok" | "primary"
        }
    });
</script>

<template>
    <button type="button" :class="['action-btn', `action-btn--${variant}`]">
        <slot></slot>
    </button>
</template>

<style scoped>
    .action-btn {
        padding: 7px 14px;
        border-radius: 6px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        border: 1px solid transparent;
    }

    .action-btn--dark {
        background-color: var(--primary-accent-text-color);
        color: var(--main-block-color);
    }

    .action-btn--ok {
        background-color: #f0fdf4;
        border-color: var(--color-success-accent);
        color: var(--primary-green-text-color);
    }

    .action-btn--primary {
        background-color: #ea8c2e;
        color: var(--main-block-color);
    }

    @media (max-width: 1300px) {
        .action-btn {
            width: 100%;
        }

    }
</style>