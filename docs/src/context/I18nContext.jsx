import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "../data/translations";
import { local } from "../lib/storage";

const LANGS = ["mn", "en", "ko"];
const I18nContext = createContext(null);

export function I18nProvider({ children }) {
    const [lang, setLangState] = useState(() => {
        const saved = local.get("siteLanguage", "mn");
        return LANGS.includes(saved) ? saved : "mn";
    });

    useEffect(() => {
        document.documentElement.lang = lang;
        local.set("siteLanguage", lang);
    }, [lang]);

    // t("home", "Нүүр") — Монгол анхдагч текстийг 2-р параметрээр өгнө
    const t = useCallback(
        (key, fallback) => (lang !== "mn" && translations[lang]?.[key]) || fallback,
        [lang]
    );

    const value = useMemo(() => ({
        lang,
        setLang: next => setLangState(LANGS.includes(next) ? next : "mn"),
        t,
        productName: product => (product.i18n ? t(product.i18n, product.name) : product.name)
    }), [lang, t]);

    return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
