"use strict";

/* ================= Translations ================= */
const translations = {
    en: {
        "meta.title": "Just Dou — Frontend Developer Portfolio",
        "meta.description": "Just Dou — frontend developer from Riga, Latvia. Portfolio, skills, projects and contacts. Open to remote work.",
        "nav.label": "Main navigation",
        "nav.about": "About",
        "nav.skills": "Skills",
        "nav.languages": "Languages",
        "nav.projects": "Projects",
        "nav.contact": "Contact",
        "lang.label": "Language",
        "theme.toggle": "Toggle dark theme",

        "hero.photoAlt": "Illustrated portrait of Just Dou",
        "hero.role": "Frontend Developer",
        "hero.city": "Riga, Latvia",
        "hero.badge": "Open to remote & freelance work",
        "hero.p1": "I build websites that are <strong>clean, fast and easy to use</strong> — on any screen. My main focus is frontend: semantic HTML, modern responsive CSS and JavaScript that makes pages feel alive. I care about the details users notice and the ones they don’t — readable code, accessibility and layouts that never break.",
        "hero.p2": "I have a background in IT studies and hands-on experience with several programming languages, from <span class=\"highlight\">JavaScript and TypeScript</span> to Python, PHP and the C family. Right now I’m growing my portfolio with real projects and looking for my next <span class=\"highlight\">remote project or team</span>.",
        "hero.btnProjects": "View projects",
        "hero.btnContact": "Contact me",

        "facts.title": "Quick facts",
        "facts.locationK": "Location:",
        "facts.locationV": "Riga, Latvia (UTC+2)",
        "facts.focusK": "Focus:",
        "facts.focusV": "Frontend development",
        "facts.eduK": "Education:",
        "facts.eduV": "IT / programming",
        "facts.formatK": "Work format:",
        "facts.formatV": "Remote, freelance",
        "facts.langsK": "Languages:",
        "facts.langsV": "English, Latvian, Russian",
        "facts.toolK": "Favourite tool:",
        "facts.quote": "“Good design is the one you don’t notice — it just works.”",

        "skills.title": "Technical skills",
        "skills.intro": "Programming languages and technologies I work with.",
        "skills.colLang": "Language",
        "skills.colLevel": "Level",
        "skills.colProgress": "Progress",
        "level.good": "Good",
        "level.mid": "Intermediate",
        "skills.tools": "Tools",
        "skills.responsive": "Responsive design",
        "skills.nowTitle": "Currently working on",
        "skills.nowText": "Building portfolio projects, going deeper into TypeScript and React, and taking on my first remote clients.",

        "langs.title": "Languages",
        "langs.intro": "I can work and communicate with clients in three languages.",
        "langs.en": "English",
        "langs.lv": "Latvian",
        "langs.ru": "Russian",
        "langs.advanced": "Advanced (C1)",
        "langs.native": "Native — bilingual",

        "projects.title": "Projects",
        "projects.kanbanTitle": "Kanban Board",
        "projects.kanbanText": "Task board with three columns, drag & drop between them (plus arrow buttons for touch screens), priorities, per-column counters and state saved in the browser.",
        "projects.markdownTitle": "Markdown Editor",
        "projects.markdownText": "Split-screen editor with live preview. The Markdown parser is written from scratch with XSS-safe output; formatting toolbar, autosave, word count, .md download and HTML copy.",
        "projects.intro": "Small apps built into this site — open any of them and try it right in the browser.",
        "projects.todoTitle": "To-Do App",
        "projects.todoText": "A task list on plain JavaScript and the DOM: add tasks (button or Enter), mark them as done, delete one or all finished ones, live counter. Empty input is not accepted.",
        "projects.expenseTitle": "Expense Tracker",
        "projects.expenseText": "Daily spending tracker with categories, a total, a breakdown chart by category and data saved in the browser.",
        "projects.weatherTitle": "Weather App",
        "projects.weatherText": "Live weather and a 7-day forecast for any city, loaded from the public Open-Meteo API.",
        "projects.pomodoroTitle": "Pomodoro Timer",
        "projects.pomodoroText": "Focus timer with work sessions, short and long breaks, an animated progress ring, a sound signal and a daily session counter.",
        "projects.memoryTitle": "Memory Game",
        "projects.memoryText": "Find all 8 pairs of cards: 3D flip animation, move counter, timer and a saved best score.",
        "projects.openDemo": "Open live demo →",
        "projects.live": "Live",

        "contact.title": "Contact",
        "contact.intro": "Have a project, a question or a job offer? Send me a message — I usually reply within a day.",
        "contact.name": "Name",
        "contact.namePh": "Your name",
        "contact.email": "Email",
        "contact.topic": "Topic",
        "contact.t1": "Project / collaboration",
        "contact.t2": "Job offer",
        "contact.t3": "Question",
        "contact.t4": "Other",
        "contact.message": "Message",
        "contact.messagePh": "Tell me about your project...",
        "contact.send": "Send message",
        "contact.sending": "Sending...",
        "contact.ok": "Thank you! Your message has been sent — I’ll get back to you soon.",
        "contact.error": "Something went wrong. Please try again or write to jdou15012@gmail.com.",

        "footer.built": "built with HTML, CSS & JavaScript"
    },

    lv: {
        "meta.title": "Just Dou — frontend izstrādātāja portfolio",
        "meta.description": "Just Dou — frontend izstrādātājs no Rīgas, Latvijā. Portfolio, prasmes, projekti un kontakti. Atvērts attālinātam darbam.",
        "nav.label": "Galvenā navigācija",
        "nav.about": "Par mani",
        "nav.skills": "Prasmes",
        "nav.languages": "Valodas",
        "nav.projects": "Projekti",
        "nav.contact": "Kontakti",
        "lang.label": "Valoda",
        "theme.toggle": "Pārslēgt tumšo tēmu",

        "hero.photoAlt": "Just Dou ilustrēts portrets",
        "hero.role": "Frontend izstrādātājs",
        "hero.city": "Rīga, Latvija",
        "hero.badge": "Atvērts attālinātam un ārštata darbam",
        "hero.p1": "Es veidoju mājaslapas, kas ir <strong>tīras, ātras un ērti lietojamas</strong> — uz jebkura ekrāna. Mans galvenais fokuss ir frontend: semantisks HTML, moderns adaptīvs CSS un JavaScript, kas padara lapas dzīvas. Man rūp detaļas, ko lietotāji pamana, un arī tās, ko nepamana — lasāms kods, pieejamība un izkārtojumi, kas nekad nesalūzt.",
        "hero.p2": "Man ir IT studiju pieredze un praktiskas zināšanas vairākās programmēšanas valodās — no <span class=\"highlight\">JavaScript un TypeScript</span> līdz Python, PHP un C valodu saimei. Šobrīd papildinu savu portfolio ar reāliem projektiem un meklēju nākamo <span class=\"highlight\">attālināto projektu vai komandu</span>.",
        "hero.btnProjects": "Skatīt projektus",
        "hero.btnContact": "Sazināties",

        "facts.title": "Īsumā",
        "facts.locationK": "Atrašanās vieta:",
        "facts.locationV": "Rīga, Latvija (UTC+2)",
        "facts.focusK": "Fokuss:",
        "facts.focusV": "Frontend izstrāde",
        "facts.eduK": "Izglītība:",
        "facts.eduV": "IT / programmēšana",
        "facts.formatK": "Darba formāts:",
        "facts.formatV": "Attālināti, ārštatā",
        "facts.langsK": "Valodas:",
        "facts.langsV": "angļu, latviešu, krievu",
        "facts.toolK": "Mīļākais rīks:",
        "facts.quote": "“Labs dizains ir tas, ko nepamani — tas vienkārši strādā.”",

        "skills.title": "Tehniskās prasmes",
        "skills.intro": "Programmēšanas valodas un tehnoloģijas, ar kurām strādāju.",
        "skills.colLang": "Valoda",
        "skills.colLevel": "Līmenis",
        "skills.colProgress": "Progress",
        "level.good": "Labs",
        "level.mid": "Vidējs",
        "skills.tools": "Rīki",
        "skills.responsive": "Adaptīvais dizains",
        "skills.nowTitle": "Pašlaik strādāju pie",
        "skills.nowText": "Veidoju portfolio projektus, padziļināti apgūstu TypeScript un React un uzsāku darbu ar pirmajiem attālinātajiem klientiem.",

        "langs.title": "Valodas",
        "langs.intro": "Varu strādāt un sazināties ar klientiem trīs valodās.",
        "langs.en": "Angļu",
        "langs.lv": "Latviešu",
        "langs.ru": "Krievu",
        "langs.advanced": "Augsts (C1)",
        "langs.native": "Dzimtā — bilingvāli",

        "projects.title": "Projekti",
        "projects.kanbanTitle": "Kanban dēlis",
        "projects.kanbanText": "Uzdevumu dēlis ar trim kolonnām, vilkšanu starp tām (un bultiņu pogām skārienekrāniem), prioritātēm, skaitītājiem un stāvokli, kas saglabāts pārlūkā.",
        "projects.markdownTitle": "Markdown redaktors",
        "projects.markdownText": "Redaktors ar dalītu ekrānu un tiešo priekšskatījumu. Markdown parsētājs uzrakstīts no nulles ar drošu (XSS) izvadi; formatēšanas rīkjosla, automātiska saglabāšana, vārdu skaits, .md lejupielāde un HTML kopēšana.",
        "projects.intro": "Nelielas lietotnes, kas iebūvētas šajā lapā — atver jebkuru un izmēģini tieši pārlūkā.",
        "projects.todoTitle": "Uzdevumu saraksts",
        "projects.todoText": "Uzdevumu saraksts ar tīru JavaScript un DOM: pievieno uzdevumus (ar pogu vai Enter), atzīmē kā izpildītus, dzēs vienu vai visus izpildītos, dzīvs skaitītājs. Tukša ievade netiek pieņemta.",
        "projects.expenseTitle": "Izdevumu uzskaite",
        "projects.expenseText": "Ikdienas tēriņu uzskaite ar kategorijām, kopsummu, sadalījumu pa kategorijām un datiem, kas saglabāti pārlūkā.",
        "projects.weatherTitle": "Laikapstākļu lietotne",
        "projects.weatherText": "Pašreizējie laikapstākļi un 7 dienu prognoze jebkurai pilsētai no publiskā Open-Meteo API.",
        "projects.pomodoroTitle": "Pomodoro taimeris",
        "projects.pomodoroText": "Fokusa taimeris ar darba sesijām, īsiem un gariem pārtraukumiem, animētu progresa apli, skaņas signālu un dienas sesiju skaitītāju.",
        "projects.memoryTitle": "Atmiņas spēle",
        "projects.memoryText": "Atrodi visus 8 kāršu pārus: 3D apgriešanas animācija, gājienu skaitītājs, taimeris un saglabāts labākais rezultāts.",
        "projects.openDemo": "Atvērt demo →",
        "projects.live": "Gatavs",

        "contact.title": "Kontakti",
        "contact.intro": "Ir projekts, jautājums vai darba piedāvājums? Uzraksti man — parasti atbildu dienas laikā.",
        "contact.name": "Vārds",
        "contact.namePh": "Tavs vārds",
        "contact.email": "E-pasts",
        "contact.topic": "Tēma",
        "contact.t1": "Projekts / sadarbība",
        "contact.t2": "Darba piedāvājums",
        "contact.t3": "Jautājums",
        "contact.t4": "Cits",
        "contact.message": "Ziņa",
        "contact.messagePh": "Pastāsti par savu projektu...",
        "contact.send": "Sūtīt ziņu",
        "contact.sending": "Sūta...",
        "contact.ok": "Paldies! Tava ziņa ir nosūtīta — drīz atbildēšu.",
        "contact.error": "Kaut kas nogāja greizi. Lūdzu, mēģini vēlreiz vai raksti uz jdou15012@gmail.com.",

        "footer.built": "veidots ar HTML, CSS un JavaScript"
    },

    ru: {
        "meta.title": "Just Dou — портфолио фронтенд-разработчика",
        "meta.description": "Just Dou — фронтенд-разработчик из Риги, Латвия. Портфолио, навыки, проекты и контакты. Открыт к удалённой работе.",
        "nav.label": "Основная навигация",
        "nav.about": "Обо мне",
        "nav.skills": "Навыки",
        "nav.languages": "Языки",
        "nav.projects": "Проекты",
        "nav.contact": "Контакты",
        "lang.label": "Язык",
        "theme.toggle": "Переключить тёмную тему",

        "hero.photoAlt": "Иллюстрированный портрет Just Dou",
        "hero.role": "Фронтенд-разработчик",
        "hero.city": "Рига, Латвия",
        "hero.badge": "Открыт к удалённой работе и фрилансу",
        "hero.p1": "Я создаю сайты, которые <strong>чистые, быстрые и удобные</strong> — на любом экране. Мой основной фокус — фронтенд: семантический HTML, современный адаптивный CSS и JavaScript, который оживляет страницы. Мне важны детали, которые пользователи замечают, и те, которые не замечают — читаемый код, доступность и вёрстка, которая никогда не ломается.",
        "hero.p2": "У меня есть образование в сфере IT и практический опыт с несколькими языками программирования — от <span class=\"highlight\">JavaScript и TypeScript</span> до Python, PHP и семейства C. Сейчас я пополняю портфолио реальными проектами и ищу следующий <span class=\"highlight\">удалённый проект или команду</span>.",
        "hero.btnProjects": "Смотреть проекты",
        "hero.btnContact": "Связаться",

        "facts.title": "Коротко",
        "facts.locationK": "Город:",
        "facts.locationV": "Рига, Латвия (UTC+2)",
        "facts.focusK": "Фокус:",
        "facts.focusV": "Фронтенд-разработка",
        "facts.eduK": "Образование:",
        "facts.eduV": "IT / программирование",
        "facts.formatK": "Формат работы:",
        "facts.formatV": "Удалённо, фриланс",
        "facts.langsK": "Языки:",
        "facts.langsV": "английский, латышский, русский",
        "facts.toolK": "Любимый инструмент:",
        "facts.quote": "«Хороший дизайн — тот, которого не замечаешь: он просто работает.»",

        "skills.title": "Технические навыки",
        "skills.intro": "Языки программирования и технологии, с которыми я работаю.",
        "skills.colLang": "Язык",
        "skills.colLevel": "Уровень",
        "skills.colProgress": "Прогресс",
        "level.good": "Хороший",
        "level.mid": "Средний",
        "skills.tools": "Инструменты",
        "skills.responsive": "Адаптивный дизайн",
        "skills.nowTitle": "Сейчас работаю над",
        "skills.nowText": "Делаю проекты для портфолио, углубляюсь в TypeScript и React и беру первых удалённых клиентов.",

        "langs.title": "Языки",
        "langs.intro": "Могу работать и общаться с клиентами на трёх языках.",
        "langs.en": "Английский",
        "langs.lv": "Латышский",
        "langs.ru": "Русский",
        "langs.advanced": "Продвинутый (C1)",
        "langs.native": "Родной — билингв",

        "projects.title": "Проекты",
        "projects.kanbanTitle": "Kanban-доска",
        "projects.kanbanText": "Доска задач с тремя колонками, перетаскиванием между ними (и кнопками-стрелками для сенсорных экранов), приоритетами, счётчиками и сохранением состояния в браузере.",
        "projects.markdownTitle": "Markdown-редактор",
        "projects.markdownText": "Редактор с разделённым экраном и живым превью. Markdown-парсер написан с нуля и защищён от XSS; панель форматирования, автосохранение, подсчёт слов, скачивание .md и копирование HTML.",
        "projects.intro": "Небольшие приложения, встроенные прямо в сайт — открой любое и попробуй в браузере.",
        "projects.todoTitle": "Список задач",
        "projects.todoText": "Список задач на чистом JavaScript и DOM: добавление (кнопкой или Enter), отметка о выполнении, удаление одной или всех выполненных, живой счётчик. Пустой ввод не принимается.",
        "projects.expenseTitle": "Учёт расходов",
        "projects.expenseText": "Учёт ежедневных трат с категориями, итоговой суммой, разбивкой по категориям и сохранением данных в браузере.",
        "projects.weatherTitle": "Приложение погоды",
        "projects.weatherText": "Текущая погода и прогноз на 7 дней для любого города из публичного API Open-Meteo.",
        "projects.pomodoroTitle": "Pomodoro-таймер",
        "projects.pomodoroText": "Таймер для фокуса: рабочие сессии, короткие и длинные перерывы, анимированное кольцо прогресса, звуковой сигнал и счётчик сессий за день.",
        "projects.memoryTitle": "Игра «Найди пару»",
        "projects.memoryText": "Найди все 8 пар карточек: 3D-переворот, счётчик ходов, таймер и сохранённый рекорд.",
        "projects.openDemo": "Открыть демо →",
        "projects.live": "Готово",

        "contact.title": "Контакты",
        "contact.intro": "Есть проект, вопрос или предложение о работе? Напишите мне — обычно отвечаю в течение дня.",
        "contact.name": "Имя",
        "contact.namePh": "Ваше имя",
        "contact.email": "Email",
        "contact.topic": "Тема",
        "contact.t1": "Проект / сотрудничество",
        "contact.t2": "Предложение о работе",
        "contact.t3": "Вопрос",
        "contact.t4": "Другое",
        "contact.message": "Сообщение",
        "contact.messagePh": "Расскажите о своём проекте...",
        "contact.send": "Отправить",
        "contact.sending": "Отправка...",
        "contact.ok": "Спасибо! Сообщение отправлено — я скоро отвечу.",
        "contact.error": "Что-то пошло не так. Попробуйте ещё раз или напишите на jdou15012@gmail.com.",

        "footer.built": "сделано на HTML, CSS и JavaScript"
    }
};

const SUPPORTED = Object.keys(translations);
let currentLang = "en";

function t(key) {
    return translations[currentLang][key] ?? translations.en[key] ?? key;
}

function safeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
}

function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* storage disabled */ }
}

function detectLang() {
    const saved = safeGet("lang");
    if (SUPPORTED.includes(saved)) return saved;
    const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
    return SUPPORTED.includes(browser) ? browser : "en";
}

function applyLang(lang) {
    currentLang = SUPPORTED.includes(lang) ? lang : "en";
    document.documentElement.lang = currentLang;
    document.title = t("meta.title");

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = t(el.dataset.i18n);
    });
    // Only our own static strings above are inserted as HTML.
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
        el.alt = t(el.dataset.i18nAlt);
    });

    document.querySelectorAll(".lang-switch button").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
    });

    safeSet("lang", currentLang);
}

/* ================= Theme ================= */
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const toggle = document.querySelector(".theme-toggle");
    if (toggle) toggle.setAttribute("aria-pressed", String(theme === "dark"));
}

function initTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current);

    const toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        safeSet("theme", next);
    });
}

/* ================= Contact form ================= */
function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const status = form.querySelector(".form-status");
    const button = form.querySelector('button[type="submit"]');

    // Where FormSubmit redirects after a normal (non-AJAX) submit
    const pageUrl = window.location.href.split("#")[0].split("?")[0];
    const next = form.querySelector('input[name="_next"]');
    if (next) next.value = pageUrl + "?sent=1#contact";

    if (new URLSearchParams(window.location.search).get("sent") === "1") {
        status.className = "form-status form-status--ok";
        status.textContent = t("contact.ok");
        history.replaceState(null, "", pageUrl + "#contact");
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // FormSubmit AJAX endpoint: same address as the form action, with /ajax/
        const endpoint = form.action.replace("formsubmit.co/", "formsubmit.co/ajax/");
        const data = new FormData(form);
        data.set("_replyto", data.get("email") || "");

        button.disabled = true;
        button.textContent = t("contact.sending");
        status.className = "form-status";
        status.textContent = "";

        try {
            const response = await fetch(endpoint, {
                method: "POST",
                headers: { Accept: "application/json" },
                body: data
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok || result.success === false || result.success === "false") {
                throw new Error(result.message || "Request failed");
            }
            form.reset();
            status.classList.add("form-status--ok");
            status.textContent = t("contact.ok");
        } catch (err) {
            // AJAX failed (e.g. form not activated yet, network/CORS issue):
            // fall back to a normal form submit so FormSubmit can show its own page
            // (activation notice / captcha) and then redirect back here.
            status.classList.add("form-status--error");
            status.textContent = t("contact.error");
            HTMLFormElement.prototype.submit.call(form);
            return;
        } finally {
            button.disabled = false;
            button.textContent = t("contact.send");
        }
    });
}

/* ================= Init ================= */
document.addEventListener("DOMContentLoaded", () => {
    applyLang(detectLang());
    document.querySelectorAll(".lang-switch button").forEach((btn) => {
        btn.addEventListener("click", () => applyLang(btn.dataset.lang));
    });

    initTheme();
    initContactForm();

    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
});
