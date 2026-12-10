<script setup>
    defineProps({
       title: {
        type: String,
        required: true
       } 
    });
</script>

<template>
    <section class="placeholder-card">
        <h2 class="placeholder-title">{{ title }}</h2>
    </section>
</template>

<style scoped>
    .placeholder-card {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100%;
        background-color: var(--main-block-color);
        border: 1px solid var(--main-border-color);
        border-radius: 1em;
        padding: 20px;
    }

    .placeholder-title {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
        color: var(--secondary-accent-text-color);
        text-align: center;
    }
</style>