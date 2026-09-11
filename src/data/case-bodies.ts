/**
 * Case-study prose for /work/:slug, in both site languages.
 *
 * Kept out of src/data/projects.ts so this text ships with the case-page chunk
 * rather than riding in the bundle every visitor downloads.
 *
 * Every claim here was read out of the project's own source, README or commit
 * history, or taken from the CV for the entries with no code on this machine.
 */
import type { Localized } from "./projects";

export const caseBodies: Record<string, Localized<string[]>> = {
  qulture: {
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
  caspianpulse: {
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
  "metrix-montazh": {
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
  "iot-mcp": {
    en: [
      "Smart Metrix is the utility-metering platform behind the water meters IoT-Exponenta installs. It has a large REST API and no good way to ask it a question in plain language. This is an MCP server that puts 49 read-only tools in front of it, so Claude can answer things like which gateways went quiet this week without anyone opening the admin panel.",
      "Everything is a GET. There are no commands, no valve control, no writes — an assistant hooked up to a live metering system should not be able to change anything, and the simplest way to guarantee that is to never give it the verbs.",
      "There are two servers in the repo, and they solve the same problem in opposite ways. The Node one reads the Swagger file at startup and generates its tool schemas from it, walking the OpenAPI parameter types into Zod. The Python one is 49 hand-written functions with real signatures and Russian docstrings — more work up front, but the descriptions the model actually reads are written for the model rather than inherited from the spec. The Python server is the one I'd deploy.",
      "It's a working prototype, last touched in June. One thing I'd fix before anyone else runs it: the API token is committed in the Python file.",
    ],
    ru: [
      "Smart Metrix — платформа учёта ресурсов, на которой держатся счётчики воды, которые ставит IoT-Exponenta. У неё большой REST API и никакого нормального способа задать ему вопрос словами. Это MCP-сервер, который выставляет перед ним 49 инструментов только на чтение, чтобы Claude мог ответить, например, какие шлюзы замолчали за неделю, и никому не пришлось открывать админку.",
      "Всё — только GET. Ни команд, ни управления задвижкой, ни записи: ассистент, подключённый к живой системе учёта, не должен иметь возможности что-то изменить, и надёжнее всего это гарантируется тем, что глаголов ему просто не дают.",
      "В репозитории два сервера, и одну задачу они решают противоположными способами. Node-версия читает Swagger при старте и генерирует схемы инструментов из него, переводя типы параметров OpenAPI в Zod. Python-версия — это 49 написанных руками функций с настоящими сигнатурами и русскими докстрингами: больше работы заранее, зато описания, которые реально читает модель, написаны для модели, а не унаследованы из спеки. Деплоил бы я именно Python-версию.",
      "Это рабочий прототип, последний раз тронутый в июне. Что я бы починил до того, как его запустит кто-то ещё: токен API закоммичен прямо в Python-файле.",
    ],
  },
  proksi: {
    en: [
      "A landing page for Proksi — the idea that enterprise systems should be reachable by AI agents through MCP instead of a bespoke integration each time. The case study on the page is Smart Metrix, which is the same platform I wrote an MCP server for, so the pitch is at least one I'd already tested on myself.",
      "It's a React and Vite single-pager. The one piece of real craft in it is the hero: a Canvas 2D diagram of enterprise systems connecting through a gateway to agents, drawn by hand rather than dropped in as an illustration, with an aria-label describing the same thing for anyone who can't see it.",
      "Worth being clear about what this is: a marketing site, not a product. There's no gateway behind it and no MCP implementation in this repo. The numbers on the page — uptime, response time, connected systems — are landing copy, not measurements. It's paused; two commits, last touched in May.",
    ],
    ru: [
      "Лендинг для Proksi — идеи, что корпоративные системы должны быть доступны ИИ-агентам через MCP, а не через отдельную интеграцию каждый раз. Кейс на странице — Smart Metrix, та самая платформа, для которой я написал MCP-сервер, так что идею я хотя бы проверил на себе.",
      "Это одностраничник на React и Vite. Единственная по-настоящему сделанная вещь в нём — герой: диаграмма на Canvas 2D, где корпоративные системы соединяются через шлюз с агентами, нарисованная руками, а не вставленная картинкой, с aria-label, описывающим то же самое для тех, кто её не видит.",
      "Стоит честно сказать, что это такое: маркетинговый сайт, а не продукт. За ним нет шлюза, и в этом репозитории нет реализации MCP. Числа на странице — аптайм, время отклика, количество подключённых систем — это текст лендинга, а не замеры. Проект на паузе: два коммита, последний в мае.",
    ],
  },
  zovu: {
    en: [
      "Zovu is a reverse auction for household help in Kazakhstan. You post a job and name your own price; specialists nearby see it on a feed and a map and either take that price or counter. You pick someone, a chat opens, and the job closes when both sides confirm and rate each other.",
      "The live build has no backend at all, and that was the point. The whole thing is one Zustand store over local storage, with timers standing in for the server — live bidding, auto-completion, the lot — and the timers re-arm themselves after a reload so a demo interrupted by a refresh keeps playing. It deploys as a static PWA and it works on a phone with no account and no setup, which is what you want when you're showing it to someone rather than launching it.",
      "The store is deliberately shaped as a seam: everything a real backend would own goes through it, so replacing the simulation is a swap rather than a rewrite. Next to it there's a genuine server-side payment scaffold — fee calculation, webhook signature verification, four small test files — shipped switched off behind a demo flag.",
      "It's a pitch prototype, honestly labelled as one. The README lists what production would need: a real backend, phone auth and specialist verification, actual escrow, device geolocation, and server-side photo upload.",
    ],
    ru: [
      "Zovu — обратный аукцион бытовых услуг в Казахстане. Ты публикуешь задачу и называешь свою цену; мастера рядом видят её в ленте и на карте и либо соглашаются, либо предлагают свою. Ты выбираешь исполнителя, открывается чат, а закрывается заказ двусторонним подтверждением и взаимными оценками.",
      "У живой сборки вообще нет бэкенда, и это было сделано намеренно. Всё приложение — один стор на Zustand поверх локального хранилища, а сервер изображают таймеры: живой торг, автозавершение и прочее. Таймеры перезаводятся после перезагрузки, поэтому демо, прерванное обновлением страницы, продолжает идти. Разворачивается как статическая PWA и работает на телефоне без аккаунта и настройки — именно то, что нужно, когда ты это показываешь, а не запускаешь.",
      "Стор специально сделан как шов: всё, чем владел бы настоящий бэкенд, проходит через него, поэтому замена симуляции — это подмена, а не переписывание. Рядом лежит настоящий серверный каркас оплаты: расчёт комиссии, проверка подписи вебхука, четыре небольших теста, — и он выключен флагом демо-режима.",
      "Это питч-прототип, и он честно так и назван. В README перечислено, что нужно для продакшена: настоящий бэкенд, авторизация по телефону и верификация мастеров, реальное эскроу, геолокация устройства и серверная загрузка фотографий.",
    ],
  },
  omnify: {
    en: [
      "Omnify is a B2B platform where a business connects its own messengers and gets an assistant that answers customers, keeps the lead moving through a built-in CRM, and hands the conversation to a person when it should. Telegram and WhatsApp work; Instagram has an adapter but the connect endpoint returns 501 until Meta approves the permission, which felt more honest than pretending.",
      "FastAPI over Postgres with pgvector, and a Next.js cabinet. Every channel funnels into one inbound handler that dedupes by external id and debounces, then a queue worker runs the agent — five tools, no more: search the knowledge base, create or update a lead, hand off to a human, save a contact fact, check availability. Tenant isolation is enforced in the database with row-level security rather than in application code, because application code is where that kind of thing eventually leaks.",
      "The feature I had to rebuild is the one that tells an owner which questions their bot couldn't answer. The obvious version flags a gap when retrieval finds nothing — and measured against a real knowledge base it caught zero of five real gaps, because the reranker will happily float almost any chunk from the right domain above the threshold. Finding something and answering something are not the same event. The signal that works is structural: the agent itself calling handoff with a reason of missing information.",
      "It's a working MVP on a test stand, not a launched product. No billing yet, and WhatsApp goes through an unofficial gateway that Meta could close.",
    ],
    ru: [
      "Omnify — B2B-платформа, где бизнес подключает свои мессенджеры и получает ассистента, который отвечает клиентам, ведёт лида по встроенной CRM и передаёт диалог человеку, когда это нужно. Telegram и WhatsApp работают; у Instagram есть адаптер, но эндпоинт подключения возвращает 501, пока Meta не выдаст разрешение, — это показалось честнее, чем делать вид.",
      "FastAPI поверх Postgres с pgvector и кабинет на Next.js. Все каналы сходятся в один обработчик входящих, который дедуплицирует по внешнему id и отбивает дребезг, а дальше воркер очереди запускает агента — ровно пять инструментов: поиск по базе знаний, создание и обновление лида, передача человеку, сохранение факта о контакте, проверка доступности. Изоляция арендаторов сделана в базе через row-level security, а не в коде приложения, потому что именно из кода приложения такие вещи рано или поздно протекают.",
      "Функция, которую пришлось переделывать, — та, что показывает владельцу, на какие вопросы его бот не смог ответить. Очевидная версия отмечает пробел, когда поиск ничего не нашёл, — и на живой базе знаний она поймала ноль реальных пробелов из пяти, потому что реранкер спокойно вытаскивает выше порога почти любой кусок из нужной предметной области. «Нашлось» и «ответило» — разные события. Работающий сигнал структурный: агент сам вызывает передачу человеку с причиной «не хватает информации».",
      "Это работающий MVP на тестовом стенде, а не запущенный продукт. Биллинга пока нет, а WhatsApp идёт через неофициальный шлюз, который Meta может закрыть.",
    ],
  },
  swat: {
    en: [
      "A student sees $16 an hour, multiplies by 40 hours and 14 weeks, gets $8,960 and buys the ticket. Then housing, food, taxes, flights and the programme fee come out, and the summer ends at zero. SWAT shows that arithmetic before the student pays for anything, and arranges a second sponsor-approved job in advance so the numbers actually work.",
      "The calculation engine is a pure function with the real rules in it — overtime above 40 hours at time and a half, a housing burden ceiling, a floor on safe weekly hours below which an offer gets flagged. Tax profiles and minimum wages per destination are typed tables, not a spreadsheet someone forgot to update. Talking a student out of a bad offer is treated as a feature.",
      "Scouts submit offers through a Telegram bot with no buttons at all. A scout outside a venue sends a text or a voice note; it's transcribed, and one schema-constrained model call decides whether the message is an offer or a question and extracts the job in the same response. An admin approves before anything is published.",
      "It's a prototype, paused. The last commit is a self-audit that found and fixed two real holes — a scout could sell the same place twice, and a role could be claimed that shouldn't have been.",
    ],
    ru: [
      "Студент видит $16 в час, умножает на 40 часов и 14 недель, получает $8 960 и покупает билет. Потом из этого вычитаются жильё, еда, налоги, перелёты и взнос за программу — и лето заканчивается в ноль. SWAT показывает эту арифметику до того, как студент за что-то заплатил, и заранее находит вторую работу, одобренную спонсором, чтобы числа сошлись.",
      "Расчётный движок — чистая функция с настоящими правилами: переработка свыше 40 часов по полуторной ставке, потолок доли расходов на жильё, нижняя граница безопасных часов в неделю, ниже которой оффер помечается рискованным. Налоговые профили и минимальные ставки по штатам — типизированные таблицы, а не табличка, которую кто-то забыл обновить. Отговорить студента от плохого оффера здесь считается функцией, а не багом.",
      "Скауты подают офферы через телеграм-бота, в котором вообще нет кнопок. Скаут у заведения отправляет текст или голосовое; оно расшифровывается, и один вызов модели со схемой одновременно решает, оффер это или вопрос, и вытаскивает вакансию из того же ответа. Перед публикацией всё проходит через админа.",
      "Это прототип на паузе. Последний коммит — самоаудит, в котором нашлись и закрылись две настоящие дыры: скаут мог продать одно и то же место дважды, и можно было получить роль, которую получать не следовало.",
    ],
  },
  edustream: {
    en: [
      "EduStream is an ESG and sustainability learning platform for Kazakhstan and Central Asia. It carries one complete loop end to end: register, browse the catalogue, enrol, watch the lessons, pass each module's quiz, track progress, leave a review — plus a small admin for course editing and stats.",
      "Three deployed pieces against one versioned API: a NestJS and Prisma backend over Postgres, a React PWA for students, and a Next.js admin. Twelve models in the schema, all three parts live on Vercel.",
      "The part worth describing is progress. It isn't lessons watched — lessons and quizzes are pooled into a single unit count, so a module completes only when the video is watched and the quiz is passed. Recomputing runs as one transaction over four counts, and the completion timestamp is write-once: re-hitting 100% after someone edits a course never overwrites the date the student actually finished.",
      "The most finished of my side projects — the backend has end-to-end tests across auth, catalogue and the quiz and progress flow.",
    ],
    ru: [
      "EduStream — платформа обучения по ESG и устойчивому развитию для Казахстана и Центральной Азии. В ней целиком сделан один цикл: регистрация, каталог, запись на курс, уроки, тест после каждого модуля, прогресс, отзыв — плюс небольшая админка для редактирования курсов и статистики.",
      "Три задеплоенные части против одного версионированного API: бэкенд на NestJS и Prisma поверх Postgres, React-PWA для студентов и админка на Next.js. Двенадцать моделей в схеме, все три части живут на Vercel.",
      "Рассказывать тут стоит про прогресс. Это не «сколько уроков посмотрел»: уроки и тесты сведены в общий счёт единиц, поэтому модуль закрывается только когда и видео просмотрено, и тест сдан. Пересчёт идёт одной транзакцией по четырём счётчикам, а отметка о завершении пишется один раз: повторное попадание в 100% после того, как курс отредактировали, не затирает дату, когда студент на самом деле закончил.",
      "Самый доведённый из моих сайд-проектов — у бэкенда есть сквозные тесты на авторизацию, каталог и прохождение тестов с прогрессом.",
    ],
  },
  sololeveling: {
    en: [
      "It began as a calorie tracker with a Solo Leveling layer on top — ranks from E to S, stats, daily quests, weight gates. You photograph a meal and a vision model reads it; you can also dictate it or scan a barcode.",
      "Everything is local-first. The app is client-rendered and all the data lives in IndexedDB through Dexie — eleven tables across four schema versions — so it works without an account and your food diary never leaves the phone. The server side is five thin route handlers that exist only to keep the OpenAI key off the client.",
      "I later pivoted it to a plain tracker and pulled the RPG interface out, and the schema is now a readable archaeology of that decision: the habit and daily-quest tables are still there, along with the cached AI feed the game used, still exported from the data layer with nothing rendering them. It's paused, and the README still describes the game rather than what's there now.",
    ],
    ru: [
      "Начиналось как трекер калорий со слоем Solo Leveling сверху: ранги от E до S, характеристики, ежедневные квесты, весовые «гейты». Ты фотографируешь еду, и модель зрения её распознаёт; можно также надиктовать или отсканировать штрихкод.",
      "Всё локальное. Приложение рендерится на клиенте, все данные лежат в IndexedDB через Dexie — одиннадцать таблиц в четырёх версиях схемы, — поэтому оно работает без аккаунта, и дневник питания не уезжает с телефона. Серверная часть — пять тонких обработчиков, которые существуют только чтобы ключ OpenAI не попал на клиент.",
      "Позже я перевёл его в обычный трекер и вынул RPG-интерфейс, и схема теперь — читаемая археология этого решения: таблицы привычек и ежедневных квестов на месте, как и кэш ИИ-ленты, которую использовала игра, — всё ещё экспортируются из слоя данных, но их ничто не рисует. Проект на паузе, и README до сих пор описывает игру, а не то, что там сейчас.",
    ],
  },
  k0bi: {
    en: [
      "k0bi is the AI music-generation platform I worked on at Ozen. My part was the model-integration layer of the live generation pipeline — the seam where a request turns into text, style, audio analysis and a finished track.",
      "It runs across more than six models: Claude for text and style, Gemini as an LLM judge for quality control and as a fallback, Gemma, an embedding model, audio analysis with Essentia, Demucs and pyannote, and Suno for the final render. I also co-built the backend behind single-shot and best-of-N generation, retrieval over the corpus, and the feedback loop driven by what listeners actually engaged with.",
      "The quality work was the interesting part: tuning generation against an automated judge across roughly 450 end-to-end runs, with about 220 re-evaluated before release.",
    ],
    ru: [
      "k0bi — платформа генерации музыки, над которой я работал в Ozen. Моей частью был слой интеграции моделей в живом пайплайне генерации — тот шов, где запрос превращается в текст, стиль, аудиоанализ и готовый трек.",
      "Он работает поверх более чем шести моделей: Claude для текста и стиля, Gemini как LLM-судья для контроля качества и как запасной вариант, Gemma, эмбеддинги, аудиоанализ на Essentia, Demucs и pyannote, и Suno для финального рендера. Я также участвовал в бэкенде, на котором держатся одиночная генерация и best-of-N, поиск по корпусу и обратная связь, которую даёт реальная вовлечённость слушателей.",
      "Самым интересным была работа над качеством: настройка генерации против автоматического судьи примерно на 450 сквозных прогонах, из которых около 220 переоценивались перед релизом.",
    ],
  },
  metrix: {
    en: [
      "The field-operations side of the same water utility: areas, properties, subscribers, meters, tasks and visits, with three roles — admin, supervisor and meter reader. Django and DRF on the back, a React app on the front, with the API documented through Swagger.",
      "It's a prototype and it stalled. Worth saying plainly why, because it's the kind of thing that only shows up when you try to deploy: the frontend talks to two different backends through two unrelated clients. One points at localhost, so a deployed bundle can never reach it; the other skips Django entirely and calls the third-party metering platform directly with a token compiled into the browser bundle.",
      "Both of those need fixing before this goes anywhere, and neither is hard — one base URL from the environment, and anything holding a token moved behind the server.",
    ],
    ru: [
      "Полевая часть того же водоканала: участки, объекты, абоненты, счётчики, задания и визиты, три роли — администратор, супервайзер и контролёр. Django и DRF сзади, React спереди, API описан через Swagger.",
      "Это прототип, и он застопорился. Стоит честно сказать почему, потому что такое вылезает только при попытке задеплоить: фронтенд ходит в два разных бэкенда через два несвязанных клиента. Один смотрит на localhost, поэтому собранный бандл до него не достучится в принципе; второй обходит Django и напрямую вызывает стороннюю платформу учёта с токеном, вшитым в браузерный бандл.",
      "И то и другое нужно починить до того, как это куда-то поедет, и ничего сложного там нет: один базовый URL из окружения, и всё, что держит токен, — за сервер.",
    ],
  },
  "ai-resume": {
    en: [
      "CVGenius: answer a five-step questionnaire, pick a template and a tone, and one model call returns a structured résumé — summary, experience, education, projects, languages — which lands in an editable A4 sheet you can export to PDF.",
      "Three static files, no framework and no build step at all. The interesting decision is that there's no backend either, so the API key is the user's own: you paste your own Groq key, it's kept in local storage and sent straight from the browser. That dodges every hosting cost and means I never hold anyone's data — and the trade-off is real, since the key sits somewhere any script on the page could read it. For a free tool with no server, I'd still make the same call.",
      "A small finished prototype, not maintained.",
    ],
    ru: [
      "CVGenius: отвечаешь на анкету из пяти шагов, выбираешь шаблон и тональность, и один вызов модели возвращает структурированное резюме — о себе, опыт, образование, проекты, языки, — которое попадает в редактируемый лист A4 с экспортом в PDF.",
      "Три статических файла, без фреймворка и вообще без сборки. Интересное решение в том, что бэкенда тоже нет, поэтому ключ API — твой собственный: ты вставляешь свой ключ Groq, он лежит в локальном хранилище и уходит прямо из браузера. Это убирает любые расходы на хостинг и означает, что я не храню ничьих данных, — а плата за это вполне реальная, потому что ключ лежит там, где его может прочитать любой скрипт на странице. Для бесплатного инструмента без сервера я бы решил так же.",
      "Небольшой законченный прототип, развитие не ведётся.",
    ],
  },
  axion: {
    en: [
      "A catalogue for TAKUMA automotive filters in Kazakhstan — air, oil and cabin — for someone trying to find the right filter for their car. It's a catalogue and a request builder, not a shop: no payment, no checkout.",
      "The whole product is the search, because filter part numbers are written every possible way. Normalising strips everything that isn't a letter or a digit, so «HU 712/6 x» and «HU712/6x» collapse to the same key. Each product is indexed under every number it can be found by — the TAKUMA code, cross-references from other manufacturers, and OEM numbers — and every match carries back which number matched and whose it was, so the page can say you found this by a MANN cross-reference rather than leaving you guessing.",
      "Results come back bucketed: exact matches first, then prefix, then partial, then free text. The catalogue itself is generated from the client's own price spreadsheet into a typed module, so there's no database to keep in sync.",
    ],
    ru: [
      "Каталог автомобильных фильтров TAKUMA для Казахстана — воздушные, масляные, салонные — для человека, который ищет нужный фильтр на свою машину. Это каталог и сборщик заявки, а не магазин: ни оплаты, ни оформления заказа.",
      "Весь продукт — это поиск, потому что артикулы фильтров пишут всеми возможными способами. Нормализация выкидывает всё, что не буква и не цифра, поэтому «HU 712/6 x» и «HU712/6x» схлопываются в один ключ. Каждый товар проиндексирован по всем номерам, по которым его можно найти: код TAKUMA, кроссы других производителей, OEM-номера. Каждое совпадение возвращает, какой именно номер совпал и чей он, — чтобы страница могла сказать «найдено по кроссу MANN», а не оставлять человека гадать.",
      "Результаты приходят разложенными: сначала точные совпадения, потом по началу строки, потом частичные, потом свободный текст. Сам каталог генерируется из прайса заказчика в типизированный модуль, поэтому никакой базы, которую надо синхронизировать, нет.",
    ],
  },
  dramify: {
    en: [
      "A landing page for an animation studio that turns real personal stories into short cartoons — a wedding, a love story, a gift for someone close. Visitors arrive from Instagram and convert by opening a pre-filled WhatsApp chat, so there's no form and no backend to speak of.",
      "No framework: one HTML file, three source files, and GSAP as the only runtime dependency. The motion is built without a single scroll listener — the header's solid state comes from a one-pixel sentinel element watched by an IntersectionObserver, and every reveal is a ScrollTrigger that clears its own transforms when it finishes, so CSS hover still works afterwards. Blur effects are dropped entirely below 768px, where they cost more than they're worth.",
      "Language is picked from the browser and the dictionary rewrites text, attributes, the page title and the social meta tags together. Kazakh is declared but its dictionary is empty, so a Kazakh browser currently gets English.",
    ],
    ru: [
      "Лендинг анимационной студии, которая превращает реальные истории в короткие мультфильмы — свадьба, история любви, подарок близкому человеку. Люди приходят из Instagram и конвертируются в заранее заполненный чат в WhatsApp, поэтому ни формы, ни бэкенда тут по сути нет.",
      "Без фреймворка: один HTML-файл, три исходника и GSAP как единственная рантайм-зависимость. Анимация сделана без единого слушателя прокрутки — «залипшее» состояние шапки берётся от однопиксельного элемента-маячка под IntersectionObserver, а каждое появление блока — это ScrollTrigger, который по завершении убирает за собой трансформации, чтобы после него продолжал работать hover на CSS. Блюр полностью выключен ниже 768 пикселей, где он стоит дороже, чем даёт.",
      "Язык берётся из браузера, и словарь разом переписывает тексты, атрибуты, заголовок страницы и мета-теги для соцсетей. Казахский объявлен, но его словарь пустой, поэтому казахскому браузеру сейчас показывается английский.",
    ],
  },
  janjurek: {
    en: [
      "A memorial site for family stories and шежіре. Each person gets a page — biography, lineage, burial place with a map link, photos, documents — and the family can walk the descent tree around them.",
      "The design decision everything else follows from: kinship is stored only as edges between people, never as names. Families fill in questionnaires by hand, write names in four different orders, and mention relatives who have no page at all — match on strings and you will eventually attach a memorial to the wrong person. So the records carry free-text father, spouse and children fields for display, and every actual link is an explicit edge.",
      "That choice is where the real code lives. A couple's children are pooled into one row only when both sides have exactly one spouse edge — with a remarriage anywhere in the pair, pooling would quietly hand a child of the first marriage to the second. The kinship model is a pure module with 26 tests over it, which is the only part of the site I'd trust without looking.",
      "Working, deployed, and small: the live data is one line of род Уак. New memorials are requested over WhatsApp.",
    ],
    ru: [
      "Мемориальный сайт для семейных историй и шежіре. У каждого человека своя страница — биография, род, место захоронения со ссылкой на карту, фотографии, документы, — и вокруг неё семья может пройтись по дереву потомков.",
      "Решение, из которого следует всё остальное: родство хранится только как связи между людьми и никогда как имена. Семьи заполняют анкеты от руки, пишут имена в четырёх разных порядках и упоминают родственников, у которых вообще нет страницы; если сопоставлять по строкам, рано или поздно мемориал прилепится не к тому человеку. Поэтому в записи есть текстовые поля «отец», «супруг», «дети» для отображения, а каждая настоящая связь — это явное ребро.",
      "Именно из этого выбора растёт весь интересный код. Дети пары сводятся в одну строку только если у обеих сторон ровно по одному супружескому ребру: при повторном браке с любой стороны объединение тихо отдало бы ребёнка от первого брака второму. Модель родства — чистый модуль, покрытый 26 тестами, и это единственная часть сайта, которой я бы доверял не глядя.",
      "Работает, задеплоен и небольшой: в живых данных одна линия рода Уак. Новые мемориалы заказывают через WhatsApp.",
    ],
  },
  auction: {
    en: [
      "A real-time auction for fast sales of property and cars, built to a client's specification. A lot moves through listing and verification, then marketing and admitting participants with deposits, then bidding, and closes with a generated protocol. Bids go up in fixed 3% steps and every accepted bid resets a 50-second timer, so the end of an auction is decided by whoever is still there.",
      "The interesting part is one Redis Lua script. A bid has to check the deadline, reject a self-outbid, confirm the price the bidder saw is still the current price, increment the sequence, set the new price and deadline, extend the expiry, schedule the finisher and write to an outbox stream — and if any of that is not atomic, two bids arriving in the same millisecond can both win. Doing it in one script closes the window entirely. The price steps are integer arithmetic on purpose; 3% in floating point is not a thing you want between you and someone's money.",
      "A rejected bid comes back with the current price, the sequence and the next required price from the same script, so a client that lost a race can retry immediately instead of round-tripping to find out what it should have bid.",
      "It's in active development and not in production. A recent audit found 96 issues, three of which stop it working in a real deployment — mostly configuration baked into builds rather than anything wrong with the trading core.",
    ],
    ru: [
      "Аукцион скоростных продаж недвижимости и автомобилей, сделанный по ТЗ заказчика. Лот проходит через размещение и проверку, потом маркетинг и допуск участников с задатками, потом торги, и закрывается сгенерированным протоколом. Шаг цены фиксированный — плюс 3%, и каждая принятая ставка сбрасывает таймер на 50 секунд, поэтому финал аукциона решает тот, кто ещё не ушёл.",
      "Самое интересное — один Lua-скрипт в Redis. Ставка должна проверить дедлайн, отклонить перебивание самого себя, убедиться, что цена, которую видел участник, всё ещё текущая, увеличить счётчик, записать новую цену и дедлайн, продлить TTL, поставить задачу завершения и написать в поток исходящих. Если хоть что-то из этого неатомарно, две ставки, пришедшие в одну миллисекунду, могут победить обе. Один скрипт закрывает это окно полностью. Шаг цены считается в целых числах намеренно: 3% в плавающей точке — не то, что стоит ставить между собой и чужими деньгами.",
      "Отклонённая ставка возвращается вместе с текущей ценой, порядковым номером и следующей требуемой ценой из того же скрипта, поэтому проигравший гонку клиент может повторить сразу, а не идти за этим ещё раз на сервер.",
      "Проект в активной разработке и не в проде. Недавний аудит нашёл 96 проблем, три из которых не дают ему работать в реальном развёртывании, — в основном конфигурация, вшитая в сборку, а не что-то сломанное в торговом ядре.",
    ],
  },
  "kompra-mcp": {
    en: [
      "Kompra sells company data for due diligence in Kazakhstan. For the Kompra × AIESEC case championship I designed and prototyped an MCP server that puts their company-data services in front of an AI assistant, so a due-diligence question can be asked in plain language instead of assembled by hand from API calls.",
      "The code isn't on this machine and there's no live deployment — what exists is the design and the pitch. I'd rather say that than dress it up.",
    ],
    ru: [
      "Kompra продаёт данные о компаниях для проверки контрагентов в Казахстане. Для кейс-чемпионата Kompra × AIESEC я спроектировал и прототипировал MCP-сервер, который выставляет их сервисы данных перед ИИ-ассистентом, — чтобы вопрос по due diligence можно было задать словами, а не собирать руками из вызовов API.",
      "Кода на этой машине нет, и живого развёртывания тоже — есть проект и питч. Я лучше скажу так, чем буду это приукрашивать.",
    ],
  },
  bahandi: {
    en: [
      "Write-off control for a restaurant chain. A line employee records spoilage or breakage with a photo, a reviewer approves it, and the approved write-off goes to iiko as an act. Around that: voice dictation of the comment, an offline queue, PIN and shift login, a reviewer queue and a dashboard showing where the money is leaking.",
      "A React PWA with Supabase as the entire backend — Postgres with row-level security, storage for the photos, and five Deno edge functions. iiko is reached only through an edge function behind an interface, with a mock as the default, so nothing in the app can talk to a real accounting system by accident.",
      "The fraud gate is designed but not built, and I'd rather say that than imply otherwise. The schema is all there — photo source marked camera or gallery, a server-side timestamp with a comment saying the client isn't trusted, coordinates, a perceptual hash for spotting a reused photo, and fields for an AI match with a confidence score. Nothing in the repo writes those columns yet. The shape of the answer exists; the detection doesn't.",
      "Paused at MVP. Stages one through four are done, three remain.",
    ],
    ru: [
      "Контроль списаний для сети заведений. Линейный сотрудник фиксирует порчу или бой с фотографией, проверяющий утверждает, и утверждённое списание уходит в iiko актом. Вокруг этого: надиктовка комментария голосом, офлайн-очередь, вход по PIN и смене, очередь проверяющего и дашборд, показывающий, где течёт.",
      "React-PWA, где весь бэкенд — Supabase: Postgres с row-level security, хранилище для фотографий и пять edge-функций на Deno. В iiko приложение ходит только через edge-функцию за интерфейсом, причём по умолчанию подставлен мок, — чтобы ничто в приложении не могло случайно заговорить с настоящей учётной системой.",
      "Антифрод спроектирован, но не реализован, и я лучше скажу это прямо. Схема готова целиком: источник фотографии — камера или галерея, серверная отметка времени с комментарием, что клиенту не доверяем, координаты, перцептивный хеш для отлова переиспользованных фото и поля для совпадения по ИИ с оценкой уверенности. Но в репозитории пока ничто эти колонки не заполняет. Форма ответа есть, самой детекции нет.",
      "На паузе на стадии MVP. Этапы с первого по четвёртый сделаны, три остались.",
    ],
  },
  mentoriahub: {
    en: [
      "A Telegram Mini App for Kazakhstani students in grades 8 to 11 preparing for university: a catalogue of scholarships and contests, short courses with quizzes, a coin economy you can bet on your own lessons, quiz duels against other students, a leaderboard, and a shareable passport card. Built for a hackathon, where it placed 3rd out of 300 teams.",
      "Deliberately build-free — React and Babel straight from a CDN, five JSX files loaded as script tags, no bundler and no install step. For a two-day hackathon that removes an entire category of problems: nothing to break in a build, and anyone can open the file and see the app.",
      "The one place I didn't cut corners was the small Node server behind it. It keeps the OpenAI key server-side and validates Telegram's initData properly — rebuild the data-check string, derive the secret as an HMAC of the bot token, compare in constant time, and reject anything older than a day. That's the bit people skip in prototypes, and it's the bit that decides whether anyone can impersonate a student.",
    ],
    ru: [
      "Telegram Mini App для казахстанских школьников 8–11 классов, которые готовятся к поступлению: каталог стипендий и конкурсов, короткие курсы с тестами, монетная экономика, которую можно ставить на собственные уроки, дуэли по квизам с другими учениками, лидерборд и карточка-паспорт, которой можно поделиться. Сделано на хакатоне, где заняло 3-е место из 300 команд.",
      "Намеренно без сборки — React и Babel прямо с CDN, пять JSX-файлов, подключённых тегами script, ни бандлера, ни установки. На двухдневном хакатоне это убирает целый класс проблем: в сборке нечему ломаться, и любой может открыть файл и увидеть приложение.",
      "Единственное место, где я не срезал углы, — небольшой Node-сервер за ним. Он держит ключ OpenAI на стороне сервера и правильно проверяет initData от Telegram: собрать строку проверки, вывести секрет как HMAC от токена бота, сравнить за константное время и отклонить всё старше суток. Обычно именно это в прототипах и пропускают, и именно от этого зависит, сможет ли кто-то выдать себя за другого ученика.",
    ],
  },
  "viral-trend-presets": {
    en: [
      "An aggregator of viral video effects built on the Higgsfield API — the trending looks people chase, collected in one place and applied without hunting for settings. It won the Higgsfield Applications Contest and its $5,000 prize.",
      "The source isn't on this machine, so there's no code walkthrough to give. The prize is the part I can point at.",
    ],
    ru: [
      "Агрегатор вирусных видеоэффектов на API Higgsfield — те самые трендовые приёмы, за которыми все гоняются, собранные в одном месте и применяемые без поиска настроек. Работа выиграла Higgsfield Applications Contest и приз в $5 000.",
      "Исходников на этой машине нет, поэтому разбора кода не будет. Приз — то, на что я могу сослаться.",
    ],
  },
  "iot-exponenta": {
    en: [
      "I spent a year and a half at IoT-Exponenta as a data and automation engineer, working on industrial IoT and smart metering.",
      "The main piece was anomaly detection over streaming sensor data — catching faulty devices before they turned into customer-facing failures, at around 92% detection accuracy, which cut manual data checking by roughly 40%. Feeding it meant turning over 2,000,000 raw telemetry records from about 15,000 metering devices into analysis-ready datasets with Python ETL.",
      "The rest was the unglamorous work that makes the first part possible: redesigning how data came in and got triaged — validation rules, automated flagging, prioritised queues — which took about 30% off incident resolution time, and automating recurring processing that had been eating around ten hours a week. I coordinated across hardware, firmware and data in a team of five.",
    ],
    ru: [
      "Полтора года я работал в IoT-Exponenta инженером по данным и автоматизации — промышленный IoT и умный учёт ресурсов.",
      "Основной частью было обнаружение аномалий в потоковых данных с датчиков: поймать неисправное устройство раньше, чем оно превратится в отказ, видимый клиенту. Точность детекции около 92%, ручных проверок данных стало примерно на 40% меньше. Чтобы это кормить, нужно было превратить больше 2 000 000 сырых записей телеметрии примерно с 15 000 приборов учёта в пригодные для анализа датасеты через ETL на Python.",
      "Остальное — неблагодарная работа, которая делает возможной первую: я переделал приём и разбор данных — правила валидации, автоматическая пометка, приоритизированные очереди, — и время до устранения инцидента сократилось примерно на 30%, а автоматизация повторяющейся обработки вернула около десяти часов в неделю. Координировал работу по железу, прошивке и данным в команде из пяти человек.",
    ],
  },
  ozen: {
    en: [
      "Ozen is where I worked as an AI engineer from February to August 2026, on a live music-generation product. I built the model-integration layer: more than six models in one pipeline, retrieval over the corpus, and an LLM judge doing quality control before anything shipped.",
      "The piece I'm proudest of is the corpus. It started at 35 verified entries and ended at 1,806 — 51 times larger — through a pipeline that did the work instead of people: parsing documents and subtitle files, cross-verifying every entry against two independent sources, embedding it, and scraping on a schedule without supervision.",
      "I also co-built the backend behind it — a monolith and two services — powering single-shot and best-of-N generation and an engagement-driven feedback loop.",
    ],
    ru: [
      "В Ozen я работал ИИ-инженером с февраля по август 2026 года над живым продуктом генерации музыки. Я построил слой интеграции моделей: больше шести моделей в одном пайплайне, поиск по корпусу и LLM-судья, который контролировал качество до того, как что-то уходило в релиз.",
      "Больше всего горжусь корпусом. Он начинался с 35 проверенных записей и вырос до 1 806 — в 51 раз — за счёт пайплайна, который делал работу вместо людей: разбор документов и файлов субтитров, перекрёстная проверка каждой записи по двум независимым источникам, эмбеддинги и скрейпинг по расписанию без присмотра.",
      "Я также участвовал в разработке бэкенда под этим — монолит и два сервиса, — на котором работают одиночная генерация, best-of-N и обратная связь по вовлечённости.",
    ],
  },
};
