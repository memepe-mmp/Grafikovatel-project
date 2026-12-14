<script setup>
    import { useI18n } from 'vue-i18n';

    const { t } = useI18n()
</script>

<template>
    <h2>{{ t('topHeader.nav.capacity') }}</h2>
</template>