/** Copy that exists in both site languages. */
export type Localized<T> = { en: T; ru: T };

export type Project = {
  slug: string;
  name: string;
  oneLiner: string;
  /** Russian rendering of oneLiner. The English string above is the source of truth. */
  oneLinerRu?: string;
  year: string;
  stack: string[];
  status: "live" | "prototype" | "private" | "archived";
  category: "commercial" | "product" | "hackathon" | "employment";
  url?: string;
  repo?: string;
  imageUrl?: string;
  metric?: string;
  gallery?: string[];
};

export const projects: Project[] = [
  {
    imageUrl: "/shots/qulture.jpg",
    gallery: ["/shots/qulture-mobile.jpg"],
    slug: "qulture",
    name: "QULTURE",
    oneLiner:
      "E-commerce for an Astana clothing brand with an AI product consultant. Next.js, Cloudflare Workers, OpenAI.",
    oneLinerRu:
      "Интернет-магазин одежного бренда из Астаны с ИИ-консультантом по товарам. Next.js, Cloudflare Workers, OpenAI.",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Cloudflare Workers", "OpenAI"],
    status: "live",
    category: "commercial",
    url: "https://qulture.koishybek-o.workers.dev/",
    repo: "https://github.com/koishybek/qulture",
  },
  {
    imageUrl: "/shots/caspianpulse.jpg",
    gallery: ["/shots/caspianpulse-mobile.jpg"],
    slug: "caspianpulse",
    name: "CaspianPulse GIS",
    oneLiner:
      "Satellite oil-spill detection on the Caspian Sea using Sentinel-1 radar, with drift forecast and inspection-ready reports.",
    oneLinerRu:
      "Спутниковое обнаружение нефтяных разливов на Каспии по радару Sentinel-1, с прогнозом дрейфа и готовым актом для проверки.",
    year: "2026",
    stack: ["TypeScript", "MapLibre", "Earth Engine", "Sentinel-1"],
    status: "live",
    category: "hackathon",
    url: "https://cas-pulse.vercel.app/",
    repo: "https://github.com/koishybek/CasPulse",
  },
  {
    imageUrl: "/shots/metrix-montazh.jpg",
    gallery: ["/shots/metrix-montazh-mobile.jpg"],
    slug: "metrix-montazh",
    name: "Metrix Montazh",
    oneLiner:
      "Offline-first app that lets field installers file work-completion acts with no signal, syncing when back online.",
    oneLinerRu:
      "Приложение для монтажников: акты выполненных работ заполняются без связи и уходят на сервер, когда связь появляется.",
    year: "2026",
    stack: ["React", "TypeScript", "PWA"],
    status: "live",
    category: "commercial",
    url: "https://metrix-montazh.vercel.app/",
    repo: "https://github.com/koishybek/metrix-montazh",
    metric: "Paid delivery, used daily by installer crews",
  },
  {
    slug: "iot-mcp",
    name: "Smart Metrix MCP Server",
    oneLiner:
      "MCP server exposing an IoT smart-metering platform to AI agents — device status and telemetry in natural language.",
    oneLinerRu:
      "MCP-сервер, открывающий IoT-платформу учёта ресурсов для ИИ-агентов — состояние приборов и телеметрия обычными словами.",
    year: "2026",
    stack: ["Python", "MCP"],
    status: "live",
    category: "commercial",
    repo: "https://github.com/koishybek/iot-mcp",
    metric: "49 tools over the Smart Metrix API",
  },
  {
    imageUrl: "/shots/proksi.jpg",
    gallery: ["/shots/proksi-mobile.jpg"],
    slug: "proksi",
    name: "Proksi",
    oneLiner: "AI-ready infrastructure for enterprise systems through the Model Context Protocol.",
    oneLinerRu:
      "Инфраструктура, которая делает корпоративные системы доступными для ИИ через Model Context Protocol.",
    year: "2026",
    stack: ["TypeScript", "MCP"],
    status: "live",
    category: "product",
    url: "https://proksi.dev/",
  },
  {
    imageUrl: "/shots/zovu.jpg",
    gallery: ["/shots/zovu-mobile.jpg"],
    slug: "zovu",
    name: "Zovu",
    oneLiner:
      "C2C marketplace for local services in Kazakhstan — escrow wallet, RU/KZ, designed for a 50+ audience.",
    oneLinerRu:
      "C2C-маркетплейс бытовых услуг в Казахстане — кошелёк с эскроу, RU/KZ, интерфейс с расчётом на аудиторию 50+.",
    year: "2026",
    stack: ["PWA", "NestJS", "PostgreSQL"],
    status: "prototype",
    category: "product",
    url: "https://zovu.pages.dev/",
    repo: "https://github.com/koishybek/zovulast",
  },
  {
    imageUrl: "/shots/omnify.jpg",
    slug: "omnify",
    name: "Omnify",
    oneLiner:
      "AI sales agent for WhatsApp, Telegram and Instagram with a knowledge base, CRM and operator inbox.",
    oneLinerRu:
      "ИИ-агент продаж для WhatsApp, Telegram и Instagram с базой знаний, CRM и инбоксом для оператора.",
    year: "2026",
    stack: ["Python", "LLM agents"],
    status: "prototype",
    category: "product",
    repo: "https://github.com/koishybek/Omnify",
  },
  {
    imageUrl: "/shots/swat.jpg",
    gallery: ["/shots/swat-mobile.jpg"],
    slug: "swat",
    name: "SWAT",
    oneLiner:
      "Seasonal US job catalog and net-earnings calculator for J-1 students from Central Asia.",
    oneLinerRu:
      "Каталог сезонной работы в США и калькулятор чистого заработка для студентов J-1 из Центральной Азии.",
    year: "2026",
    stack: ["TypeScript", "Telegram Bot API"],
    status: "live",
    category: "product",
    url: "https://swat-rho-five.vercel.app/",
    repo: "https://github.com/koishybek/swat",
  },
  {
    imageUrl: "/shots/edustream.jpg",
    gallery: ["/shots/edustream-mobile.jpg"],
    slug: "edustream",
    name: "EduStream",
    oneLiner: "ESG and sustainability education platform.",
    oneLinerRu: "Платформа обучения по ESG и устойчивому развитию.",
    year: "2026",
    stack: ["TypeScript", "React"],
    status: "prototype",
    category: "product",
    url: "https://mobile-three-tau.vercel.app/onboarding",
    repo: "https://github.com/koishybek/edustream",
  },
  {
    imageUrl: "/shots/sololeveling.jpg",
    gallery: ["/shots/sololeveling-mobile.jpg"],
    slug: "sololeveling",
    name: "Sololeveling",
    oneLiner: "AI calorie tracker with RPG-style progression, mobile-first PWA.",
    oneLinerRu: "ИИ-трекер калорий с прогрессией в духе RPG, mobile-first PWA.",
    year: "2026",
    stack: ["TypeScript", "PWA"],
    status: "prototype",
    category: "product",
    url: "https://sololeveling-amber.vercel.app/",
    repo: "https://github.com/koishybek/sololeveling",
  },
  {
    imageUrl: "/shots/k0bi.jpg",
    gallery: ["/shots/k0bi-mobile.jpg"],
    slug: "k0bi",
    name: "k0bi",
    oneLiner: "Built at Ozen, an AI music-generation platform.",
    oneLinerRu: "Сделано в Ozen — платформа генерации музыки на ИИ.",
    year: "2026",
    stack: ["Python", "LLM"],
    status: "live",
    category: "employment",
    url: "https://k0bi.aaiff.ai/",
  },
  {
    imageUrl: "/shots/metrix.jpg",
    gallery: ["/shots/metrix-mobile.jpg"],
    slug: "metrix",
    name: "Metrix",
    oneLiner: "Status monitoring for smart water meters.",
    oneLinerRu: "Мониторинг состояния умных счётчиков воды.",
    year: "2026",
    stack: ["TypeScript", "IoT"],
    status: "live",
    category: "commercial",
    url: "https://metrix-eight-beta.vercel.app/",
    repo: "https://github.com/koishybek/metrix",
  },
  {
    imageUrl: "/shots/ai-resume.jpg",
    gallery: ["/shots/ai-resume-mobile.jpg"],
    slug: "ai-resume",
    name: "AI Resume Maker",
    oneLiner: "Generates tailored résumés with AI.",
    oneLinerRu: "Генерирует резюме под конкретную вакансию с помощью ИИ.",
    year: "2026",
    stack: ["TypeScript"],
    status: "prototype",
    category: "product",
    url: "https://ai-resume-rho-roan.vercel.app/",
    repo: "https://github.com/koishybek/AI-resume",
  },
  {
    imageUrl: "/shots/axion.jpg",
    gallery: ["/shots/axion-mobile.jpg"],
    slug: "axion",
    name: "AxionGroup × takuma.kz",
    oneLiner: "Corporate website.",
    oneLinerRu: "Корпоративный сайт.",
    year: "2026",
    stack: ["TypeScript"],
    status: "live",
    category: "commercial",
    url: "https://axion-group-umber.vercel.app/",
    repo: "https://github.com/koishybek/AxionGroup",
  },
  {
    imageUrl: "/shots/dramify.jpg",
    gallery: ["/shots/dramify-mobile.jpg"],
    slug: "dramify",
    name: "Dramify",
    oneLiner: "Studio website.",
    oneLinerRu: "Сайт студии.",
    year: "2026",
    stack: ["Web"],
    status: "live",
    category: "commercial",
    url: "https://www.dramifystudio.com/",
    repo: "https://github.com/koishybek/Dramify",
  },
  {
    imageUrl: "/shots/janjurek.jpg",
    gallery: ["/shots/janjurek-mobile.jpg"],
    slug: "janjurek",
    name: "janjurek",
    oneLiner: "Memorial site for family stories.",
    oneLinerRu: "Мемориальный сайт для семейных историй.",
    year: "2026",
    stack: ["Web"],
    status: "live",
    category: "commercial",
    url: "https://janjurek.kz/",
    repo: "https://github.com/koishybek/janjurek",
  },
  {
    slug: "auction",
    name: "Auction",
    oneLiner:
      "Real-estate and car auction — price steps of +3%, every bid resets a 50-second timer.",
    oneLinerRu:
      "Аукцион недвижимости и автомобилей — шаг цены +3%, каждая ставка сбрасывает 50-секундный таймер.",
    year: "2026",
    stack: ["TypeScript"],
    status: "private",
    category: "commercial",
    repo: "https://github.com/koishybek/auction",
  },
  {
    slug: "kompra-mcp",
    name: "MCP Server for Kompra Group",
    oneLiner: "Company-data MCP for due-diligence queries — Kompra × AIESEC case championship.",
    oneLinerRu:
      "MCP с данными о компаниях для проверки контрагентов — кейс-чемпионат Kompra × AIESEC.",
    year: "2026",
    stack: ["Python", "MCP"],
    status: "prototype",
    category: "hackathon",
  },
  {
    imageUrl: "/shots/bahandi.jpg",
    gallery: ["/shots/bahandi-mobile.jpg"],
    slug: "bahandi",
    name: "Bahandi",
    oneLiner:
      "QSR write-off PWA with iiko integration and a fraud gate: photo capture, timestamps, perceptual hashing, AI vision.",
    oneLinerRu:
      "PWA контроля списаний в общепите с интеграцией iiko и антифродом: фотофиксация, метки времени, перцептивные хеши, ИИ-зрение.",
    year: "2026",
    stack: ["Supabase", "React"],
    status: "prototype",
    category: "hackathon",
  },
  {
    imageUrl: "/shots/mentoriahub.jpg",
    gallery: ["/shots/mentoriahub-mobile.jpg"],
    slug: "mentoriahub",
    name: "MentoriaHUB",
    oneLiner: "Gamified EdTech for grades 8–11 as a Telegram Mini App — 3rd of 300 teams.",
    oneLinerRu:
      "Геймифицированный EdTech для 8–11 классов как Telegram Mini App — 3-е место из 300 команд.",
    year: "2026",
    stack: ["TypeScript"],
    status: "prototype",
    category: "hackathon",
  },
  {
    slug: "viral-trend-presets",
    name: "Viral Trend Presets App",
    oneLiner:
      "Aggregator of viral video effects on the Higgsfield API — Winner, Higgsfield Applications Contest ($5,000).",
    oneLinerRu:
      "Агрегатор вирусных видеоэффектов на API Higgsfield — победитель Higgsfield Applications Contest ($5 000).",
    year: "2026",
    stack: ["Higgsfield API"],
    status: "prototype",
    category: "hackathon",
  },
  {
    slug: "iot-exponenta",
    name: "IoT-Exponenta",
    oneLiner:
      "Anomaly detection over 2,000,000+ telemetry records from ~15,000 devices · ~92% accuracy · −40% manual QA.",
    oneLinerRu:
      "Поиск аномалий по 2 000 000+ записей телеметрии с ~15 000 устройств · точность ~92% · −40% ручной проверки.",
    year: "2024–2026",
    stack: ["Python", "ETL"],
    status: "archived",
    category: "employment",
  },
  {
    slug: "ozen",
    name: "Ozen",
    oneLiner:
      "Model-integration layer for a production music-generation pipeline · 6+ models · corpus scaled 51×.",
    oneLinerRu:
      "Слой интеграции моделей в продакшен-пайплайне генерации музыки · 6+ моделей · корпус вырос в 51 раз.",
    year: "2026",
    stack: ["Python", "RAG", "LLM-as-judge"],
    status: "archived",
    category: "employment",
  },
];

export const FILTERS = ["all", "commercial", "product", "hackathon"] as const;
export type Filter = (typeof FILTERS)[number];

export const filterProjects = (list: Project[], filter: Filter) =>
  filter === "all" ? list : list.filter((p) => p.category === filter);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** The one-liner in the reader's language, falling back to the English source. */
export const oneLinerFor = (p: Project, locale: "en" | "ru") =>
  locale === "ru" ? (p.oneLinerRu ?? p.oneLiner) : p.oneLiner;

/** The readable part of a url: no scheme, no "www.", no trailing slash. */
export const displayHost = (url: string) =>
  url
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "");
