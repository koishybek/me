/**
 * The career, newest first — one head per chapter.
 *
 * Facts come from the CV. Where the CV gives only a year (hackathons, the two
 * U.S. programmes) the date is year-only rather than a guessed month.
 */
import type { HeadKey } from "./heads";
import type { Localized } from "./projects";

export type YearMonth = { y: number; m?: number };

export type TimelineItem = {
  id: string;
  head: HeadKey;
  start: YearMonth;
  end: YearMonth | "now";
  /** Project slugs shown under "Related work" in the details sheet. */
  related: string[];
  copy: Localized<{
    org: string;
    note: string;
    role: string;
    summary: string;
    details: string[];
  }>;
};

export const timeline: TimelineItem[] = [
  {
    id: "freelance",
    head: "borik",
    start: { y: 2026, m: 8 },
    end: "now",
    related: [
      "qulture",
      "franchone",
      "homemax",
      "tasks-bot",
      "itkomek",
      "skillhub",
      "hr-komanda",
      "bauyrdaq",
      "bereke-auto",
      "cargoruqsat",
      "kommo-mcp",
      "dramify-bot",
      "dramify",
      "janjurek",
      "axion",
      "auction",
    ],
    copy: {
      en: {
        org: "Independent practice",
        note: "freelance / AI automation for businesses in Kazakhstan",
        role: "Independent AI Developer",
        summary:
          "AI automation, chatbots and web apps for small and mid-sized businesses in Kazakhstan. I take each one from brief to production.",
        details: [
          "Paid products delivered end to end: requirements, build, deployment and handover.",
          "Storefronts, AI assistants, internal tools and company websites.",
          "Clients come through referrals.",
        ],
      },
      ru: {
        org: "Независимая практика",
        note: "фриланс / ИИ-автоматизация для бизнеса в Казахстане",
        role: "Независимый AI-разработчик",
        summary:
          "ИИ-автоматизация, чат-боты и веб-приложения для малого и среднего бизнеса в Казахстане. Веду каждый проект от брифа до продакшена.",
        details: [
          "Платные продукты под ключ: требования, разработка, деплой и передача.",
          "Интернет-магазины, ИИ-ассистенты, внутренние инструменты и сайты компаний.",
          "Клиенты приходят по рекомендациям.",
        ],
      },
    },
  },
  {
    id: "ozen",
    head: "headphones",
    start: { y: 2026, m: 2 },
    end: { y: 2026, m: 8 },
    related: ["k0bi", "ozen"],
    copy: {
      en: {
        org: "Ozen",
        note: "AI music-generation platform / Almaty",
        role: "AI Engineer",
        summary:
          "Built the model-integration layer of a live generation pipeline — 6+ models, RAG and an LLM judge — and scaled its Kazakh and Russian text corpus 51×.",
        details: [
          "Shipped a production generation pipeline integrating 6+ models: Claude for text and style, Gemini as LLM judge and fallback, Gemma, embeddings; audio analysis with Essentia, Demucs and pyannote; Suno for the final render.",
          "Scaled the KZ/RU text corpus 51× — from 35 to 1,806 verified entries — with a fully automated pipeline: docx/TTML parsing, two-source cross-verification, 1024-dim embeddings, scheduled scraping.",
          "Co-built the backend (a monolith and two microservices) behind single-shot and best-of-N generation, RAG retrieval over the corpus and an engagement-driven feedback loop.",
          "Tuned generation quality with an automated LLM judge: ~450 end-to-end runs, ~220 re-evaluated before release.",
        ],
      },
      ru: {
        org: "Ozen",
        note: "платформа генерации музыки на ИИ / Алматы",
        role: "AI-инженер",
        summary:
          "Построил слой интеграции моделей в живом пайплайне генерации — 6+ моделей, RAG и LLM-судья — и увеличил казахско-русский текстовый корпус в 51 раз.",
        details: [
          "Запустил в продакшен пайплайн генерации на 6+ моделях: Claude для текста и стиля, Gemini как LLM-судья и фолбэк, Gemma, эмбеддинги; анализ аудио на Essentia, Demucs и pyannote; финальный рендер — Suno.",
          "Увеличил KZ/RU-корпус текстов в 51 раз — с 35 до 1 806 проверенных записей — полностью автоматическим пайплайном: разбор docx/TTML, сверка по двум источникам, эмбеддинги на 1024 измерения, скрапинг по расписанию.",
          "Вместе с командой построил бэкенд (монолит и два микросервиса) для генерации single-shot и best-of-N, RAG-поиска по корпусу и петли обратной связи по вовлечённости.",
          "Настраивал качество генерации автоматическим LLM-судьёй: ~450 сквозных прогонов, ~220 перепроверены перед релизом.",
        ],
      },
    },
  },
  {
    id: "hackathons",
    head: "laurel",
    start: { y: 2026 },
    end: { y: 2026 },
    related: [
      "viral-trend-presets",
      "agentix",
      "mentoriahub",
      "caspianpulse",
      "bahandi",
      "kompra-mcp",
      "higgsapi",
    ],
    copy: {
      en: {
        org: "Hackathons & contests",
        note: "hackathons / case championships",
        role: "Winner, Higgsfield Applications Contest",
        summary:
          "$5,000 for Viral Trend Presets — an aggregator of viral video effects on the Higgsfield API. Plus 3rd of 120 at Halyk OIY, 3rd of 300 at MentoriaHUB and 4th of 300 at the AgroHackathon.",
        details: [
          "Winner — Higgsfield Applications Contest ($5,000) with the Viral Trend Presets App.",
          "3rd of 120 teams — Halyk OIY.",
          "3rd of 300 — MentoriaHUB, a gamified Telegram Mini App for grades 8–11.",
          "4th of 300 — Kazakhstan AgroHackathon.",
        ],
      },
      ru: {
        org: "Хакатоны и конкурсы",
        note: "хакатоны / кейс-чемпионаты",
        role: "Победитель Higgsfield Applications Contest",
        summary:
          "$5 000 за Viral Trend Presets — агрегатор вирусных видеоэффектов на API Higgsfield. А ещё 3-е место из 120 на Halyk OIY, 3-е из 300 на MentoriaHUB и 4-е из 300 на AgroHackathon.",
        details: [
          "Победитель Higgsfield Applications Contest ($5 000) с приложением Viral Trend Presets.",
          "3-е место из 120 команд — Halyk OIY.",
          "3-е место из 300 — MentoriaHUB, геймифицированный Telegram Mini App для 8–11 классов.",
          "4-е место из 300 — Kazakhstan AgroHackathon.",
        ],
      },
    },
  },
  {
    id: "work-and-travel",
    head: "summer",
    start: { y: 2025 },
    end: { y: 2025 },
    related: ["swat", "alaska-offers"],
    copy: {
      en: {
        org: "Work & Travel USA",
        note: "J-1 programme / United States",
        role: "A summer of work in the U.S.",
        summary:
          "A season of full-time work in an English-only environment. It later turned into SWAT — a job catalog and earnings calculator for the next J-1 students.",
        details: [
          "J-1 Work & Travel, 2025: full-time work in an English-only environment.",
          "Together with the FLEX year, two years in the U.S. in total — and English at C1.",
          "What I saw there became SWAT: seasonal U.S. jobs and an honest net-earnings calculator.",
        ],
      },
      ru: {
        org: "Work & Travel USA",
        note: "программа J-1 / США",
        role: "Лето работы в США",
        summary:
          "Сезон полноценной работы там, где говорят только по-английски. Потом из этого вырос SWAT — каталог работы и калькулятор заработка для следующих студентов J-1.",
        details: [
          "J-1 Work & Travel, 2025: полный рабочий день в англоязычной среде.",
          "Вместе с годом по FLEX — два года в США и английский на уровне C1.",
          "Из увиденного там вырос SWAT: сезонная работа в США и честный калькулятор чистого заработка.",
        ],
      },
    },
  },
  {
    id: "iot-exponenta",
    head: "hardhat",
    start: { y: 2024, m: 10 },
    end: { y: 2026, m: 3 },
    related: ["metrix-montazh", "metrix", "iot-mcp", "iot-exponenta"],
    copy: {
      en: {
        org: "IoT-Exponenta",
        note: "industrial IoT / smart metering",
        role: "Data & Automation Engineer",
        summary:
          "Anomaly detection over 2,000,000+ telemetry records from ~15,000 smart meters — ~92% detection accuracy and ~40% less manual data checking.",
        details: [
          "Cut manual data checks by ~40% and caught faulty devices before customers did, with anomaly-detection models on streaming sensor data (~92% detection accuracy).",
          "Turned 2,000,000+ raw telemetry records from ~15,000 smart-metering devices into analysis-ready datasets with Python ETL pipelines.",
          "Reduced incident time-to-resolution by ~30% by redesigning data intake and triage: validation rules, automated flagging, prioritised queues.",
          "Saved ~10 hours a week by automating recurring processing; coordinated hardware, firmware and data work in a team of five.",
        ],
      },
      ru: {
        org: "IoT-Exponenta",
        note: "промышленный IoT / умный учёт",
        role: "Инженер по данным и автоматизации",
        summary:
          "Поиск аномалий по 2 000 000+ записей телеметрии с ~15 000 умных счётчиков — точность ~92% и на ~40% меньше ручной проверки данных.",
        details: [
          "Сократил ручную проверку данных на ~40% и находил неисправные устройства раньше клиентов — модели поиска аномалий на потоковых данных датчиков (точность ~92%).",
          "Превратил 2 000 000+ сырых записей телеметрии с ~15 000 устройств учёта в готовые к анализу датасеты на Python-ETL.",
          "Сократил время разбора инцидентов на ~30%, перестроив приём и сортировку данных: правила валидации, автоматические флаги, приоритетные очереди.",
          "Экономил ~10 часов в неделю автоматизацией рутинной обработки; координировал железо, прошивку и данные в команде из пяти человек.",
        ],
      },
    },
  },
  {
    id: "kbtu",
    head: "student",
    start: { y: 2024, m: 9 },
    end: "now",
    related: [],
    copy: {
      en: {
        org: "KBTU",
        note: "Kazakh-British Technical University / Almaty",
        role: "BSc Computer Science",
        summary:
          "Third year, graduating in 2028. Alongside it: a Junior ETL Developer certificate from TechOrda and everything else on this page.",
        details: [
          "BSc Computer Science, third year — expected 2028.",
          "Junior ETL Developer certificate, TechOrda (2026).",
          "Kazakh and Russian — native. English — C1.",
        ],
      },
      ru: {
        org: "КБТУ",
        note: "Казахстанско-Британский технический университет / Алматы",
        role: "Бакалавриат, Computer Science",
        summary:
          "Третий курс, выпуск в 2028. Параллельно — сертификат Junior ETL Developer от TechOrda и всё остальное на этой странице.",
        details: [
          "Бакалавриат Computer Science, третий курс — выпуск в 2028.",
          "Сертификат Junior ETL Developer, TechOrda (2026).",
          "Казахский и русский — родные. Английский — C1.",
        ],
      },
    },
  },
  {
    id: "flex",
    head: "cowboy",
    start: { y: 2021 },
    end: { y: 2022 },
    related: [],
    copy: {
      en: {
        org: "FLEX",
        note: "U.S. Department of State exchange / American high school",
        role: "Exchange student",
        summary:
          "A fully funded academic year at an American high school. It taught me to be independent, open-minded and comfortable in new environments.",
        details: [
          "FLEX — a fully funded U.S. Department of State exchange: a year at an American high school.",
          "The first of two stretches in the U.S.; the second was Work & Travel in 2025.",
        ],
      },
      ru: {
        org: "FLEX",
        note: "обмен Госдепартамента США / американская школа",
        role: "Студент по обмену",
        summary:
          "Полностью оплаченный учебный год в американской школе. Он научил меня самостоятельности, открытости и спокойствию в незнакомой среде.",
        details: [
          "FLEX — полностью оплаченная программа обмена Госдепартамента США: год в американской школе.",
          "Первый из двух периодов в США; второй — Work & Travel в 2025.",
        ],
      },
    },
  },
];

/** Heads on the home stage: step 0 is the introduction, then one per chapter. */
export const STAGE_HEADS: HeadKey[] = ["neutral", ...timeline.map((item) => item.head)];

/** The chapter a project belongs to, if it belongs to one. */
export const chapterFor = (slug: string) => timeline.find((t) => t.related.includes(slug));
