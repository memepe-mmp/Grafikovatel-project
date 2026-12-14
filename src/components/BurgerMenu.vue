<script setup>
    import { useRoute } from 'vue-router';
    import { ref, onMounted, onUnmounted } from 'vue';
    import { useI18n } from 'vue-i18n';

    const { t } = useI18n()

    const route = useRoute()

    const isOpen = ref(false)
    const burgerRef = ref(null)

    function handleClickOutside(event) {
        if (!isOpen.value) return
        if (burgerRef.value && !burgerRef.value.contains(event.target)) {
            isOpen.value = false
        }
    }

    onMounted(() => {
        document.addEventListener('click', handleClickOutside)
    })
    onUnmounted(() => {
        document.removeEventListener('click', handleClickOutside)
    })

</script>

<template>
    <nav ref="burgerRef" class="burger">
        <button @click="isOpen = !isOpen" type="button" class="burger-btn">
            ☰
        </button>
            <Transition name="burger-menu">
                <ul v-if="isOpen" class="nav-list">
                    <li class="nav-item">
                        <RouterLink :to="route.params.scheduleId ? `/resources/${route.params.scheduleId}` : '/resources'" class="nav-link" active-class="nav-link--active">
                            {{ t('topHeader.nav.resources') }}</RouterLink>
                    </li>
                    <li class="nav-item">
                        <RouterLink :to="route.params.scheduleId ? `/orders/${route.params.scheduleId}` : '/orders'" class="nav-link" active-class="nav-link--active">
                            {{ t('topHeader.nav.orders') }}</RouterLink>
                    </li>
                    <li class="nav-item">
                        <RouterLink to="/capacity" class="nav-link" active-class="nav-link--active">
                            {{ t('topHeader.nav.capacity') }}</RouterLink>
                    </li>
                    <li class="nav-item">
                        <RouterLink to="/shifts" class="nav-link" active-class="nav-link--active">
                            {{ t('topHeader.nav.shifts') }}</RouterLink>
                    </li>
                </ul>
            </Transition>
    </nav>
</template>

<style scoped>
    .burger-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 100%;
        border: none;
        background: none;
        color: black;
        cursor: pointer;
        font-size: 20px;
    }

    .burger {
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
    }

    .nav-list {
        white-space: nowrap;
        position: absolute;
        top: 80%;
        left: 18px;
        display: flex;
        flex-direction: column;
        background-color: var(--main-block-color);
        border: 1px solid var(--main-border-color);
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.06);
        border-radius: 6px;
        margin: 0;
        padding: 15px;
        list-style: none;
        gap: 15px;
    }

    .nav-item {
        display: flex;
        align-items: center;
        height: 100%;   
    }

    .nav-link {
        display: flex;
        height: 100%;
        align-items: center;
        text-decoration: none;
        font-size: 13px;
        color: var(--base-text-color);
        border-bottom: 3px solid transparent;
    }

    .nav-link--active {
        color: var(--hover-text-color);
        font-weight: 600;
    }

    /* Плавное появление бургер-меню */
    .burger-menu-enter-active, .burger-menu-leave-active {
        transition: opacity 0.16s cubic-bezier(0.16, 1, 0.3, 1), transform 0.16s cubic-bezier(0.16, 1, 0.3, 1);
        transform-origin: center center;
    }
    .burger-menu-enter-from, .burger-menu-leave-to {
        opacity: 0;
        transform: scale(0.5);
    }
</style>