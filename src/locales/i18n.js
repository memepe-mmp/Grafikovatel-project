import { createI18n } from "vue-i18n";
import ru from "./ru";
import en from "./en";

const browserLang = (navigator.language || 'ru').toLowerCase()
const defaultLocale = browserLang.startsWith('ru') ? 'ru' : 'en'

export const i18n = createI18n({
    globalInjection: true,
    legacy: false,
    locale: defaultLocale,
    fallbackLocale: 'ru',
    messages: { ru, en }
})

globalThis.$t = i18n.global.t