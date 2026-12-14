export default {
    topHeader: {
        title: 'Графикователь',
        workshop: 'Цех №1 Механообработка',
        nav: {
            resources: 'Гант по ресурсам',
            orders: 'Гант по заказам',
            capacity: 'Загрузка РЦ',
            shifts: 'ССЗ Смены',
        },
        user: {
            initials: 'ДП',
            role: 'Диспетчер ПДБ',
            logout: 'Выход'
        }

    },

    kpiHeader: {
        totalInPlan: 'Всего заказов в плане',
        selected: 'Выбр. {count}',
        onTime: 'Заказов в срок',
        delays: 'Срывов (просрочка)',
        changeovers: 'Наладки и переналадки (ПЗВ)',
        hours: '{value} ч',
        equipmentLoad: 'Загрузка парка РЦ'
    },

    actionButtons: {
        draft: '+ Черновик',
        calculate: '▶ Рассчитать ↻',
        collisions: '✓ Коллизии: {count}',
        approve: 'Утвердить'
    },

    schedule: {
        scheduleSelected: 'График {id}',
        scheduleNone: 'График не выбран'
    },

    placeholders: {
        productionOrders: 'Заказы на производство ({label})',
        resourceGannt: 'Диаграмма Ганта - Оборудование (РЦ) ({label})',
    },

    viewPlaceholders: {
        productionOrders: 'Диаграмма Ганта - Заказы на производство ({label})',
    }
}