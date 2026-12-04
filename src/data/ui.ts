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
    privacy: string;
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
    /** Appended to a project name in screenshot alt text. */
    shot: string;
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
    /** Shown under the disabled send button: what is still missing. */
    needed: string;
  };
  contacts: {
    title: string;
    telegram: string;
    email: string;
    guestbook: string;
    open: string;
    nextLook: string;
    city: string;
  };
  guestbook: {
    title: string;
    invite: string;
    name: string;
    city: string;
    message: string;
    sign: string;
    newestFirst: string;
    empty: string;
    needFields: string;
    tooSoon: string;
    failed: string;
    thanks: string;
    loadFailed: string;
  };
  notFound: { title: string; body: string; home: string };
  error: { title: string; body: string; retry: string; home: string };
  /** The one-line notice about the language cookie. */
  cookie: { text: string; ok: string; more: string };
  /** Page <title>, description and Open Graph tags. */
  meta: {
    title: string;
    description: string;
    ogAlt: string;
    ogLocale: string;
    workTitle: string;
    workDescription: string;
    guestbookTitle: string;
    guestbookDescription: string;
  };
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
    privacy: "Privacy",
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
    shot: "screenshot",
  },
  discuss: {
    cta: "Discuss a project",
    ctaShort: "Discuss",
    title: "Let's discuss your project",
    lede: "Leave the company and a number — Telegram opens with the message to me ready to send.",
    company: "Company",
    companyPh: "Company or project name",
    need: "What you need",
    types: ["Website", "Telegram bot", "CRM / ERP", "AI agent", "Other"],
    phone: "Phone",
    send: "Send via Telegram",
    hint: "I usually reply within a day.",
    sent: "Telegram opened in a new tab.",
    reopen: "Open it again",
    close: "Close",
    messageHeading: "New request · koishybek.me",
    needed: "Add the company and a 10-digit number to send.",
  },
  contacts: {
    title: "I'd be glad to talk about what I can build for your team",
    telegram: "Message me on Telegram",
    email: "Email me",
    guestbook: "Sign the guestbook",
    open: "Open to full-time AI / LLM engineering roles.",
    nextLook: "Next look",
    city: "Almaty",
  },
  guestbook: {
    title: "Guestbook",
    invite: "Leave a note and say where you're reading from. It appears below for everyone.",
    name: "Your name",
    city: "City",
    message: "Your message…",
    sign: "Send",
    newestFirst: "Every note, newest first.",
    empty: "No notes yet — be the first.",
    needFields: "Add your name and a short message.",
    tooSoon: "One note per minute, please.",
    failed: "Couldn't save that. Try again.",
    thanks: "Thanks for signing.",
    loadFailed: "Couldn't load the notes. Refresh the page to try again.",
  },
  notFound: {
    title: "Page not found",
    body: "The page you're looking for doesn't exist or has been moved.",
    home: "Go home",
  },
  error: {
    title: "This page didn't load",
    body: "Something went wrong on my side. Try again or go back home.",
    retry: "Try again",
    home: "Go home",
  },
  cookie: {
    text: "This site uses one cookie, to remember your language. No analytics, no ads, no tracking.",
    ok: "OK",
    more: "Privacy",
  },
  meta: {
    title: "Olzhas Koishybek — AI / LLM Engineer",
    description:
      "Two years of production experience — RAG pipelines, LLM integration, IoT anomaly detection and the apps people use on top of them. Almaty-based, open to full-time roles.",
    ogAlt: "Olzhas Koishybek — AI / LLM Engineer, Almaty",
    ogLocale: "en_US",
    workTitle: "All work — Olzhas Koishybek",
    workDescription:
      "Every project by Olzhas Koishybek — AI tools, MCP servers, offline-first apps and GIS work built in Kazakhstan.",
    guestbookTitle: "Guestbook — Olzhas Koishybek",
    guestbookDescription:
      "Notes left by people reading Olzhas Koishybek's portfolio, from all over.",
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
    privacy: "Конфиденциальность",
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
    shot: "скриншот",
  },
  discuss: {
    cta: "Обсудить проект",
    ctaShort: "Обсудить",
    title: "Обсудим ваш проект",
    lede: "Оставьте компанию и номер — откроется Telegram с готовым сообщением мне.",
    company: "Компания",
    companyPh: "Название компании или проекта",
    need: "Что нужно",
    types: ["Сайт", "Telegram-бот", "CRM / ERP", "AI-агент", "Другое"],
    phone: "Телефон",
    send: "Отправить в Telegram",
    hint: "Обычно отвечаю в течение дня.",
    sent: "Telegram открылся в новой вкладке.",
    reopen: "Открыть ещё раз",
    close: "Закрыть",
    messageHeading: "Новая заявка · koishybek.me",
    needed: "Чтобы отправить, укажите компанию и номер из 10 цифр.",
  },
  contacts: {
    title: "Буду рад обсудить, что я могу сделать для вашей команды",
    telegram: "Написать в Telegram",
    email: "Написать на почту",
    guestbook: "Оставить запись в гостевой",
    open: "Открыт к фултайм-работе в AI / LLM инженерии.",
    nextLook: "Следующий образ",
    city: "Алматы",
  },
  guestbook: {
    title: "Гостевая книга",
    invite: "Оставьте запись и напишите, откуда читаете. Она появится ниже для всех.",
    name: "Ваше имя",
    city: "Город",
    message: "Ваше сообщение…",
    sign: "Отправить",
    newestFirst: "Все записи, новые сверху.",
    empty: "Записей пока нет — будьте первым.",
    needFields: "Добавьте имя и короткое сообщение.",
    tooSoon: "Не чаще одной записи в минуту.",
    failed: "Не удалось сохранить. Попробуйте ещё раз.",
    thanks: "Спасибо за запись.",
    loadFailed: "Не удалось загрузить записи. Обновите страницу.",
  },
  notFound: {
    title: "Страница не найдена",
    body: "Такой страницы нет или она переехала.",
    home: "На главную",
  },
  error: {
    title: "Страница не загрузилась",
    body: "Что-то пошло не так на моей стороне. Попробуйте ещё раз или вернитесь на главную.",
    retry: "Попробовать ещё раз",
    home: "На главную",
  },
  cookie: {
    text: "Сайт использует одну cookie — чтобы запомнить язык. Без аналитики, рекламы и трекинга.",
    ok: "Понятно",
    more: "Конфиденциальность",
  },
  meta: {
    title: "Olzhas Koishybek — AI / LLM-инженер",
    description:
      "Два года в продакшене — RAG-пайплайны, интеграция LLM, поиск аномалий в IoT-данных и приложения поверх них. Алматы, открыт к работе на фултайм.",
    ogAlt: "Olzhas Koishybek — AI / LLM-инженер, Алматы",
    ogLocale: "ru_RU",
    workTitle: "Все проекты — Olzhas Koishybek",
    workDescription:
      "Все проекты Olzhas Koishybek — ИИ-инструменты, MCP-серверы, офлайн-приложения и ГИС, сделанные в Казахстане.",
    guestbookTitle: "Гостевая книга — Olzhas Koishybek",
    guestbookDescription: "Записи читателей портфолио Olzhas Koishybek со всего мира.",
  },
  status: { live: "Работает", prototype: "Прототип", private: "Закрытый", archived: "В архиве" },
};

const kk: Dict = {
  nav: {
    about: "Мен туралы",
    experience: "Тәжірибе",
    work: "Жобалар",
    contacts: "Байланыс",
    guestbook: "Қонақ кітабы",
    cv: "Түйіндеме",
    menu: "Мәзір",
    close: "Жабу",
    home: "Басты бет",
    language: "Тіл",
    privacy: "Құпиялылық",
  },
  stage: {
    getInTouch: "Байланысу",
    cv: "Түйіндемені жүктеу",
    details: "Толығырақ",
    experience: "Тәжірибе",
    scroll: "парақтаңыз",
    now: "қазір",
    related: "Қатысты жобалар",
    close: "Жабу",
    openDetails: "Толығырақ ашу",
    goTo: "Өту",
    step: "Қадам",
  },
  work: {
    title: "Жобалар",
    lede: "Мен жасап, іске қосқан дүниелер — клиенттік жобалар, өз өнімдерім және хакатондар.",
    featured: "Таңдаулы",
    more: "Басқа жобалар",
    moreLede:
      "Қалғанының бәрі: клиенттерге арналған сайттар мен боттар, өз құралдарым, хакатондар.",
    showAll: "Барлығын көрсету",
    collapse: "Жию",
    all: "Барлық жобалар",
    allProjects: "Барлық жобалар",
    filters: {
      all: "Барлығы",
      commercial: "Коммерциялық",
      product: "Өнімдер",
      hackathon: "Хакатондар",
    },
    backToWork: "Барлық жобалар",
    stack: "Стек",
    year: "Жыл",
    status: "Күйі",
    openLive: "Сайтты ашу",
    viewCode: "Кодты көру",
    soon: "Кейс жақында қосылады.",
    chapter: "Кезең",
    prev: "Артқа",
    next: "Әрі қарай",
    shot: "скриншот",
  },
  discuss: {
    cta: "Жобаны талқылау",
    ctaShort: "Талқылау",
    title: "Жобаңызды талқылайық",
    lede: "Компания мен нөміріңізді қалдырыңыз — Telegram маған арналған дайын хабарламамен ашылады.",
    company: "Компания",
    companyPh: "Компания немесе жоба атауы",
    need: "Не қажет",
    types: ["Сайт", "Telegram-бот", "CRM / ERP", "ЖИ-агент", "Басқа"],
    phone: "Телефон",
    send: "Telegram арқылы жіберу",
    hint: "Әдетте бір күн ішінде жауап беремін.",
    sent: "Telegram жаңа қойындыда ашылды.",
    reopen: "Қайта ашу",
    close: "Жабу",
    messageHeading: "Жаңа өтінім · koishybek.me",
    needed: "Жіберу үшін компанияны және 10 саннан тұратын нөмірді көрсетіңіз.",
  },
  contacts: {
    title: "Командаңыз үшін не жасай алатынымды талқылауға қуанышты боламын",
    telegram: "Telegram-ға жазу",
    email: "Поштаға жазу",
    guestbook: "Қонақ кітабына жазба қалдыру",
    open: "AI / LLM инженері ретінде толық жұмыс күніне дайынмын.",
    nextLook: "Келесі бейне",
    city: "Алматы",
  },
  guestbook: {
    title: "Қонақ кітабы",
    invite: "Жазба қалдырып, қай жерден оқып отырғаныңызды жазыңыз. Ол төменде бәріне көрінеді.",
    name: "Атыңыз",
    city: "Қала",
    message: "Хабарламаңыз…",
    sign: "Жіберу",
    newestFirst: "Барлық жазбалар, жаңалары жоғарыда.",
    empty: "Әзірге жазба жоқ — бірінші болыңыз.",
    needFields: "Атыңыз бен қысқа хабарлама жазыңыз.",
    tooSoon: "Минутына бір жазбадан артық емес.",
    failed: "Сақтау мүмкін болмады. Қайталап көріңіз.",
    thanks: "Жазбаңызға рақмет.",
    loadFailed: "Жазбаларды жүктеу мүмкін болмады. Бетті жаңартыңыз.",
  },
  notFound: {
    title: "Бет табылмады",
    body: "Мұндай бет жоқ немесе басқа жерге көшірілген.",
    home: "Басты бетке",
  },
  error: {
    title: "Бет жүктелмеді",
    body: "Менің тарапымда бірдеңе дұрыс болмады. Қайталап көріңіз немесе басты бетке оралыңыз.",
    retry: "Қайталау",
    home: "Басты бетке",
  },
  cookie: {
    text: "Сайт тек бір cookie қолданады — тілді есте сақтау үшін. Аналитика, жарнама және бақылау жоқ.",
    ok: "Түсінікті",
    more: "Құпиялылық",
  },
  meta: {
    title: "Olzhas Koishybek — AI / LLM инженер",
    description:
      "Продакшнда екі жылдық тәжірибе — RAG пайплайндары, LLM интеграциясы, IoT деректеріндегі аномалияларды анықтау және соның үстіндегі қосымшалар. Алматы, толық жұмыс күніне дайынмын.",
    ogAlt: "Olzhas Koishybek — AI / LLM инженер, Алматы",
    ogLocale: "kk_KZ",
    workTitle: "Барлық жобалар — Olzhas Koishybek",
    workDescription:
      "Olzhas Koishybek жобалары — ЖИ құралдары, MCP серверлері, офлайн қосымшалар және ГИС, барлығы Қазақстанда жасалған.",
    guestbookTitle: "Қонақ кітабы — Olzhas Koishybek",
    guestbookDescription:
      "Olzhas Koishybek портфолиосын оқығандардың әр жерден қалдырған жазбалары.",
  },
  status: { live: "Іске қосылған", prototype: "Прототип", private: "Жабық", archived: "Мұрағатта" },
};

export const ui: Record<Locale, Dict> = { en, ru, kk };
