export default {
    topHeader: {
        title: 'Grapher',
        workshop: 'Workshop #1 Machining',
        nav: {
            resources: 'Resource Gannt',
            orders: 'Orders Gannt',
            capacity: 'WorkCenter Load',
            shifts: 'Shift Schedule',
        },
        user: {
            initials: 'PD',
            role: 'Production Dispatcher',
            logout: 'Logout'
        }

    },

    kpiHeader: {
        totalInPlan: 'Total orders in plan',
        selected: 'Sel. {count}',
        onTime: 'Orders on time',
        delays: 'Delays (overdue)',
        changeovers: 'Setups and changeovers',
        hours: '{value} h',
        equipmentLoad: 'Work center fleet load'
    },

    actionButtons: {
        draft: '+ Draft',
        calculate: '▶ Calculate ↻',
        collisions: '✓ Collisions: {count}',
        approve: 'Approve'
    },

    schedule: {
        scheduleSelected: 'Schedule {id}',
        scheduleNone: 'No schedule selected'
    },

    placeholders: {
        productionOrders: 'Production Orders ({label})',
        resourceGannt: 'Gannt Chart - Equipment (WC) ({label})',
    },

    viewPlaceholders: {
        productionOrders: 'Gannt Chart - Production Orders ({label})',
    }
}