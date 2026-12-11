"use strict";

/*
 * Shared helper for the demo projects: header with back link,
 * language switch (EN / LV / RU) and theme toggle — synced with the main site
 * through localStorage ("lang" and "theme").
 *
 * Usage in a demo page:
 *   const t = Demo.init(I18N, () => render());
 *   // I18N = { en: {...}, lv: {...}, ru: {...} }, key "title" sets the tab title.
 */
const Demo = (function () {
    const LANGS = ["en", "lv", "ru"];
    const COMMON = {
        en: { back: "← Portfolio", theme: "Toggle dark theme", lang: "Language" },
        lv: { back: "← Portfolio", theme: "Pārslēgt tumšo tēmu", lang: "Valoda" },
        ru: { back: "← Портфолио", theme: "Переключить тёмную тему", lang: "Язык" }
    };

    let dict = {};
    let lang = "en";
    let onChange = null;

    function get(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    }

    function set(key, value) {
        try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
    }

    function detect() {
        const saved = get("lang");
        if (LANGS.includes(saved)) return saved;
        const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
        return LANGS.includes(browser) ? browser : "en";
    }

    function t(key) {
        const table = Object.assign({}, COMMON[lang], dict[lang]);
        const fallback = Object.assign({}, COMMON.en, dict.en);
        return table[key] ?? fallback[key] ?? key;
    }

    function buildHeader() {
        const header = document.createElement("header");
        header.className = "site-header";
        header.innerHTML =
            '<div class="header-inner">' +
                '<a class="logo" href="../../index.html"><span class="logo__bracket">&lt;</span>Just Dou<span class="logo__bracket">/&gt;</span></a>' +
                '<nav><ul><li><a href="../../index.html#projects" data-demo-i18n="back"></a></li></ul></nav>' +
                '<div class="controls">' +
                    '<div class="lang-switch" role="group" data-demo-aria="lang">' +
                        LANGS.map((l) => '<button type="button" data-lang="' + l + '">' + l.toUpperCase() + "</button>").join("") +
                    "</div>" +
                    '<button type="button" class="theme-toggle" data-demo-aria="theme">' +
                        '<span class="theme-toggle__light" aria-hidden="true">☾</span>' +
                        '<span class="theme-toggle__dark" aria-hidden="true">☀</span>' +
                    "</button>" +
                "</div>" +
            "</div>";
        document.body.prepend(header);

        header.querySelectorAll("[data-lang]").forEach((btn) => {
            btn.addEventListener("click", () => setLang(btn.dataset.lang));
        });

        const toggle = header.querySelector(".theme-toggle");
        toggle.addEventListener("click", () => {
            const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            toggle.setAttribute("aria-pressed", String(next === "dark"));
            set("theme", next);
        });
        toggle.setAttribute("aria-pressed", String(document.documentElement.getAttribute("data-theme") === "dark"));
    }

    function apply() {
        document.documentElement.lang = lang;
        if (dict[lang] && dict[lang].title) document.title = t("title") + " — Just Dou";

        document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
        document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
        document.querySelectorAll("[data-demo-i18n]").forEach((el) => { el.textContent = t(el.dataset.demoI18n); });
        document.querySelectorAll("[data-demo-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.demoAria)); });
        document.querySelectorAll(".lang-switch [data-lang]").forEach((btn) => {
            btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
        });
    }

    function setLang(next) {
        lang = LANGS.includes(next) ? next : "en";
        set("lang", lang);
        apply();
        if (onChange) onChange(lang);
    }

    function init(translations, callback) {
        dict = translations || {};
        onChange = callback || null;
        lang = detect();
        buildHeader();
        apply();
        return t;
    }

    return {
        init,
        t,
        get lang() { return lang; },
        load(key, fallback) {
            try { const v = JSON.parse(get(key)); return v ?? fallback; } catch (e) { return fallback; }
        },
        save(key, value) { set(key, JSON.stringify(value)); }
    };
})();
