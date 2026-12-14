<script setup>
    import { useRoute } from 'vue-router';
    import BurgerMenu from './BurgerMenu.vue';
    import { useI18n } from 'vue-i18n';

    const { t } = useI18n()

    const route = useRoute()
</script>

<template>
  <header class="top-header">
    <div class="header-left">
        <button type="button" class="burger-btn">
            ☰
        </button>
        <span class="app-title">{{ t('topHeader.title') }}</span>
        <span class="workshop-badge">{{ t('topHeader.workshop') }}</span>
    </div>


    <nav class="main-nav">
        <BurgerMenu class="burger-links"></BurgerMenu>
        <ul class="nav-list">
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
    </nav>

    <div class="header-right">
        <div class="user-info">
            <span class="user-avatar"><p>{{ t('topHeader.user.initials') }}</p></span>
            <span class="user-name">{{ t('topHeader.user.role') }}</span>
            <button type="button" class="logout-btn">{{ t('topHeader.user.logout') }}</button>
        </div>
    </div>
  </header>
</template>

<style scoped>
    .top-header {
        display: flex;
        align-items: center;
        height: 52px;
        padding: 0 14px;
        background-color: var(--main-block-color);
        border: 1px solid var(--main-border-color);
        gap: 20px;
    }

    .header-left {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .burger-links {
        display: none;
    }

    .burger-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border: 1px solid var(--main-border-color);
        border-radius: 6px;
        background: rgb(244, 245, 249);
        color: var(--secondary-accent-text-color);
        cursor: pointer;
        font-size: 16px;
    }

    .app-title {
        font-size: 17px;
        font-weight: 700;
        color: var(--primary-accent-text-color);
    }

    .workshop-badge {
        margin-left: 10px;
        padding: 4px 10px;
        background-color: rgb(244, 245, 249);
        border: 1px solid var(--main-border-color);
        border-radius: 6px;
        font-size: 12px;
        color: var(--secondary-accent-text-color);
    }

    .main-nav {
        height: 100%;
        display: flex;
        align-items: center;
    }

    .nav-list {
        display: flex;
        align-items: center;
        height: 100%;
        margin: 0;
        padding: 0;
        list-style: none;
        gap: 24px;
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
        border-bottom-color: var(--hover-text-color);
    }

    .header-right {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .user-info {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 10px 4px 4px;
        background-color: #f8fafc;
        border: 1px solid var(--main-border-color);
        border-radius: 50px;
    }

    .user-avatar {
        display: flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background-color: var(--hover-text-color);
        color: var(--main-block-color);
    }
    .user-avatar p {
        font-size: 10px;
        font-weight: 500;
    }

    .user-name {
        font-size: 12px;
        font-weight: 500;
        color: #1E293B;
    }

    .logout-btn {
        padding: 6px 12px;
        border: 1px solid var(--color-danger-accent);
        border-radius: 6px;
        background-color: #fee2e2;
        color: var(--primary-red-text-color);
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
    }

    /* Адаптив верхней панели */
    @media (max-width: 820px) {
        .nav-list {
            display: none;
        }
        .burger-links {
            display: block;
        }
    }
</style>
