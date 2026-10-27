/**
 * Every visible string that is not project or timeline data.
 *
 * Project names, one-liners and case-study bodies live in src/data/projects.ts,
 * the career in src/data/timeline.ts; this file is the surrounding interface.
 */
import type { Locale } from "@/lib/locale";
import type { Project } from "@/data/projects";

type Dict = {
  nav: {
    about: string;
    experience: string;
    work: string;
    contacts: string;
    guestbook: string;
    cv: string;
    menu: string;
    close: string;
    home: string;
    language: string;
  };
  stage: {
    getInTouch: string;
    cv: string;
    details: string;
    experience: string;
    scroll: string;
    now: string;
    related: string;
    close: string;
    openDetails: string;
    goTo: string;
    step: string;
  };
  work: {
    title: string;
    lede: string;
    featured: string;
    more: string;
    moreLede: string;
    showAll: string;
    collapse: string;
    all: string;
    allProjects: string;
    filters: { all: string; commercial: string; product: string; hackathon: string };
    backToWork: string;
    stack: string;
    year: string;
    status: string;
    openLive: string;
    viewCode: string;
    soon: string;
    chapter: string;
    prev: string;
    next: string;
  };
  discuss: {
    cta: string;
    ctaShort: string;
    title: string;
    lede: string;
    company: string;
    companyPh: string;
    need: string;
    types: string[];
    phone: string;
    send: string;
    hint: string;
    sent: string;
    reopen: string;
    close: string;
    messageHeading: string;
  };
  contacts: {
    title: string;
    call: string;
    telegram: string;
    email: string;
    guestbook: string;
    open: string;
  };
  guestbook: {
    title: string;
    invite: string;
    name: string;
    city: string;
    message: string;
    sign: string;
    waHint: string;
    waFallback: string;
    newestFirst: string;
    empty: string;
    needFields: string;
    tooSoon: string;
    failed: string;
    thanks: string;
  };
  notFound: { title: string; body: string; home: string };
  status: Record<Project["status"], string>;
};

const en: Dict = {
  nav: {
    about: "About",
    experience: "Experience",
    work: "Work",
    contacts: "Contacts",
    guestbook: "Guestbook",
    cv: "CV",
    menu: "Menu",
    close: "Close",
    home: "Home",
    language: "Language",
  },
  stage: {
    getInTouch: "Get in touch",
    cv: "Download CV",
    details: "Details",
    experience: "Experience",
    scroll: "scroll",
    now: "now",
    related: "Related work",
    close: "Close",
    openDetails: "Open details",
    goTo: "Go to",
    step: "Step",
  },
  work: {
    title: "Work",
    lede: "Things I've built and shipped — client work, my own products and hackathon entries.",
    featured: "Selected",
    more: "More projects",
    moreLede: "Everything else: client sites and bots, my own tools, hackathons.",
    showAll: "Show all",
    collapse: "Collapse",
    all: "All work",
    allProjects: "All projects",
    filters: { all: "All", commercial: "Commercial", product: "Products", hackathon: "Hackathons" },
    backToWork: "All work",
    stack: "Stack",
    year: "Year",
    status: "Status",
    openLive: "Open live site",
    viewCode: "View the code",
    soon: "Case study coming soon.",
    chapter: "Chapter",
    prev: "Previous",
    next: "Next",
  },
  discuss: {
    cta: "Discuss a project",
    ctaShort: "Discuss",
    title: "Let's discuss your project",
    lede: "Leave the company and a number — WhatsApp opens with the message to me ready to send.",
    company: "Company",
    companyPh: "Company or project name",
    need: "What you need",
    types: ["Website", "Telegram bot", "CRM / ERP", "AI agent", "Other"],
    phone: "Phone",
    send: "Send to WhatsApp",
    hint: "I usually reply within a day.",
    sent: "WhatsApp opened in a new tab.",
    reopen: "Open it again",
    close: "Close",
    messageHeading: "New request · koishybek.me",
  },
  contacts: {
    title: "I'd be glad to talk about what I can build for your team",
    call: "Call me",
    telegram: "Message me on Telegram",
    email: "Email me",
    guestbook: "Sign the guestbook",
    open: "Open to full-time AI / LLM engineering roles.",
  },
  guestbook: {
    title: "Guestbook",
    invite: "Leave a note. Say where you're reading from — it reaches me on WhatsApp.",
    name: "Your name",
    city: "City",
    message: "Your message…",
    sign: "Send",
    waHint: "Opens WhatsApp with your note ready to send.",
    waFallback: "WhatsApp did not open? Open it here.",
    newestFirst: "Every note, newest first.",
    empty: "No notes yet — be the first.",
    needFields: "Add your name and a short message.",
    tooSoon: "One note per minute, please.",
    failed: "Couldn't save that. Try again.",
    thanks: "Thanks for signing.",
  },
  notFound: {
    title: "Page not found",
    body: "The page you're looking for doesn't exist or has been moved.",
    home: "Go home",
  },
  status: { live: "Live", prototype: "Prototype", private: "Private", archived: "Archived" },
};

const ru: Dict = {
  nav: {
    about: "Обо мне",
    experience: "Опыт",
    work: "Работы",
    contacts: "Контакты",
    guestbook: "Гостевая",
    cv: "Резюме",
    menu: "Меню",
    close: "Закрыть",
    home: "На главную",
    language: "Язык",
  },
  stage: {
    getInTouch: "Связаться",
    cv: "Скачать резюме",
    details: "Подробнее",
    experience: "Опыт",
    scroll: "листайте",
    now: "сейчас",
    related: "Связанные работы",
    close: "Закрыть",
    openDetails: "Открыть подробности",
    goTo: "Перейти",
    step: "Шаг",
  },
  work: {
    title: "Работы",
    lede: "То, что я построил и запустил, — клиентские проекты, свои продукты и хакатоны.",
    featured: "Избранное",
    more: "Ещё проекты",
    moreLede: "Всё остальное: сайты и боты для клиентов, свои инструменты, хакатоны.",
    showAll: "Показать все",
    collapse: "Свернуть",
    all: "Все работы",
    allProjects: "Все проекты",
    filters: { all: "Все", commercial: "Коммерческие", product: "Продукты", hackathon: "Хакатоны" },
    backToWork: "Все работы",
    stack: "Стек",
    year: "Год",
    status: "Статус",
    openLive: "Открыть сайт",
    viewCode: "Посмотреть код",
    soon: "Разбор скоро будет.",
    chapter: "Этап",
    prev: "Назад",
    next: "Дальше",
  },
  discuss: {
    cta: "Обсудить проект",
    ctaShort: "Обсудить",
    title: "Обсудим ваш проект",
    lede: "Оставьте компанию и номер — откроется WhatsApp с готовым сообщением мне.",
    company: "Компания",
    companyPh: "Название компании или проекта",
    need: "Что нужно",
    types: ["Сайт", "Telegram-бот", "CRM / ERP", "AI-агент", "Другое"],
    phone: "Телефон",
    send: "Отправить в WhatsApp",
    hint: "Обычно отвечаю в течение дня.",
    sent: "WhatsApp открылся в новой вкладке.",
    reopen: "Открыть ещё раз",
    close: "Закрыть",
    messageHeading: "Новая заявка · koishybek.me",
  },
  contacts: {
    title: "Буду рад обсудить, что я могу сделать для вашей команды",
    call: "Позвонить",
    telegram: "Написать в Telegram",
    email: "Написать на почту",
    guestbook: "Оставить запись в гостевой",
    open: "Открыт к фултайм-работе в AI / LLM инженерии.",
  },
  guestbook: {
    title: "Гостевая книга",
    invite: "Оставьте запись. Напишите, откуда читаете — она придёт мне в WhatsApp.",
    name: "Ваше имя",
    city: "Город",
    message: "Ваше сообщение…",
    sign: "Отправить",
    waHint: "Откроется WhatsApp с готовым сообщением.",
    waFallback: "WhatsApp не открылся? Откройте здесь.",
    newestFirst: "Все записи, новые сверху.",
    empty: "Записей пока нет — будьте первым.",
    needFields: "Добавьте имя и короткое сообщение.",
    tooSoon: "Не чаще одной записи в минуту.",
    failed: "Не удалось сохранить. Попробуйте ещё раз.",
    thanks: "Спасибо за запись.",
  },
  notFound: {
    title: "Страница не найдена",
    body: "Такой страницы нет или она переехала.",
    home: "На главную",
  },
  status: { live: "Работает", prototype: "Прототип", private: "Закрытый", archived: "В архиве" },
};

export const ui: Record<Locale, Dict> = { en, ru };
