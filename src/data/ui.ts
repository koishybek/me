/**
 * Every visible string that is not project data.
 *
 * Project names, one-liners and case-study bodies live in src/data/projects.ts;
 * this file is the surrounding interface. Keys are grouped by where they appear.
 */
import type { Locale } from "@/lib/locale";
import type { Project } from "@/data/projects";

type Dict = {
  nav: {
    work: string;
    guestbook: string;
    about: string;
    contact: string;
    cv: string;
    menu: string;
    close: string;
  };
  hero: {
    kicker: string;
    line1: string;
    line2: string;
    accent: string;
    lede: string;
    primary: string;
    secondary: string;
  };
  work: {
    selected: string;
    more: string;
    all: string;
    allProjects: string;
    filters: { all: string; commercial: string; product: string; hackathon: string };
    backToWork: string;
    stack: string;
    builtWith: string;
    year: string;
    status: string;
    visit: string;
    repo: string;
    openLive: string;
    viewCode: string;
    liveAt: string;
    soon: string;
  };
  experience: { title: string };
  about: { title: string };
  guestbook: {
    title: string;
    invite: string;
    name: string;
    city: string;
    message: string;
    sign: string;
    waHint: string;
    waFallback: string;
    seeAll: string;
    allTitle: string;
    newestFirst: string;
    empty: string;
    home: string;
    needFields: string;
    tooSoon: string;
    failed: string;
    thanks: string;
  };
  footer: { title: string; open: string };
  notFound: { title: string; body: string; home: string };
  status: Record<Project["status"], string>;
};

const en: Dict = {
  nav: {
    work: "Work",
    guestbook: "Guestbook",
    about: "About",
    contact: "Contact",
    cv: "Download CV",
    menu: "Menu",
    close: "Close",
  },
  hero: {
    kicker: "AI / LLM Engineer · Almaty",
    line1: "I build AI systems",
    line2: "that actually",
    accent: "ship.",
    lede: "Two years of production experience — RAG pipelines, LLM integration, IoT anomaly detection and the apps people use on top of them. Currently a third-year CS student at KBTU, open to full-time roles.",
    primary: "See my work",
    secondary: "Get in touch →",
  },
  work: {
    selected: "Selected work",
    more: "More projects",
    all: "All work",
    allProjects: "All projects →",
    filters: { all: "All", commercial: "Commercial", product: "Products", hackathon: "Hackathons" },
    backToWork: "← All work",
    stack: "Stack",
    builtWith: "Built with",
    year: "Year",
    status: "Status",
    visit: "Visit →",
    repo: "Repo →",
    openLive: "Open live site",
    viewCode: "View the code",
    liveAt: "Live at",
    soon: "Case study coming soon.",
  },
  experience: { title: "Experience" },
  about: { title: "About" },
  guestbook: {
    title: "Guestbook",
    invite: "Leave a note. Say where you're reading from — it reaches me on WhatsApp.",
    name: "Your name",
    city: "City",
    message: "Your message…",
    sign: "Send",
    waHint: "Opens WhatsApp with your note ready to send.",
    waFallback: "WhatsApp did not open? Open it here.",
    seeAll: "See all →",
    allTitle: "Guestbook",
    newestFirst: "Every note, newest first.",
    empty: "No notes yet — be the first.",
    home: "← Home",
    needFields: "Add your name and a short message.",
    tooSoon: "One note per minute, please.",
    failed: "Couldn't save that. Try again.",
    thanks: "Thanks for signing.",
  },
  footer: { title: "Let's talk", open: "Open to full-time AI / LLM engineering roles." },
  notFound: {
    title: "Page not found",
    body: "The page you're looking for doesn't exist or has been moved.",
    home: "Go home",
  },
  status: { live: "Live", prototype: "Prototype", private: "Private", archived: "Archived" },
};

const ru: Dict = {
  nav: {
    work: "Работы",
    guestbook: "Гостевая",
    about: "Обо мне",
    contact: "Контакты",
    cv: "Скачать резюме",
    menu: "Меню",
    close: "Закрыть",
  },
  hero: {
    kicker: "AI / LLM инженер · Алматы",
    line1: "Делаю ИИ-системы,",
    line2: "которые реально",
    accent: "работают.",
    lede: "Два года продакшена — RAG-пайплайны, интеграция LLM, поиск аномалий в IoT и приложения, которыми поверх этого пользуются люди. Сейчас на третьем курсе КБТУ по компьютерным наукам, открыт к работе на фултайм.",
    primary: "Смотреть работы",
    secondary: "Связаться →",
  },
  work: {
    selected: "Избранные работы",
    more: "Другие проекты",
    all: "Все работы",
    allProjects: "Все проекты →",
    filters: { all: "Все", commercial: "Коммерческие", product: "Продукты", hackathon: "Хакатоны" },
    backToWork: "← Все работы",
    stack: "Стек",
    builtWith: "Сделано на",
    year: "Год",
    status: "Статус",
    visit: "Открыть →",
    repo: "Репозиторий →",
    openLive: "Открыть сайт",
    viewCode: "Посмотреть код",
    liveAt: "Работает на",
    soon: "Разбор скоро будет.",
  },
  experience: { title: "Опыт" },
  about: { title: "Обо мне" },
  guestbook: {
    title: "Гостевая книга",
    invite: "Оставьте запись. Напишите, откуда читаете — она придёт мне в WhatsApp.",
    name: "Ваше имя",
    city: "Город",
    message: "Ваше сообщение…",
    sign: "Отправить",
    waHint: "Откроется WhatsApp с готовым сообщением.",
    waFallback: "WhatsApp не открылся? Откройте здесь.",
    seeAll: "Все записи →",
    allTitle: "Гостевая книга",
    newestFirst: "Все записи, новые сверху.",
    empty: "Записей пока нет — будьте первым.",
    home: "← На главную",
    needFields: "Добавьте имя и короткое сообщение.",
    tooSoon: "Не чаще одной записи в минуту.",
    failed: "Не удалось сохранить. Попробуйте ещё раз.",
    thanks: "Спасибо за запись.",
  },
  footer: { title: "Давайте поговорим", open: "Открыт к фултайм-работе в AI / LLM инженерии." },
  notFound: {
    title: "Страница не найдена",
    body: "Такой страницы нет или она переехала.",
    home: "На главную",
  },
  status: { live: "В работе", prototype: "Прототип", private: "Закрытый", archived: "В архиве" },
};

export const ui: Record<Locale, Dict> = { en, ru };
