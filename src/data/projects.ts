/** Copy that exists in both site languages. */
export type Localized<T> = { en: T; ru: T };

export type Project = {
  slug: string;
  name: string;
  oneLiner: string;
  year: string;
  stack: string[];
  status: "live" | "prototype" | "private" | "archived";
  category: "commercial" | "product" | "hackathon" | "employment";
  url?: string;
  repo?: string;
  imageUrl?: string;
  metric?: string;
  gallery?: string[];
  body?: Localized<string[]>;
};

export const projects: Project[] = [
  {
    imageUrl: "/shots/qulture.jpg",
    gallery: ["/shots/qulture-mobile.jpg"],
    slug: "qulture",
    name: "QULTURE",
    oneLiner:
      "E-commerce for an Astana clothing brand with an AI product consultant. Next.js, Prisma, OpenAI.",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Prisma", "OpenAI"],
    status: "live",
    category: "commercial",
    url: "https://qulture.koishybek-o.workers.dev/",
    repo: "https://github.com/koishybek/qulture",
    body: {
      en: [
        "QULTURE is a clothing brand in Astana. They needed a storefront that could sell in Russian, Kazakh and English without handing a cut and their design language to a shop platform. I built the whole thing — catalogue, cart, checkout with a map pin for the delivery address, and the public offer for the real registered business behind it.",
        "It's Next.js 15 running as a Cloudflare Worker through OpenNext. There's no database: the catalogue is a typed module, and orders go into Workers KV. Language comes from the browser's Accept-Language header and is decided on the server, so you get your own language on the first paint and there's no switcher to hunt for.",
        "Prices are recomputed on the server, always. The browser never sends one — the order endpoint accepts a product slug, a format and a quantity, rejects anything that isn't in the live catalogue, and works out every line and the total itself. It costs almost nothing to build and it makes tampering with the cart pointless.",
        "The harder problem was the AI consultant. The brand hadn't launched, so there was no fabric composition, no size chart, no delivery dates — exactly the questions a clothing buyer asks, and exactly the ones a language model will happily invent. So it gets one hand-written knowledge base as its only permitted source of facts, plus an explicit list of things it must never answer. Anything on that list gets a fixed sentence — I don't have verified information on that — and an offer to pass the question to a person. The pricing part of that knowledge base is generated from the same module the storefront renders, so the assistant and the page can't quote different numbers at the same customer.",
        "One thing I didn't expect: the official OpenAI SDK doesn't run on Cloudflare Workers. With Node compatibility on, it decides it's in Node and routes through node:http, which the Workers runtime refuses. I replaced it with a small wrapper over native fetch. The site is live, and 24 tests cover the order schema, the catalogue and the locale routing.",
      ],
      ru: [
        "QULTURE — одежный бренд из Астаны. Им нужна была витрина, которая продаёт на русском, казахском и английском, не отдавая процент и собственный язык дизайна какой-нибудь платформе. Я собрал всё целиком: каталог, корзину, оформление заказа с выбором точки доставки на карте и публичную оферту реального ИП, который за этим стоит.",
        "Это Next.js 15, который живёт на Cloudflare Workers через OpenNext. Базы данных нет: каталог — типизированный модуль, заказы уходят в Workers KV. Язык определяется на сервере по заголовку Accept-Language, поэтому нужный язык виден с первой отрисовки и переключатель искать не надо.",
        "Цена всегда пересчитывается на сервере. Браузер её вообще не отправляет — эндпоинт заказа принимает только слаг товара, формат и количество, отклоняет всё, чего нет в живом каталоге, и сам считает каждую строку и итог. Стоит это почти ничего, а подмену корзины делает бессмысленной.",
        "Сложнее было с ИИ-консультантом. Бренд ещё не запустился: не было ни состава ткани, ни размерной сетки, ни сроков доставки — то есть ровно тех вопросов, которые задаёт покупатель одежды, и ровно тех, которые языковая модель с удовольствием придумает. Поэтому у консультанта есть одна написанная руками база знаний как единственный разрешённый источник фактов и явный список того, о чём отвечать нельзя. На всё из этого списка идёт заготовленная фраза — «У меня нет подтверждённой информации по этому вопросу» — и предложение передать вопрос команде. Блок с ценами в этой базе генерируется из того же модуля, из которого рисуется витрина, так что консультант и страница физически не могут назвать одному клиенту разные числа.",
        "Чего я не ожидал: официальный OpenAI SDK не работает на Cloudflare Workers. При включённой Node-совместимости он решает, что находится в Node, и идёт через node:http, а воркер это отклоняет. Я заменил его тонкой обёрткой над обычным fetch. Сайт живой, 24 теста закрывают схему заказа, каталог и разбор локали.",
      ],
    },
  },
  {
    imageUrl: "/shots/caspianpulse.jpg",
    gallery: ["/shots/caspianpulse-mobile.jpg"],
    slug: "caspianpulse",
    name: "CaspianPulse GIS",
    oneLiner:
      "Satellite oil-spill detection on the Caspian Sea using Sentinel-1 radar, with drift forecast and inspection-ready reports.",
    year: "2026",
    stack: ["Python", "Sentinel-1", "GIS"],
    status: "live",
    category: "hackathon",
    url: "https://cas-pulse.vercel.app/",
    repo: "https://github.com/koishybek/CasPulse",
    body: {
      en: [
        "Built for the Caspian Hackathon in Aktau. The person I had in mind is the duty operator at the Mangystau ecology department: a dark patch shows up on a radar image, and they have to decide whether it's oil and then produce a document somebody can actually act on. The tool covers that whole distance — from a satellite scene to a signed act.",
        "The detection runs in Google Earth Engine over Sentinel-1 VV backscatter: a median filter to knock down speckle, a sea mask, an Otsu threshold to separate dark objects from open water, then vectorise everything above a minimum area and measure it. The dashboard itself is a static React and MapLibre app with no backend, so it keeps working on a laptop in a room with bad wifi.",
        "I refused to call the classifier something it isn't. It's a weighted score over contrast, shape complexity, homogeneity and edge gradient, not a trained model, and the interface says so on three different screens. What makes it defensible is the wind gate: radar can't see slicks in wind below about 3 m/s or above 13, so confidence is multiplied down outside that band. Every feature's contribution is shown, so the operator can look at the number and disagree with it.",
        "The part I'm happiest with is the drift forecast — a 24-hour Lagrangian particle model, 500 particles, wind plus current plus a random-walk diffusion term, running in a Web Worker so the map never freezes. It's seeded from a hash of the incident id, which matters more than it sounds: a forecast printed inside an official-looking document cannot quietly change between two clicks. A test asserts two runs come out bit for bit identical.",
        "The output is a literal A4 sheet at /report/:id that prints straight to PDF — parameters, weather, the drift result with the model's own parameters and seed printed next to it, a map, the method, a signature line. It was a hackathon, and it was a day of work: the demo runs on a synthetic dataset built to the same shape the Earth Engine scripts export, and the app says so — a DEMO DATA badge on every screen and a stamp on the act itself. The pipeline is written for real scenes; it hasn't been pointed at one yet.",
      ],
      ru: [
        "Сделано для Caspian Hackathon в Актау. Человек, о котором я думал, — оперативный дежурный Департамента экологии по Мангистауской области: на радарном снимке появляется тёмное пятно, и надо решить, нефть это или нет, а потом выдать документ, с которым можно что-то делать. Инструмент проходит всю эту дистанцию — от снимка со спутника до подписанного акта.",
        "Детекция считается в Google Earth Engine по обратному рассеянию Sentinel-1 в поляризации VV: медианный фильтр против спекл-шума, маска моря, порог Оцу, чтобы отделить тёмные объекты от открытой воды, затем векторизация всего, что крупнее минимальной площади, и замеры. Сам дашборд — статическое React-приложение на MapLibre без бэкенда, поэтому оно продолжает работать на ноутбуке в комнате с плохим вайфаем.",
        "Я принципиально не стал называть классификатор тем, чем он не является. Это взвешенная оценка по контрасту, сложности формы, однородности и градиенту края, а не обученная модель, и интерфейс говорит об этом на трёх разных экранах. Защищаемым его делает ветровой гейт: радар не видит плёнку при ветре слабее примерно 3 м/с и сильнее 13, поэтому за пределами этого коридора уверенность умножается вниз. Вклад каждого признака показан отдельно — оператор видит число и может с ним не согласиться.",
        "Больше всего мне нравится прогноз дрейфа: лагранжева модель на 24 часа, 500 частиц, ветер плюс течение плюс диффузия случайным блужданием, всё считается в Web Worker, чтобы карта не подвисала. Генератор случайных чисел засеян хешем от идентификатора инцидента, и это важнее, чем кажется: прогноз, напечатанный внутри официального документа, не имеет права тихо меняться между двумя кликами. Тест проверяет, что два прогона совпадают побитово.",
        "На выходе — настоящий лист A4 по адресу /report/:id, который печатается прямо в PDF: параметры, погода, результат дрейфа с выписанными рядом параметрами модели и сидом, карта, методика, строка для подписи. Это был хакатон и один день работы: демо крутится на синтетическом датасете, собранном в той же форме, в которой выгружают скрипты Earth Engine, и приложение об этом честно говорит — плашка «ДЕМО-ДАННЫЕ» на каждом экране и штамп на самом акте. Пайплайн написан под реальные снимки, но на реальный снимок его ещё не наводили.",
      ],
    },
  },
  {
    imageUrl: "/shots/metrix-montazh.jpg",
    gallery: ["/shots/metrix-montazh-mobile.jpg"],
    slug: "metrix-montazh",
    name: "Metrix Montazh",
    oneLiner:
      "Offline-first app that lets field installers file work-completion acts with no signal, syncing when back online.",
    year: "2026",
    stack: ["React", "TypeScript", "PWA"],
    status: "live",
    category: "commercial",
    url: "https://metrix-montazh.vercel.app/",
    repo: "https://github.com/koishybek/metrix-montazh",
    metric: "Paid delivery, used daily by installer crews",
    body: {
      en: [
        "IoT-Exponenta installs water meters across Kazakhstan. When an installer puts one in, it has to be registered in the Smart Metrix admin — the modem, the meter model, the address, the consumer, the first reading. The catch is where that work happens: basements, utility rooms, new-build floors with no coverage. The existing way through was a desktop admin panel, which is not a thing you use standing on a ladder.",
        "So it's a phone-first React PWA with no backend of its own — it talks straight to the Smart Metrix REST API. Anything unfinished is a draft, anything finished but unsent goes into a queue, and both live in local storage keyed per account so two installers sharing a phone don't see each other's work.",
        "The queue flushes when the app opens, when the browser fires an online event, and once a minute in the background. Whatever fails stays queued and goes again next time. The reference dictionaries behind the form — 224 meter models, 111 installation places, 228 object types — are cached for 24 hours, so the form is usable the instant it opens instead of waiting on three round trips.",
        "I should be straight about the limit: it is not fully offline. You find the modem by scanning or typing its serial, and that search goes to the API, so the queue rescues an installer who loses signal partway through a form, not one who arrives with none at all. Caching the device list would close that gap and it's the next thing I'd do.",
        "Most of the work wasn't the UI. The API had no usable documentation, so I reverse-engineered the contract from a captured production request and wrote it down as a spec before touching anything — then built per-region scoping on top, so an installer assigned to one city only sees that city's equipment. It's a paid delivery and installer crews use it daily.",
      ],
      ru: [
        "IoT-Exponenta ставит счётчики воды по всему Казахстану. Когда монтажник ставит счётчик, его нужно завести в админку Smart Metrix — модем, модель счётчика, адрес, потребитель, первое показание. Загвоздка в том, где это происходит: подвалы, техэтажи, новостройки без связи. До этого путь был один — десктопная админка, а ею не пользуются стоя на стремянке.",
        "Поэтому это React-PWA под телефон и без собственного бэкенда — приложение ходит напрямую в REST API Smart Metrix. Всё недозаполненное становится черновиком, всё заполненное, но не ушедшее, попадает в очередь отправки; и то и другое лежит в локальном хранилище с ключом по аккаунту, чтобы два монтажника с одного телефона не видели работу друг друга.",
        "Очередь разгружается при открытии приложения, по событию online от браузера и раз в минуту в фоне. Что не ушло — остаётся в очереди и уходит со следующей попытки. Справочники, на которых держится форма (224 модели счётчиков, 111 мест установки, 228 типов объектов), кэшируются на сутки, поэтому форма готова к работе сразу, а не после трёх запросов.",
        "Честно про ограничение: полностью офлайн это не работает. Модем находится по серийному номеру — сканированием или вводом, — а этот поиск идёт в API. То есть очередь спасает монтажника, который потерял связь посреди формы, а не того, кто пришёл вообще без связи. Закрывается это кэшем списка устройств, и это следующее, что я бы сделал.",
        "Основная работа была не в интерфейсе. У API не было пригодной документации, поэтому я восстановил контракт по перехваченному боевому запросу и сначала записал его как спецификацию, а уже потом что-то трогал. Поверх этого появилось разделение по регионам: монтажник, закреплённый за одним городом, видит только его оборудование. Это платная поставка, и бригады монтажников пользуются ей каждый день.",
      ],
    },
  },
  {
    slug: "iot-mcp",
    name: "Smart Metrix MCP Server",
    oneLiner:
      "MCP server exposing an IoT smart-metering platform to AI agents — device status and telemetry in natural language.",
    year: "2026",
    stack: ["Python", "MCP"],
    status: "live",
    category: "commercial",
    repo: "https://github.com/koishybek/iot-mcp",
    metric: "150+ users",
  },
  {
    imageUrl: "/shots/proksi.jpg",
    gallery: ["/shots/proksi-mobile.jpg"],
    slug: "proksi",
    name: "Proksi",
    oneLiner: "AI-ready infrastructure for enterprise systems through the Model Context Protocol.",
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
    year: "2026",
    stack: ["PWA", "NestJS", "PostgreSQL"],
    status: "prototype",
    category: "product",
    url: "https://zovu.pages.dev/",
  },
  {
    imageUrl: "/shots/omnify.jpg",
    slug: "omnify",
    name: "Omnify",
    oneLiner:
      "AI sales agent for WhatsApp, Telegram and Instagram with a knowledge base, CRM and operator inbox.",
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
    year: "2026",
    stack: ["TypeScript", "PWA"],
    status: "prototype",
    category: "product",
    url: "https://sololeveling-amber.vercel.app/",
  },
  {
    imageUrl: "/shots/k0bi.jpg",
    gallery: ["/shots/k0bi-mobile.jpg"],
    slug: "k0bi",
    name: "k0bi",
    oneLiner: "Built at Ozen, an AI music-generation platform.",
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
    year: "2026",
    stack: ["TypeScript", "IoT"],
    status: "live",
    category: "commercial",
    url: "https://metrix-eight-beta.vercel.app/",
  },
  {
    imageUrl: "/shots/ai-resume.jpg",
    gallery: ["/shots/ai-resume-mobile.jpg"],
    slug: "ai-resume",
    name: "AI Resume Maker",
    oneLiner: "Generates tailored résumés with AI.",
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
    year: "2026",
    stack: ["TypeScript"],
    status: "live",
    category: "commercial",
    url: "https://axion-group-umber.vercel.app/",
  },
  {
    imageUrl: "/shots/dramify.jpg",
    gallery: ["/shots/dramify-mobile.jpg"],
    slug: "dramify",
    name: "Dramify",
    oneLiner: "Studio website.",
    year: "2026",
    stack: ["Web"],
    status: "live",
    category: "commercial",
    url: "https://www.dramifystudio.com/",
  },
  {
    imageUrl: "/shots/janjurek.jpg",
    gallery: ["/shots/janjurek-mobile.jpg"],
    slug: "janjurek",
    name: "janjurek",
    oneLiner: "Memorial site for family stories.",
    year: "2026",
    stack: ["Web"],
    status: "live",
    category: "commercial",
    url: "https://janjurek.kz/",
  },
  {
    slug: "auction",
    name: "Auction",
    oneLiner:
      "Real-estate and car auction — price steps of +3%, every bid resets a 50-second timer.",
    year: "2026",
    stack: ["TypeScript"],
    status: "private",
    category: "commercial",
  },
  {
    slug: "kompra-mcp",
    name: "MCP Server for Kompra Group",
    oneLiner: "Company-data MCP for due-diligence queries — Kompra × AIESEC case championship.",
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
    year: "2026",
    stack: ["Python", "RAG", "LLM-as-judge"],
    status: "archived",
    category: "employment",
  },
];

export const featuredSlugs = ["qulture", "caspianpulse", "metrix-montazh"] as const;

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
