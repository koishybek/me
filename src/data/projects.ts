import type { Locale } from "@/lib/locale";

/** Copy that exists in all three site languages. */
export type Localized<T> = { en: T; ru: T; kk: T };

export type Project = {
  slug: string;
  name: string;
  oneLiner: string;
  /** Russian rendering of oneLiner. The English string above is the source of truth. */
  oneLinerRu?: string;
  /** Kazakh rendering of oneLiner. */
  oneLinerKk?: string;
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
    oneLinerKk:
      "Астаналық киім брендінің интернет-дүкені, тауарлар бойынша ЖИ-кеңесшісі бар. Next.js, Cloudflare Workers, OpenAI.",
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
    oneLinerKk:
      "Каспий теңізіндегі мұнай төгілуін Sentinel-1 радары арқылы спутниктен анықтау, дрейф болжамы және тексеруге дайын есептер.",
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
    oneLinerKk:
      "Офлайн режимде жұмыс істейтін қосымша: монтажшылар орындалған жұмыс актілерін байланыс жоқ жерде толтырады, желі қайта пайда болғанда деректер синхрондалады.",
    year: "2026",
    stack: ["React", "TypeScript", "PWA"],
    status: "live",
    category: "commercial",
    url: "https://metrix-montazh.vercel.app/",
    repo: "https://github.com/koishybek/metrix-montazh",
    metric: "Paid delivery, used daily by installer crews",
  },
  {
    imageUrl: "/shots/iot-mcp.jpg",
    slug: "iot-mcp",
    name: "Smart Metrix MCP Server",
    oneLiner:
      "MCP server exposing an IoT smart-metering platform to AI agents — device status and telemetry in natural language.",
    oneLinerRu:
      "MCP-сервер, открывающий IoT-платформу учёта ресурсов для ИИ-агентов — состояние приборов и телеметрия обычными словами.",
    oneLinerKk:
      "Ресурстарды есепке алатын IoT-платформаны ЖИ-агенттерге ашатын MCP-сервер — құрылғылардың күйі мен телеметриясы қарапайым тілмен.",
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
    oneLinerKk:
      "Model Context Protocol арқылы корпоративтік жүйелерді ЖИ-ге дайын ететін инфрақұрылым.",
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
    oneLinerKk:
      "Қазақстандағы тұрмыстық қызметтердің C2C-маркетплейсі — эскроу әмиян, RU/KZ, 50+ жастағы аудиторияға арналған интерфейс.",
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
    oneLinerKk:
      "WhatsApp, Telegram және Instagram үшін ЖИ сату агенті, білім базасы, CRM және операторға арналған инбоксы бар.",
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
    oneLinerKk:
      "Орталық Азиядан келетін J-1 студенттеріне арналған АҚШ-тағы маусымдық жұмыс каталогы және таза табыс калькуляторы.",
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
    oneLinerKk: "ESG және тұрақты даму бойынша оқыту платформасы.",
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
    oneLinerKk: "RPG стиліндегі прогрессиясы бар ЖИ калория трекері, mobile-first PWA.",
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
    oneLinerKk: "Ozen-де жасалды — ЖИ арқылы музыка генерациялайтын платформа.",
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
    oneLinerKk: "Ақылды су есептегіштерінің күйін бақылау.",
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
    oneLinerKk: "ЖИ көмегімен нақты вакансияға бейімделген түйіндеме жасайды.",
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
    oneLinerKk: "Корпоративтік сайт.",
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
    oneLinerKk: "Студия сайты.",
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
    oneLinerKk: "Отбасы тарихтарына арналған мемориалдық сайт.",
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
    oneLinerKk:
      "Жылжымайтын мүлік пен автокөлік аукционы — баға қадамы +3%, әр ставка 50 секундтық таймерді қайта бастайды.",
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
    oneLinerKk:
      "Контрагенттерді тексеру сұраныстарына арналған компаниялар деректері бар MCP — Kompra × AIESEC кейс-чемпионаты.",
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
    oneLinerKk:
      "Қоғамдық тамақтануда есептен шығаруды бақылайтын PWA, iiko интеграциясы мен антифроды бар: фототіркеу, уақыт белгілері, перцептивті хештер, ЖИ-көру.",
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
    oneLinerKk:
      "8–11 сыныптарға арналған геймификацияланған EdTech, Telegram Mini App түрінде — 300 команданың ішінде 3-орын.",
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
    oneLinerKk:
      "Higgsfield API негізіндегі вирустық видеоэффектілер агрегаторы — Higgsfield Applications Contest жеңімпазы ($5 000).",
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
    oneLinerKk:
      "~15 000 құрылғыдан келген 2 000 000+ телеметрия жазбасынан аномалия іздеу · дәлдік ~92% · қолмен тексеру −40%.",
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
    oneLinerKk:
      "Музыка генерациялайтын продакшн-пайплайндағы модельдерді интеграциялау қабаты · 6+ модель · корпус 51 есе ұлғайды.",
    year: "2026",
    stack: ["Python", "RAG", "LLM-as-judge"],
    status: "archived",
    category: "employment",
  },
  {
    imageUrl: "/shots/franchone.jpg",
    gallery: ["/shots/franchone-mobile.jpg"],
    slug: "franchone",
    name: "FRANCHONE ERP",
    oneLiner:
      "ERP for a franchise company: an AI sales agent in Telegram and WhatsApp, a deals board, a knowledge base and social-media analytics.",
    oneLinerRu:
      "ERP франчайзинговой компании: ИИ-агент продаж в Telegram и WhatsApp, доска сделок, база знаний и аналитика соцсетей.",
    oneLinerKk:
      "Франчайзинг компаниясына арналған ERP: Telegram мен WhatsApp-тағы ЖИ сату агенті, мәмілелер тақтасы, білім базасы және әлеуметтік желілер аналитикасы.",
    year: "2026",
    stack: ["React", "Convex", "Telegram", "LLM"],
    status: "live",
    category: "commercial",
  },
  {
    imageUrl: "/shots/homemax.jpg",
    gallery: ["/shots/homemax-mobile.jpg"],
    slug: "homemax",
    name: "Home Max Service",
    oneLiner:
      "CRM for a home-services company: requests from calls, OLX, WhatsApp and Telegram become orders, and masters take them from a live feed.",
    oneLinerRu:
      "CRM сервиса бытовых услуг: заявки из звонков, OLX, WhatsApp и Telegram становятся заказами, а мастера берут их из живой ленты.",
    oneLinerKk:
      "Тұрмыстық қызмет көрсететін компанияға арналған CRM: қоңыраулардан, OLX, WhatsApp және Telegram-нан келген өтінімдер тапсырысқа айналады, ал шеберлер оларды жанды лентадан алады.",
    year: "2026",
    stack: ["React", "Convex", "Telegram", "Whisper"],
    status: "live",
    category: "commercial",
    repo: "https://github.com/koishybek/crm",
  },
  {
    imageUrl: "/shots/tasks-bot.jpg",
    slug: "tasks-bot",
    name: "Staff Tasks Bot",
    oneLiner:
      "Telegram bot that runs a team's tasks: deadlines, photo reports, review and return, overdue alerts, daily summaries and a live Google Sheet.",
    oneLinerRu:
      "Telegram-бот для задач команды: сроки, фотоотчёты, проверка и возврат, просрочки, сводки утром и вечером и живая Google Таблица.",
    oneLinerKk:
      "Команданың тапсырмаларын жүргізетін Telegram-бот: мерзімдер, фотоесептер, тексеру және қайтару, мерзімі өткені туралы ескертулер, күнделікті жиынтықтар және жанды Google Sheets кестесі.",
    year: "2026",
    stack: ["Convex", "Telegram Bot API", "Google Sheets"],
    status: "live",
    category: "commercial",
  },
  {
    imageUrl: "/shots/itkomek.jpg",
    gallery: ["/shots/itkomek-mobile.jpg"],
    slug: "itkomek",
    name: "IT Komek",
    oneLiner:
      "Site of my development studio with an AI concept generator: describe a product by voice or text and see its interface in half a minute.",
    oneLinerRu:
      "Сайт моей студии разработки с ИИ-генератором концептов: опишите продукт голосом или текстом — через полминуты увидите его интерфейс.",
    oneLinerKk:
      "ЖИ-концепт генераторы бар әзірлеу студиямның сайты: өнімді дауыспен немесе мәтінмен сипаттаңыз — жарты минутта оның интерфейсін көресіз.",
    year: "2026",
    stack: ["React", "Cloudflare Workers", "Convex", "GPT-Image"],
    status: "live",
    category: "product",
    url: "https://itkomek.koishybek-o.workers.dev/",
  },
  {
    imageUrl: "/shots/skillhub.jpg",
    gallery: ["/shots/skillhub-mobile.jpg"],
    slug: "skillhub",
    name: "SkillHub LMS",
    oneLiner:
      "Online-learning platform with student, teacher and admin cabinets: courses, homework, certificates, payments and live classes over WebRTC.",
    oneLinerRu:
      "Платформа онлайн-обучения с кабинетами ученика, преподавателя и админа: курсы, домашки, сертификаты, оплаты и живые эфиры на WebRTC.",
    oneLinerKk:
      "Оқушы, оқытушы және әкімші кабинеттері бар онлайн оқыту платформасы: курстар, үй тапсырмалары, сертификаттар, төлемдер және WebRTC арқылы тікелей эфирлер.",
    year: "2026",
    stack: ["React", "Convex", "WebRTC"],
    status: "prototype",
    category: "commercial",
    url: "https://skillhub-lms.koishybek-o.workers.dev/",
  },
  {
    imageUrl: "/shots/agentix.jpg",
    slug: "agentix",
    name: "Agentix",
    oneLiner:
      "AI salesperson in WhatsApp for small businesses, with an owner's cabinet — built for the zhezHACK pitch.",
    oneLinerRu:
      "ИИ-продавец в WhatsApp для малого бизнеса с кабинетом владельца — сделан к питчу zhezHACK.",
    oneLinerKk:
      "Шағын бизнеске арналған WhatsApp-тағы ЖИ-сатушы, иесінің кабинеті бар — zhezHACK питчіне жасалған.",
    year: "2026",
    stack: ["React", "Convex", "WhatsApp Cloud API", "Astro"],
    status: "prototype",
    category: "hackathon",
    url: "https://agentix-kz.koishybek-o.workers.dev/",
  },
  {
    imageUrl: "/shots/bauyrdaq.jpg",
    slug: "bauyrdaq",
    name: "Bauyrdaq Menu",
    oneLiner:
      "QR menu for a Kazakh fast-food cafe, in Kazakh and Russian, with an admin panel for prices and photos.",
    oneLinerRu: "QR-меню казахского фастфуда на казахском и русском, с админкой для цен и фото.",
    oneLinerKk:
      "Қазақ фастфуд кафесіне арналған QR-мәзір, қазақ және орыс тілдерінде, бағалар мен фотоларға арналған әкімші панелі бар.",
    year: "2026",
    stack: ["React", "Cloudflare Workers", "D1"],
    status: "live",
    category: "commercial",
    url: "https://bauyrdaq-menu-magic.vercel.app/",
  },
  {
    imageUrl: "/shots/hr-komanda.jpg",
    slug: "hr-komanda",
    name: "«Команда» HR Platform",
    oneLiner:
      "HR platform from hiring to onboarding: vacancies, tests, interviews, offers and a candidate's own cabinet, in Russian and Kazakh.",
    oneLinerRu:
      "HR-платформа от найма до адаптации: вакансии, тесты, собеседования, офферы и кабинет кандидата, на русском и казахском.",
    oneLinerKk:
      "Жалдаудан бейімделуге дейінгі HR-платформа: вакансиялар, тесттер, сұхбаттар, офферлер және кандидаттың жеке кабинеті, орыс және қазақ тілдерінде.",
    year: "2026",
    stack: ["React", "Convex"],
    status: "prototype",
    category: "commercial",
    url: "https://hr-komanda.koishybek-o.workers.dev/",
  },
  {
    slug: "skillora",
    name: "Skillora LMS",
    oneLiner:
      "EdTech MVP with HLS lessons, homework, PDF certificates and a live class between browser tabs.",
    oneLinerRu:
      "EdTech-MVP с HLS-уроками, домашками, PDF-сертификатами и живым эфиром между вкладками браузера.",
    oneLinerKk:
      "HLS-сабақтары, үй тапсырмалары, PDF-сертификаттары және браузер қойындылары арасындағы тікелей эфирі бар EdTech MVP.",
    year: "2026",
    stack: ["React", "WebRTC", "HLS"],
    status: "prototype",
    category: "commercial",
    url: "https://skillora-web.koishybek-o.workers.dev/",
  },
  {
    imageUrl: "/shots/karman-mobile.jpg",
    slug: "karman",
    name: "Karman AI",
    oneLiner:
      "Money tracker you talk to: say what you spent and it files it, counts a daily budget and keeps the data on the phone.",
    oneLinerRu:
      "Учёт денег голосом: говоришь, на что потратил, — он раскладывает по категориям, считает дневной бюджет и хранит всё на телефоне.",
    oneLinerKk:
      "Дауыспен сөйлесетін қаржы есебі: неге жұмсағаныңды айтасың — ол санаттарға бөледі, күндік бюджетті есептейді және деректерді телефонда сақтайды.",
    year: "2026",
    stack: ["React", "PWA", "Cloudflare Workers", "Whisper"],
    status: "live",
    category: "product",
    url: "https://karman-ai.koishybek-o.workers.dev/",
  },
  {
    slug: "life-secretary",
    name: "AI Secretary",
    oneLiner:
      "Personal Telegram secretary: voice, text and photos become tasks, events and notes, with a morning plan and Google Calendar.",
    oneLinerRu:
      "Личный секретарь в Telegram: голос, текст и фото превращаются в задачи, события и заметки, с утренним планом и Google Календарём.",
    oneLinerKk:
      "Telegram-дағы жеке хатшы: дауыс, мәтін және фото тапсырмаларға, оқиғалар мен жазбаларға айналады, таңғы жоспар және Google Calendar бар.",
    year: "2026",
    stack: ["Cloudflare Workers", "Durable Objects", "Groq"],
    status: "live",
    category: "product",
  },
  {
    slug: "alaska-offers",
    name: "Alaska Offers",
    oneLiner:
      "CRM that finds employers in Alaska, enriches them with AI and sends personal emails to land summer jobs for J-1 students.",
    oneLinerRu:
      "CRM, которая находит работодателей на Аляске, обогащает их ИИ и рассылает личные письма, чтобы найти летнюю работу студентам J-1.",
    oneLinerKk:
      "Аляскадағы жұмыс берушілерді тауып, оларды ЖИ арқылы деректермен толықтыратын және J-1 студенттеріне жазғы жұмыс табу үшін жеке хаттар жіберетін CRM.",
    year: "2026",
    stack: ["React", "Convex", "Google Places", "Groq"],
    status: "live",
    category: "product",
  },
  {
    slug: "cargoruqsat",
    name: "CarGoRuqsat Bot",
    oneLiner:
      "Bot that watches free slots for trucks at the Kazakhstan–China border crossings and books the earliest date.",
    oneLinerRu:
      "Бот, который следит за свободными местами для грузовиков на погранпереходах Казахстан–Китай и бронирует самую раннюю дату.",
    oneLinerKk:
      "Қазақстан–Қытай шекара өткелдерінде жүк көліктеріне арналған бос орындарды бақылап, ең ерте күнге брондайтын бот.",
    year: "2026",
    stack: ["Python", "Playwright"],
    status: "prototype",
    category: "commercial",
  },
  {
    imageUrl: "/shots/focus-bali.jpg",
    slug: "focus-bali",
    name: "FOCUS Bali VIP Tour",
    oneLiner: "Kazakh-language landing page for a nine-day VIP tour to Bali.",
    oneLinerRu: "Лендинг на казахском для девятидневного VIP-тура на Бали.",
    oneLinerKk: "Балиге тоғыз күндік VIP-турға арналған қазақ тіліндегі лендинг.",
    year: "2026",
    stack: ["React", "TypeScript", "Vite"],
    status: "live",
    category: "commercial",
    url: "https://focus-bali-vip-tour.vercel.app/",
  },
  {
    slug: "kerege",
    name: "KEREGE",
    oneLiner:
      "Site for a decorative wall-panel showroom in Shymkent and Almaty: catalogue, route and WhatsApp instead of a cart.",
    oneLinerRu:
      "Сайт шоурума декоративных стеновых панелей в Шымкенте и Алматы: каталог, маршрут и WhatsApp вместо корзины.",
    oneLinerKk:
      "Шымкент пен Алматыдағы декоративті қабырға панельдері шоурумының сайты: каталог, бағыт және себеттің орнына WhatsApp.",
    year: "2026",
    stack: ["React", "TanStack Start"],
    status: "live",
    category: "commercial",
  },
  {
    imageUrl: "/shots/tenderai.jpg",
    slug: "tenderai",
    name: "TenderAI",
    oneLiner:
      "Interface of a tender platform for Kazakhstan: a kanban of lots, AI analysis of each tender, estimates and suppliers.",
    oneLinerRu:
      "Интерфейс тендерной платформы для Казахстана: канбан лотов, ИИ-анализ каждого тендера, сметы и поставщики.",
    oneLinerKk:
      "Қазақстанға арналған тендер платформасының интерфейсі: лоттар канбаны, әр тендерді ЖИ арқылы талдау, сметалар және жеткізушілер.",
    year: "2026",
    stack: ["Next.js", "TypeScript", "dnd-kit"],
    status: "prototype",
    category: "product",
    url: "https://tenderai-phi.vercel.app/",
  },
  {
    slug: "bereke-auto",
    name: "Bereke Auto CRM",
    oneLiner:
      "Took over a fleet-rental CRM after its developer disappeared: traced why Kaspi invoices went to the wrong drivers and stopped altogether.",
    oneLinerRu:
      "Подхватил CRM автопарка после исчезнувшего разработчика: нашёл, почему счета Kaspi уходили не тем водителям и потом перестали уходить вовсе.",
    oneLinerKk:
      "Әзірлеушісі жоғалып кеткен автопарк CRM-ін қолға алдым: Kaspi шоттары неге басқа жүргізушілерге кетіп, кейін мүлде кетпей қалғанын анықтадым.",
    year: "2026",
    stack: ["FastAPI", "React", "Kaspi Pay"],
    status: "private",
    category: "commercial",
  },
  {
    imageUrl: "/shots/story-shorts.jpg",
    slug: "story-shorts",
    name: "Story Shorts",
    oneLiner:
      "Pipeline that writes, voices and renders vertical story videos: Claude writes the scenes, edge-tts reads them, Remotion renders.",
    oneLinerRu:
      "Конвейер вертикальных видео-историй: Claude пишет сцены, edge-tts озвучивает, Remotion рендерит.",
    oneLinerKk:
      "Тік бейне-әңгімелер конвейері: сахналарды Claude жазады, edge-tts дыбыстайды, Remotion рендерлейді.",
    year: "2026",
    stack: ["Remotion", "TypeScript", "ffmpeg"],
    status: "prototype",
    category: "product",
  },
  {
    slug: "kommo-mcp",
    name: "Kommo CRM MCP Server",
    oneLiner:
      "MCP server that lets AI assistants work with Kommo CRM — 23 tools for leads, contacts, tasks and notes, local and on Cloudflare.",
    oneLinerRu:
      "MCP-сервер, через который ИИ-ассистенты работают с Kommo CRM, — 23 инструмента для сделок, контактов, задач и заметок, локально и на Cloudflare.",
    oneLinerKk:
      "ЖИ-ассистенттер Kommo CRM-мен жұмыс істейтін MCP-сервер — мәмілелер, контактілер, тапсырмалар мен жазбаларға арналған 23 құрал, жергілікті және Cloudflare-де.",
    year: "2026",
    stack: ["TypeScript", "MCP", "Cloudflare Workers"],
    status: "live",
    category: "commercial",
  },
  {
    slug: "dramify-bot",
    name: "Dramify Screenwriter Bot",
    oneLiner:
      "Bot that collects a couple's love story in Telegram and turns it into a frame-by-frame brief for an animated film, straight into the CRM deal.",
    oneLinerRu:
      "Бот собирает историю любви пары в Telegram и превращает её в покадровое ТЗ для анимационного ролика — прямо в сделку CRM.",
    oneLinerKk:
      "Бот жұптың махаббат хикаясын Telegram-да жинап, оны анимациялық бейнеге арналған кадр-кадрлық ТТ-ға айналдырады — тікелей CRM мәмілесіне.",
    year: "2026",
    stack: ["Cloudflare Workers", "Durable Objects", "Groq", "Kommo"],
    status: "live",
    category: "commercial",
  },
  {
    slug: "topbir",
    name: "TopBir.tech",
    oneLiner:
      "Pay-to-rank leaderboard: companies pay through Stripe to stand higher, every overtake costs a dollar more.",
    oneLinerRu:
      "Лидерборд «плати и поднимайся»: компании платят через Stripe, чтобы стоять выше, каждый обгон — на доллар дороже.",
    oneLinerKk:
      "«Төле де, жоғарыла» лидерборды: компаниялар жоғары тұру үшін Stripe арқылы төлейді, әр озу бір долларға қымбатырақ.",
    year: "2026",
    stack: ["Next.js", "Supabase", "Stripe"],
    status: "prototype",
    category: "product",
  },
  {
    slug: "higgsapi",
    name: "Higgsapi Video Editor",
    oneLiner:
      "UX/UI of an AI video editor for the Higgsfield contest: AI edits and an Original ↔ Variation comparison slider.",
    oneLinerRu:
      "UX/UI ИИ-видеоредактора для конкурса Higgsfield: ИИ-правки и шторка сравнения «оригинал ↔ вариант».",
    oneLinerKk:
      "Higgsfield конкурсына арналған ЖИ-бейнередактордың UX/UI-ы: ЖИ түзетулері және «түпнұсқа ↔ нұсқа» салыстыру жүгірткісі.",
    year: "2026",
    stack: ["SolidJS", "Tailwind", "Electron"],
    status: "prototype",
    category: "hackathon",
  },
  {
    slug: "threads-botty",
    name: "threads-botty",
    oneLiner:
      "Dependency-free Node CLI for the Threads API: posting, replies and token refresh from the terminal.",
    oneLinerRu:
      "Node CLI без зависимостей для API Threads: посты, ответы и продление токена из терминала.",
    oneLinerKk:
      "Threads API-ға арналған тәуелділіксіз Node CLI: терминалдан пост жариялау, жауап беру және токенді жаңарту.",
    year: "2026",
    stack: ["Node.js", "Threads API"],
    status: "live",
    category: "product",
  },
  {
    slug: "jobfinder",
    name: "jobfinder",
    oneLiner:
      "Personal pipeline that finds fully remote jobs open to Kazakhstan, enriches and scores them against my CV.",
    oneLinerRu:
      "Личный конвейер, который находит полностью удалённые вакансии, открытые для Казахстана, и оценивает их по моему резюме.",
    oneLinerKk:
      "Қазақстаннан қолжетімді толық қашықтағы вакансияларды тауып, байытып, менің түйіндемеме қарай бағалайтын жеке конвейер.",
    year: "2026",
    stack: ["Python", "SQLite", "Gemini"],
    status: "prototype",
    category: "product",
  },
];

/** The seven shown as large cards on the home page, in this order. */
export const FEATURED = [
  "qulture",
  "franchone",
  "homemax",
  "tasks-bot",
  "itkomek",
  "skillhub",
  "iot-mcp",
] as const;

export const featuredProjects = FEATURED.map((slug) => projects.find((p) => p.slug === slug)!);
export const moreProjects = projects.filter(
  (p) => !(FEATURED as readonly string[]).includes(p.slug),
);

export const FILTERS = ["all", "commercial", "product", "hackathon"] as const;
export type Filter = (typeof FILTERS)[number];

export const filterProjects = (list: Project[], filter: Filter) =>
  filter === "all" ? list : list.filter((p) => p.category === filter);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** The one-liner in the reader's language, falling back to the English source. */
export const oneLinerFor = (p: Project, locale: Locale) =>
  locale === "ru"
    ? (p.oneLinerRu ?? p.oneLiner)
    : locale === "kk"
      ? (p.oneLinerKk ?? p.oneLinerRu ?? p.oneLiner)
      : p.oneLiner;

/** The readable part of a url: no scheme, no "www.", no trailing slash. */
export const displayHost = (url: string) =>
  url
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "");
