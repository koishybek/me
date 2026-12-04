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
    kk: [
      "QULTURE — Астанадағы киім бренді. Оларға орыс, қазақ және ағылшын тілдерінде сата алатын, әрі сауда платформасына не үлесін, не өз дизайн тілін бермейтін витрина керек болды. Мен бәрін толық өзім жасадым: каталог, себет, жеткізу мекенжайын картадан белгілейтін тапсырыс рәсімдеу және оның артында тұрған нақты тіркелген бизнестің жария офертасы.",
      "Бұл OpenNext арқылы Cloudflare Worker ретінде жұмыс істейтін Next.js 15. Дерекқор жоқ: каталог — типтелген модуль, ал тапсырыстар Workers KV-ға түседі. Тіл браузердің Accept-Language тақырыбы бойынша серверде анықталады, сондықтан бет алғашқы көрсетілгенде-ақ өз тіліңде ашылады, ауыстырғышты іздеудің қажеті жоқ.",
      "Бағалар әрдайым серверде қайта есептеледі. Браузер бағаны ешқашан жібермейді — тапсырыс эндпоинті тек тауардың слагын, форматын және санын қабылдайды, тірі каталогта жоқтың бәрін қабылдамай тастайды және әр жолды да, жалпы соманы да өзі есептейді. Мұны жасау іс жүзінде ештеңе тұрмайды, ал себетті бұрмалауды мағынасыз етеді.",
      "Ең қиыны ЖИ-кеңесші болды. Бренд әлі іске қосылмаған еді, сондықтан мата құрамы да, өлшем кестесі де, жеткізу мерзімдері де жоқ болатын — киім сатып алушы дәл осы сұрақтарды қояды, ал тілдік модель дәл осыларды қуана-қуана ойдан шығарады. Сол себепті оған фактілердің жалғыз рұқсат етілген көзі ретінде қолмен жазылған бір білім қоры берілді, сонымен қатар ешқашан жауап бермеуге тиіс тақырыптардың нақты тізімі бар. Осы тізімдегі кез келген сұраққа алдын ала дайындалған бір сөйлем қайтарылады — «Бұл туралы менде расталған ақпарат жоқ» — және сұрақты адамға жіберу ұсынылады. Білім қорының баға бөлігі витрина көрсететін модульдің өзінен генерацияланады, сондықтан ассистент пен бет бір клиентке әртүрлі сандар айта алмайды.",
      "Күтпеген бір жайт: ресми OpenAI SDK Cloudflare Workers-та жұмыс істемейді. Node үйлесімділігі қосулы болса, ол өзін Node ішінде тұрмын деп шешеді де, node:http арқылы жүреді, ал Workers орындау ортасы оны қабылдамайды. Мен оны кәдімгі fetch үстіндегі шағын орауышпен алмастырдым. Сайт іске қосылған, ал 24 тест тапсырыс схемасын, каталогты және локаль маршрутизациясын қамтиды.",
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
    kk: [
      "Ақтаудағы Caspian Hackathon үшін жасалды. Мен ойлаған адам — Маңғыстау облысы экология департаментінің кезекші операторы: радар суретінде қара дақ пайда болады, ол мұның мұнай екенін не емесін шешіп, содан кейін нақты әрекет етуге болатын құжат шығаруы керек. Құрал осы жолдың бәрін қамтиды — спутник суретінен қол қойылған актіге дейін.",
      "Анықтау Google Earth Engine-де Sentinel-1 VV кері шашырауы бойынша жүреді: спекл-шуды басатын медианалық сүзгі, теңіз маскасы, қара объектілерді ашық судан ажырататын Оцу шегі, содан кейін ең аз ауданнан үлкеннің бәрін векторлау және өлшеу. Дашбордтың өзі — бэкендсіз статикалық React және MapLibre қосымшасы, сондықтан ол вайфайы нашар бөлмедегі ноутбукте де жұмыс істей береді.",
      "Классификаторды ол емес нәрсе деп атаудан бас тарттым. Бұл — оқытылған модель емес, контраст, пішін күрделілігі, біртектілік және шет градиенті бойынша салмақталған баға, интерфейс мұны үш түрлі экранда айтады. Оны негіздеуге болатын ететін нәрсе — жел сүзгісі: жел шамамен 3 м/с-тан әлсіз немесе 13-тен күшті болса, радар мұнай дағын көрмейді, сондықтан осы аралықтан тыс сенімділік көбейткішпен төмендетіледі. Әр белгінің үлесі көрсетіледі, сондықтан оператор санды көріп, онымен келіспей алады.",
      "Маған ең ұнайтыны — дрейф болжамы: 24 сағаттық лагранждық бөлшектер моделі, 500 бөлшек, жел плюс ағыс плюс кездейсоқ кезбе диффузиясы, бәрі Web Worker-да есептеледі, сондықтан карта ешқашан қатып қалмайды. Кездейсоқ сандар генераторы инцидент идентификаторының хешінен бастапқы мән алады, және бұл көрінгеннен маңыздырақ: ресми құжатқа ұқсайтын қағазда басылған болжам екі басудың арасында үнсіз өзгеріп кетпеуі керек. Тест екі іске қосудың нәтижесі бит-битіне дейін бірдей екенін тексереді.",
      "Нәтижесі — /report/:id мекенжайындағы нағыз A4 парағы, ол бірден PDF-ке басылады: параметрлер, ауа райы, дрейф нәтижесі және қасында жазылған модельдің өз параметрлері мен seed мәні, карта, әдістеме, қол қоятын жол. Бұл хакатон еді, бір күндік жұмыс: демо Earth Engine скрипттері экспорттайтын пішінмен бірдей құрастырылған синтетикалық деректер жиынында жұмыс істейді, және қосымша мұны ашық айтады — әр экранда «DEMO DATA» белгісі, актінің өзінде мөр бар. Пайплайн нақты суреттерге арналып жазылған, бірақ әзірге нақты суретке қолданылған жоқ.",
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
    kk: [
      "IoT-Exponenta бүкіл Қазақстан бойынша су есептегіштерін орнатады. Монтажшы есептегішті орнатқанда, оны Smart Metrix әкімші панеліне тіркеу керек — модем, есептегіш моделі, мекенжай, тұтынушы, алғашқы көрсеткіш. Қиындығы — бұл жұмыстың қайда жүретінінде: жертөлелер, техникалық бөлмелер, байланыс жоқ жаңа үйлердің қабаттары. Бұған дейінгі жол — десктопқа арналған әкімші панелі еді, ал оны баспалдақ үстінде тұрып пайдалана алмайсың.",
      "Сондықтан бұл — телефонға арналған, өз бэкенді жоқ React PWA: ол Smart Metrix REST API-імен тікелей байланысады. Аяқталмағанның бәрі қаралама болып қалады, толтырылған бірақ жіберілмегеннің бәрі кезекке түседі, екеуі де аккаунтқа байланған кілтпен жергілікті жадта сақталады, сондықтан бір телефонды бөлісетін екі монтажшы бір-бірінің жұмысын көрмейді.",
      "Кезек қосымша ашылғанда, браузер online оқиғасын бергенде және фонда минутына бір рет жіберіледі. Жіберілмей қалғаны кезекте тұрып, келесі жолы қайта жіберіледі. Форманың артындағы анықтамалықтар — 224 есептегіш моделі, 111 орнату орны, 228 объект түрі — 24 сағатқа кэштеледі, сондықтан форма үш сұраныстың жауабын күтпей, ашылған сәтте-ақ жұмысқа дайын.",
      "Шектеуін ашық айтайын: бұл толық офлайн жұмыс істемейді. Модемді сериялық нөмірі бойынша — сканерлеп немесе теріп — табасың, ал бұл іздеу API-ға барады. Яғни кезек форманың ортасында байланысын жоғалтқан монтажшыны құтқарады, ал мүлде байланыссыз келгенін құтқармайды. Құрылғылар тізімін кэштеу бұл олқылықты жабар еді, келесі істейтінім де — сол.",
      "Жұмыстың негізгі бөлігі интерфейсте болған жоқ. API-дың пайдалануға жарамды құжаттамасы жоқ еді, сондықтан мен продакшннан ұсталған сұраныс бойынша API контрактісін кері инженерия арқылы қалпына келтіріп, бірдеңеге қол тигізбес бұрын оны спецификация ретінде жазып алдым — содан кейін үстіне өңірлер бойынша шектеу қостым: бір қалаға бекітілген монтажшы тек сол қаланың жабдығын көреді. Бұл — ақылы тапсырыс, монтажшылар бригадалары оны күн сайын пайдаланады.",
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
    kk: [
      "Smart Metrix — IoT-Exponenta орнататын су есептегіштерінің артында тұрған коммуналдық есепке алу платформасы. Оның үлкен REST API-ы бар, бірақ оған қарапайым тілмен сұрақ қоюдың жақсы жолы жоқ. Бұл — оның алдына тек оқуға арналған 49 құрал қоятын MCP сервері, сондықтан Claude ешкім әкімші панелін ашпай-ақ, мысалы, осы аптада қай шлюздердің үнсіз қалғаны сияқты сұрақтарға жауап бере алады.",
      "Бәрі — тек GET. Командалар да, ысырманы басқару да, жазу да жоқ: тірі есепке алу жүйесіне қосылған ассистент ештеңені өзгерте алмауы керек, ал мұны кепілдендірудің ең қарапайым жолы — оған мұндай етістіктерді мүлде бермеу.",
      "Репозиторийде екі сервер бар, және олар бір мәселені қарама-қарсы тәсілмен шешеді. Node нұсқасы іске қосылғанда Swagger файлын оқып, OpenAPI параметр типтерін Zod-қа аудара отырып, құрал схемаларын соның негізінде генерациялайды. Python нұсқасы — нақты сигнатуралары мен орысша docstring-тері бар, қолмен жазылған 49 функция: алдын ала көбірек жұмыс, есесіне модель шын оқитын сипаттамалар спецификациядан мұраға қалмай, модель үшін жазылған. Деплой жасайтын болсам, Python серверін таңдар едім.",
      "Бұл — жұмыс істейтін прототип, соңғы рет маусымда өзгертілген. Басқа біреу іске қоспас бұрын түзетер бір нәрсем бар: API токені тікелей Python файлына коммиттелген.",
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
    kk: [
      "Proksi үшін лендинг. Идеясы — кәсіпорын жүйелері ЖИ-агенттерге әр жолы жеке интеграция арқылы емес, MCP арқылы қолжетімді болуы керек. Беттегі кейс — Smart Metrix, яғни мен MCP серверін жазған платформаның өзі, сондықтан бұл идеяны кем дегенде өзімде сынап көрген едім.",
      "Бұл — React пен Vite-тағы бір беттік сайт. Ондағы шын шеберлікпен жасалған жалғыз бөлік — hero блогы: кәсіпорын жүйелерінің шлюз арқылы агенттерге қосылуын көрсететін Canvas 2D диаграммасы. Ол дайын сурет ретінде қойылмаған, қолмен сызылған, ал оны көре алмайтындар үшін дәл соны сипаттайтын aria-label бар.",
      "Мұның не екенін нақты айтқан жөн: бұл өнім емес, маркетингтік сайт. Оның артында шлюз жоқ, бұл репозиторийде MCP іске асырылмаған. Беттегі сандар — аптайм, жауап уақыты, қосылған жүйелер — өлшеу нәтижесі емес, лендинг мәтіні. Жоба тоқтатылған: екі коммит, соңғысы мамырда.",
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
    kk: [
      "Zovu — Қазақстандағы тұрмыстық қызметтерге арналған кері аукцион. Сен тапсырманы жариялап, өз бағаңды айтасың; жақын маңдағы мамандар оны лентада және картада көріп, сол бағаны қабылдайды немесе өз бағасын ұсынады. Сен біреуін таңдайсың, чат ашылады, ал тапсырыс екі тарап растап, бір-бірін бағалағанда жабылады.",
      "Тірі нұсқада бэкенд мүлде жоқ, және бұл әдейі жасалды. Бүкіл қосымша — жергілікті жад үстіндегі бір Zustand сторы, ал серверді таймерлер алмастырады: тірі сауда-саттық, автоматты аяқтау және қалғаны. Таймерлер бет қайта жүктелгеннен кейін өздігінен қайта қосылады, сондықтан жаңартумен үзілген демо жалғаса береді. Ол статикалық PWA ретінде деплой жасалады және телефонда аккаунтсыз, баптаусыз жұмыс істейді — оны іске қоспай, біреуге көрсеткенде дәл осы керек.",
      "Стор әдейі жік ретінде жасалған: нағыз бэкенд иеленетін нәрсенің бәрі сол арқылы өтеді, сондықтан симуляцияны ауыстыру қайта жазу емес, жай алмастыру болады. Оның қасында нағыз серверлік төлем қаңқасы тұр — комиссияны есептеу, вебхук қолтаңбасын тексеру, төрт шағын тест файлы — ол демо-режим жалауымен өшірулі күйде жеткізілген.",
      "Бұл — питч-прототип, және солай екені ашық жазылған. README-де продакшнға не керек екені тізілген: нағыз бэкенд, телефон арқылы авторизация және мамандарды верификациялау, шынайы эскроу, құрылғы геолокациясы және фотосуреттерді серверге жүктеу.",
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
    kk: [
      "Omnify — B2B платформа: бизнес өз мессенджерлерін қосып, клиенттерге жауап беретін, лидті кіріктірілген CRM бойынша алға жылжытатын және қажет кезде диалогты адамға беретін ассистент алады. Telegram мен WhatsApp жұмыс істейді; Instagram үшін адаптер бар, бірақ Meta рұқсат бермейінше қосылу эндпоинті 501 қайтарады — бұл жұмыс істеп тұрғандай сыңай танытқаннан адалырақ көрінді.",
      "pgvector-ы бар Postgres үстіндегі FastAPI және Next.js-тағы кабинет. Барлық арна бір кіріс өңдегішке келіп тоғысады, ол сыртқы id бойынша қайталануларды алып тастайды және debounce жасайды, содан кейін кезек воркері агентті іске қосады — бес құрал, артық емес: білім қорынан іздеу, лид құру немесе жаңарту, адамға беру, контакт туралы фактіні сақтау, қолжетімділікті тексеру. Тенанттарды оқшаулау қосымша кодында емес, дерекқорда row-level security арқылы жасалған, өйткені мұндай нәрсе ерте ме, кеш пе дәл қосымша кодынан ағып кетеді.",
      "Қайта жасауға тура келген функция — иесіне боты қай сұрақтарға жауап бере алмағанын көрсететін функция. Айқын нұсқа іздеу ештеңе таппағанда олқылықты белгілейді — бірақ нақты білім қорында тексергенде ол бес нақты олқылықтың бірін де ұстамады, өйткені реранкер дұрыс саладағы кез келген дерлік үзіндіні шектен жоғары шығара береді. Бір нәрсені табу мен бір нәрсеге жауап беру — бір оқиға емес. Жұмыс істейтін сигнал құрылымдық: агенттің өзі «ақпарат жетіспейді» деген себеппен адамға беруді шақыруы.",
      "Бұл — іске қосылған өнім емес, тест стендіндегі жұмыс істейтін MVP. Әзірге биллинг жоқ, ал WhatsApp Meta жауып тастауы мүмкін бейресми шлюз арқылы жүреді.",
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
    kk: [
      "Студент сағатына $16 дегенді көріп, оны 40 сағатқа және 14 аптаға көбейтеді, $8 960 шығады да, билет сатып алады. Содан кейін тұрғын үй, тамақ, салықтар, ұшақ билеттері және бағдарлама жарнасы шегеріледі, сөйтіп жаз нөлмен аяқталады. SWAT студент ештеңеге ақша төлемей тұрып осы арифметиканы көрсетеді және сандар шынымен шығуы үшін демеуші мақұлдаған екінші жұмысты алдын ала тауып береді.",
      "Есептеу қозғалтқышы — нақты ережелер жазылған таза функция: 40 сағаттан асқан үстеме жұмыс бір жарым есе ставкамен төленеді, тұрғын үй шығынының жоғарғы шегі бар, апталық қауіпсіз сағаттардың төменгі шегі бар, одан төмен түскен оффер белгіленеді. Әр бағыт бойынша салық профильдері мен ең төменгі жалақылар — біреу жаңартуды ұмытып кеткен электрондық кесте емес, типтелген кестелер. Студентті жаман офферден айныту мұнда функция ретінде қарастырылады.",
      "Скауттар офферлерді батырмасы мүлде жоқ Telegram боты арқылы жібереді. Мекеменің алдында тұрған скаут мәтін немесе дауыстық хабарлама жібереді; ол мәтінге айналдырылады, және схемамен шектелген бір модель шақыруы хабарламаның оффер ме, әлде сұрақ па екенін шешіп, сол жауаптың ішінде вакансияны да шығарып алады. Ештеңе жарияланбас бұрын оны әкімші мақұлдайды.",
      "Бұл — тоқтатылған прототип. Соңғы коммит — өзін-өзі аудиттеу, ол екі нақты саңылауды тауып, жапты: скаут бір орынды екі рет сата алатын еді, және алуға болмайтын рөлді иеленуге болатын.",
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
    kk: [
      "EduStream — Қазақстан мен Орталық Азияға арналған ESG және тұрақты даму бойынша оқу платформасы. Онда бір толық цикл басынан аяғына дейін жасалған: тіркелу, каталогты шолу, курсқа жазылу, сабақтарды көру, әр модульдің тестін тапсыру, прогресті бақылау, пікір қалдыру — оған қоса курстарды өңдеуге және статистикаға арналған шағын әкімші панелі.",
      "Бір нұсқаланған API-мен жұмыс істейтін үш деплой жасалған бөлік: Postgres үстіндегі NestJS пен Prisma бэкенді, студенттерге арналған React PWA және Next.js-тағы әкімші панелі. Схемада он екі модель бар, үш бөліктің бәрі Vercel-де жұмыс істейді.",
      "Айтуға тұрарлық бөлік — прогресс. Бұл көрілген сабақтар саны емес: сабақтар мен тесттер ортақ бірлік санына біріктірілген, сондықтан модуль видео көрілгенде және тест тапсырылғанда ғана аяқталады. Қайта есептеу төрт санауыш бойынша бір транзакцияда жүреді, ал аяқталу уақыты бір рет қана жазылады: біреу курсты өңдегеннен кейін қайтадан 100%-ға жету студенттің шын мәнінде аяқтаған күнін ешқашан қайта жазбайды.",
      "Менің сайд-жобаларымның ішіндегі ең аяқталғаны — бэкендте авторизацияны, каталогты, тест пен прогресс ағынын қамтитын end-to-end тесттер бар.",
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
    kk: [
      "Ол үстінде Solo Leveling қабаты бар калория трекері ретінде басталды — E-ден S-ке дейінгі рангтер, көрсеткіштер, күнделікті квесттер, салмақ «гейттері». Тамақты суретке түсіресің, оны компьютерлік көру моделі таниды; сондай-ақ айтып жаздыруға немесе штрихкодты сканерлеуге болады.",
      "Бәрі local-first қағидасымен жасалған. Қосымша клиентте рендерленеді, барлық деректер Dexie арқылы IndexedDB-де сақталады — схеманың төрт нұсқасында он бір кесте — сондықтан ол аккаунтсыз жұмыс істейді және тамақтану күнделігің телефоннан ешқайда кетпейді. Серверлік бөлік — тек OpenAI кілтін клиентке жібермеу үшін ғана бар бес жұқа маршрут өңдегіші.",
      "Кейін мен оны қарапайым трекерге бұрып, RPG интерфейсін алып тастадым, енді схема сол шешімнің оқылатын археологиясына айналды: әдеттер мен күнделікті квесттер кестелері әлі де орнында, ойын пайдаланған кэштелген ЖИ лентасы да сонда — бәрі әлі де деректер қабатынан экспортталады, бірақ оларды ештеңе көрсетпейді. Жоба тоқтатылған, ал README әлі күнге дейін қазір бар нәрсені емес, ойынды сипаттайды.",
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
    kk: [
      "k0bi — мен Ozen-де жұмыс істеген ЖИ арқылы музыка генерациялайтын платформа. Менің бөлігім тірі генерация пайплайнындағы модельдерді интеграциялау қабаты болды — сұрау мәтінге, стильге, аудиоталдауға және дайын трекке айналатын түйіскен жер.",
      "Ол алтыдан астам модельдің үстінде жұмыс істейді: мәтін мен стиль үшін Claude, сапаны бақылайтын LLM-төреші және қосалқы нұсқа ретінде Gemini, Gemma, эмбеддинг моделі, Essentia, Demucs және pyannote арқылы аудиоталдау, ал соңғы рендер үшін Suno. Сондай-ақ жалғыз генерацияны және best-of-N-ді, корпус бойынша іздеуді және тыңдаушылардың нақты қызығушылығына сүйенетін кері байланысты ұстап тұрған бэкендті бірге құрдым.",
      "Ең қызығы — сапа бойынша жұмыс: генерацияны автоматты төрешіге қарсы шамамен 450 толық іске қосуда баптадым, оның 220-ға жуығы релизге дейін қайта бағаланды.",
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
    kk: [
      "Сол су шаруашылығы кәсіпорнының далалық жұмыстар бөлігі: учаскелер, объектілер, абоненттер, есептегіштер, тапсырмалар мен сапарлар, үш рөл — әкімші, супервайзер және көрсеткіш жинаушы. Артында Django мен DRF, алдында React қосымшасы, API Swagger арқылы құжатталған.",
      "Бұл — прототип, және ол тоқтап қалды. Неге екенін ашық айтқан жөн, өйткені мұндай нәрсе тек деплой жасауға тырысқанда ғана шығады: фронтенд екі түрлі бэкендке бір-бірімен байланыссыз екі клиент арқылы барады. Біреуі localhost-қа қарайды, сондықтан деплой жасалған бандл оған ешқашан жете алмайды; екіншісі Django-ны мүлде айналып өтіп, браузер бандлына енгізілген токенмен үшінші тараптың есепке алу платформасын тікелей шақырады.",
      "Жоба ары қарай жылжымас бұрын екеуін де түзету керек, әрі екеуі де қиын емес — ортадан алынатын бір базалық URL, ал токен ұстайтын нәрсенің бәрін сервердің артына көшіру.",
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
    kk: [
      "CVGenius: бес қадамдық сауалнамаға жауап бересің, үлгі мен тонды таңдайсың, сосын модельге бір шақыру құрылымдалған түйіндемені қайтарады — өзің туралы, тәжірибе, білім, жобалар, тілдер — ол PDF-ке экспорттауға болатын, өңделетін A4 парағына түседі.",
      "Үш статикалық файл, фреймворк жоқ, құрастыру қадамы мүлде жоқ. Қызықты шешім — бэкенд те жоқ, сондықтан API кілті пайдаланушының өзінікі: өз Groq кілтіңді қоясың, ол жергілікті жадта сақталып, тікелей браузерден жіберіледі. Бұл хостингке кететін кез келген шығынды болдырмайды және мен ешкімнің деректерін ұстамаймын дегенді білдіреді — бірақ мұның нақты бағасы бар, өйткені кілт беттегі кез келген скрипт оқи алатын жерде жатыр. Серверсіз тегін құрал үшін мен бәрібір дәл осындай шешім қабылдар едім.",
      "Шағын, аяқталған прототип, қолдау көрсетілмейді.",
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
    kk: [
      "Қазақстандағы TAKUMA автомобиль сүзгілерінің каталогы — ауа, май және салон сүзгілері — көлігіне дұрыс сүзгі іздеп жүрген адамға арналған. Бұл дүкен емес, каталог пен өтінім құрастырғыш: төлем де, тапсырыс рәсімдеу де жоқ.",
      "Бүкіл өнім — іздеу, өйткені сүзгі артикулдары мүмкін болатын барлық тәсілмен жазылады. Нормализация әріп пен цифрдан басқаның бәрін алып тастайды, сондықтан «HU 712/6 x» мен «HU712/6x» бір кілтке айналады. Әр тауар оны табуға болатын барлық нөмір бойынша индекстелген — TAKUMA коды, басқа өндірушілердің кросс-нөмірлері және OEM нөмірлері — және әр сәйкестік қай нөмір сәйкес келгенін және оның кімдікі екенін қайтарады, сондықтан бет адамды болжап отыруға қалдырмай, «MANN кросс-нөмірі бойынша табылды» деп айта алады.",
      "Нәтижелер топтарға бөлініп келеді: алдымен дәл сәйкестіктер, содан кейін басы сәйкес келетіндер, содан кейін ішінара сәйкестіктер, соңында еркін мәтін. Каталогтың өзі клиенттің өз баға кестесінен типтелген модульге генерацияланады, сондықтан синхрондап отыратын дерекқор жоқ.",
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
    kk: [
      "Нақты жеке оқиғаларды қысқа мультфильмдерге айналдыратын анимация студиясының лендингі — үйлену тойы, махаббат хикаясы, жақын адамға сыйлық. Келушілер Instagram-нан келеді де, алдын ала толтырылған WhatsApp чатын ашу арқылы клиентке айналады, сондықтан мұнда форма да, айтарлықтай бэкенд те жоқ.",
      "Фреймворк жоқ: бір HTML файл, үш бастапқы файл және жалғыз runtime тәуелділігі — GSAP. Анимация бірде-бір айналдыру (scroll) тыңдаушысыз жасалған — хедердің тұтас күйі IntersectionObserver бақылайтын бір пиксельдік белгі-элементтен алынады, ал әр пайда болу эффектісі — аяқталғанда өз трансформацияларын тазалайтын ScrollTrigger, сондықтан кейін CSS hover жұмыс істей береді. Бұлыңғырлау эффектілері 768px-тен төмен толығымен өшірілген, өйткені онда олардың құны берер пайдасынан көп.",
      "Тіл браузерден алынады, ал сөздік мәтінді, атрибуттарды, бет тақырыбын және әлеуметтік желілерге арналған мета-тегтерді бірге қайта жазады. Қазақ тілі жарияланған, бірақ оның сөздігі бос, сондықтан қазір қазақ тіліндегі браузерге ағылшынша көрсетіледі.",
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
    kk: [
      "Отбасы тарихы мен шежіреге арналған мемориалдық сайт. Әр адамның өз беті бар — өмірбаян, ата-тегі, картаға сілтемесі бар жерленген орны, фотосуреттер, құжаттар — және отбасы оның айналасындағы ұрпақтар ағашын аралай алады.",
      "Қалғанының бәрі соған тәуелді дизайн шешімі: туыстық ешқашан есім ретінде емес, тек адамдар арасындағы байланыс (граф қыры) ретінде сақталады. Отбасылар сауалнамаларды қолмен толтырады, есімдерді төрт түрлі ретпен жазады және өз беті мүлде жоқ туыстарын атайды — жолдарды салыстырсаң, ерте ме, кеш пе мемориал басқа адамға қосылып кетеді. Сондықтан жазбаларда көрсету үшін «әкесі», «жұбайы», «балалары» деген еркін мәтін өрістері бар, ал әр нақты байланыс — айқын қыр.",
      "Нағыз код дәл осы таңдаудан туындайды. Ерлі-зайыптылардың балалары екі тараптың әрқайсысында дәл бір ғана неке қыры болғанда ғана бір жолға біріктіріледі — жұптың кез келгенінде қайта неке болса, біріктіру бірінші некеден туған баланы үнсіз екінші некеге беріп жіберер еді. Туыстық моделі — 26 тестпен қамтылған таза модуль, бұл сайттың мен қарамай-ақ сенетін жалғыз бөлігі.",
      "Жұмыс істейді, деплой жасалған, көлемі шағын: тірі деректерде Уақ руының бір ғана тармағы бар. Жаңа мемориалдарға WhatsApp арқылы өтінім беріледі.",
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
    kk: [
      "Жылжымайтын мүлік пен көліктерді жедел сатуға арналған нақты уақыттағы аукцион, клиенттің техникалық тапсырмасы бойынша жасалған. Лот алдымен орналастыру мен тексеруден, содан кейін маркетинг пен қатысушыларды кепілпұлмен жіберу кезеңінен, содан кейін сауда-саттықтан өтеді де, генерацияланған хаттамамен жабылады. Ставкалар тұрақты 3% қадаммен өседі және әр қабылданған ставка 50 секундтық таймерді қайта бастайды, сондықтан аукционның соңын әлі кетпей отырған адам шешеді.",
      "Ең қызығы — бір Redis Lua скрипті. Ставка дедлайнды тексеруі, өзін-өзі асырып кетуді қабылдамауы, қатысушы көрген баға әлі де ағымдағы баға екенін растауы, реттік нөмірді арттыруы, жаңа баға мен дедлайнды жазуы, жарамдылық мерзімін ұзартуы, аяқтау тапсырмасын жоспарлауы және outbox ағынына жазуы керек — егер осының бірі атомарлы болмаса, бір миллисекундта келген екі ставканың екеуі де жеңіп кетуі мүмкін. Мұның бәрін бір скриптте жасау бұл саңылауды толық жабады. Баға қадамдары әдейі бүтін сандармен есептеледі: өзің мен біреудің ақшасының арасында қалқымалы үтірлі 3% тұрғанын қаламайсың.",
      "Қабылданбаған ставка сол скрипттен ағымдағы баға, реттік нөмір және келесі талап етілетін бағамен бірге қайтады, сондықтан жарыста ұтылған клиент не ұсынуы керек екенін білу үшін серверге қайта бармай-ақ, бірден қайталай алады.",
      "Жоба белсенді әзірленуде және продакшнда емес. Жақында жүргізілген аудит 96 мәселе тапты, оның үшеуі нақты деплойда жұмыс істеуге кедергі келтіреді — негізінен сауда ядросындағы ақау емес, құрастыруға енгізіліп қойылған конфигурация.",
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
    kk: [
      "Kompra Қазақстанда due diligence үшін компаниялар туралы деректерді сатады. Kompra × AIESEC кейс-чемпионаты үшін мен олардың компания деректері сервистерін ЖИ-ассистенттің алдына қоятын MCP серверін жобалап, прототипін жасадым — due diligence бойынша сұрақты API шақыруларынан қолмен құрастырмай, қарапайым тілмен қоюға болатындай болсын деп.",
      "Код бұл компьютерде жоқ, тірі деплой да жоқ — бар нәрсе: жобалау мен питч. Мұны әсірелегенше, осылай айтқанды жөн көремін.",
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
    kk: [
      "Мейрамхана желісіне арналған есептен шығаруды бақылау. Қатардағы қызметкер бүлінген немесе сынған өнімді фотосуретпен тіркейді, тексеруші оны бекітеді, ал бекітілген есептен шығару iiko-ға акт ретінде жіберіледі. Оның айналасында: түсініктемені дауыспен айтып жазу, офлайн кезек, PIN және ауысым арқылы кіру, тексерушінің кезегі және ақшаның қайдан ағып жатқанын көрсететін дашборд.",
      "Бүкіл бэкенді Supabase болатын React PWA — row-level security бар Postgres, фотосуреттерге арналған қойма және бес Deno edge-функциясы. iiko-ға тек интерфейстің артындағы edge-функция арқылы ғана жүгінеді, әдепкі бойынша мок қойылған, сондықтан қосымшадағы ештеңе нақты есеп жүйесімен кездейсоқ байланысып кете алмайды.",
      "Алаяқтыққа қарсы сүзгі жобаланған, бірақ жасалмаған, және басқаша сыңай танытқанша, мұны ашық айтқанды жөн көремін. Схема толық дайын — фотосурет көзі (камера немесе галерея) белгіленеді, клиентке сенілмейтіні туралы түсініктемесі бар серверлік уақыт белгісі, координаттар, қайта пайдаланылған фотоны анықтауға арналған перцептивті хеш және сенімділік бағасы бар ЖИ сәйкестігіне арналған өрістер. Бірақ репозиторийде бұл бағандарды әлі ештеңе толтырмайды. Жауаптың пішіні бар, анықтаудың өзі жоқ.",
      "MVP кезеңінде тоқтатылған. Бірінші кезеңнен төртіншіге дейін аяқталды, үшеуі қалды.",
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
    kk: [
      "Университетке түсуге дайындалып жүрген 8–11-сыныптағы қазақстандық оқушыларға арналған Telegram Mini App: стипендиялар мен байқаулар каталогы, тесттері бар қысқа курстар, өз сабақтарыңа бәс тігуге болатын монета экономикасы, басқа оқушылармен квиз-жекпе-жектер, көшбасшылар кестесі және бөлісуге болатын паспорт-карточка. Хакатон үшін жасалды, онда 300 команданың ішінен 3-орын алды.",
      "Әдейі құрастырусыз жасалған — React пен Babel тікелей CDN-нен, script тегтері арқылы жүктелетін бес JSX файл, бандлер де, орнату қадамы да жоқ. Екі күндік хакатон үшін бұл мәселелердің тұтас бір санатын жояды: құрастыруда бұзылатын ештеңе жоқ, ал кез келген адам файлды ашып, қосымшаны көре алады.",
      "Мен жеңіл жолға бармаған жалғыз жер — оның артындағы шағын Node сервері. Ол OpenAI кілтін сервер жағында сақтайды және Telegram-ның initData-сын дұрыс тексереді: data-check жолын қайта құрастырады, құпияны бот токенінің HMAC-ы ретінде шығарады, тұрақты уақытта салыстырады және бір тәуліктен ескінің бәрін қабылдамайды. Прототиптерде дәл осы бөлікті өткізіп жібереді, ал біреудің оқушы болып жасырына алатын-алмайтынын дәл осы бөлік шешеді.",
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
    kk: [
      "Higgsfield API негізіндегі вирусты видеоэффектілер агрегаторы — адамдар қуып жүрген трендтегі стильдер бір жерге жиналған, оларды баптауларды іздемей-ақ қолдануға болады. Ол Higgsfield Applications Contest байқауында жеңіп, оның $5 000 жүлдесін алды.",
      "Бастапқы код бұл компьютерде жоқ, сондықтан кодқа шолу жасай алмаймын. Нақты көрсете алатыным — жүлде.",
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
    kk: [
      "Мен IoT-Exponenta компаниясында бір жарым жыл деректер және автоматтандыру инженері болып жұмыс істедім: өнеркәсіптік IoT және ресурстарды ақылды есепке алу.",
      "Негізгі бөлігі — датчиктерден келетін ағынды деректердегі аномалияларды анықтау: ақаулы құрылғыны клиентке көрінетін істен шығуға айналмай тұрып ұстау. Анықтау дәлдігі шамамен 92%, ал деректерді қолмен тексеру шамамен 40%-ға азайды. Оған дерек беру үшін шамамен 15 000 есепке алу құрылғысынан келген 2 000 000-нан астам шикі телеметрия жазбасын Python-дағы ETL арқылы талдауға дайын деректер жиынына айналдыру керек болды.",
      "Қалғаны — бірінші бөлікті мүмкін ететін көзге көрінбейтін жұмыс. Деректерді қабылдау мен сұрыптауды қайта құрдым — валидация ережелері, автоматты белгілеу, басымдығы бар кезектер, — соның арқасында инцидентті жою уақыты шамамен 30%-ға қысқарды. Аптасына он сағатқа жуық уақыт алып жүрген қайталанатын өңдеуді автоматтандырдым. Бес адамдық командада жабдық, прошивка және деректер бойынша жұмысты үйлестірдім.",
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
    kk: [
      "Ozen-де мен 2026 жылдың ақпанынан тамызына дейін AI-инженер болып, музыка генерациялайтын жұмыс істеп тұрған өнім үстінде еңбек еттім. Модельдерді біріктіру қабатын құрдым: бір пайплайнда алтыдан астам модель, корпус бойынша іздеу және ештеңе релизге шықпас бұрын сапаны тексеретін LLM-төреші.",
      "Ең мақтан тұтатыным — корпус. Ол 35 тексерілген жазбадан басталып, 1 806-ға жетті — 51 есе өсті. Мұны адамдардың орнына жұмыс істеген пайплайн жасады: құжаттар мен субтитр файлдарын талдау, әр жазбаны екі тәуелсіз дереккөз бойынша қайта тексеру, эмбеддинг жасау және бақылаусыз кесте бойынша скрейпинг.",
      "Сондай-ақ оның астындағы бэкендті бірге құрдым — бір монолит және екі сервис. Онда бір реттік генерация, best-of-N генерация және қатысу деңгейіне негізделген кері байланыс циклі жұмыс істейді.",
    ],
  },
  franchone: {
    en: [
      "FRANCHONE builds and launches franchises in Kazakhstan. Their ERP had been written by another developer, and when the two parted ways the company got the GitHub repository and nothing else — no hosting, no database, no accounts, no spec, although the code kept citing paragraphs of one. I took it over as a freelance job: new accounts for every service, a clean production, and the system moved to the company's own domain.",
      "It's React and Vite over Convex, which holds the database, the server functions and the scheduled jobs in one place, with a Telegram bot for the team. Since then most of the work has been new modules on top: a deals board in the spirit of amoCRM, a knowledge base of product cards, KPIs, and a section that mirrors the company's social-media analytics from LiveDune.",
      "The part I'm proudest of is the AI sales agent. It answers clients in Telegram and WhatsApp, but only from cards that a manager has published in the knowledge base — it has no other source of facts. When a client asks something the cards don't cover, or wants a person, the conversation goes to a manager with the context attached. The settings page has a test chat that runs the same agent against the same base without anything reaching a client.",
      "The LiveDune section taught me to distrust a spec. The API returned more than the documentation promised, and some of it in Moscow time, which shifted posts by two hours for an Almaty team; the numbers only matched the LiveDune cabinet after I checked them against it field by field. Every request spends the client's paid quota, so everything is cached in Convex and the development copy runs without a token.",
      "It's in daily use. The screenshots here come from the development copy, and the names of people on them are blurred.",
    ],
    ru: [
      "FRANCHONE создаёт и запускает франшизы в Казахстане. Их ERP писал другой разработчик, и когда они разошлись, компании достался только GitHub-репозиторий — ни хостинга, ни базы, ни аккаунтов, ни ТЗ, хотя код постоянно ссылался на его пункты. Я взял это как фриланс-заказ: новые аккаунты во всех сервисах, чистый прод и переезд системы на собственный домен компании.",
      "Это React и Vite поверх Convex, где в одном месте живут база, серверные функции и задачи по расписанию, плюс Telegram-бот для команды. Дальше большая часть работы — новые модули: доска сделок в духе amoCRM, база знаний из карточек продуктов, KPI и раздел, который зеркалит аналитику соцсетей компании из LiveDune.",
      "Больше всего мне нравится ИИ-агент продаж. Он отвечает клиентам в Telegram и WhatsApp, но только по карточкам, которые менеджер опубликовал в базе знаний, — других источников фактов у него нет. Если клиент спрашивает то, чего в карточках нет, или просит человека, разговор уходит менеджеру вместе с контекстом. В настройках есть тестовый чат: тот же агент по той же базе, но клиенту ничего не уходит.",
      "Раздел LiveDune научил не верить спецификации. API отдавал больше, чем обещала документация, и часть — по московскому времени, из-за чего посты сдвигались на два часа для команды в Алматы; цифры сошлись с кабинетом LiveDune только после сверки поле за полем. Каждый запрос тратит платный лимит клиента, поэтому всё кэшируется в Convex, а dev-копия работает без токена.",
      "Система в ежедневной работе. Скриншоты здесь — из dev-копии, имена людей на них размыты.",
    ],
    kk: [
      "FRANCHONE Қазақстанда франшизалар құрып, іске қосады. Олардың ERP жүйесін басқа әзірлеуші жазған еді, екеуі ажырасқанда компанияға тек GitHub-репозиторий қалды — хостинг те, дерекқор да, аккаунттар да, техникалық тапсырма да жоқ, бірақ код оның тармақтарына үнемі сілтеме жасап тұрды. Мен бұны фриланс тапсырыс ретінде алдым: барлық сервистерде жаңа аккаунттар аштым, таза продакшн жасадым және жүйені компанияның өз доменіне көшірдім.",
      "Бұл Convex үстіндегі React пен Vite: дерекқор, серверлік функциялар және кесте бойынша орындалатын тапсырмалар бір жерде тұрады, оған қоса команда үшін Telegram-бот бар. Содан бері жұмыстың көбі — үстіне жаңа модульдер қосу: amoCRM үлгісіндегі мәмілелер тақтасы, өнім карточкаларынан тұратын білім базасы, KPI және компанияның әлеуметтік желілер аналитикасын LiveDune-нан айнадай көрсететін бөлім.",
      "Ең мақтан тұтатын бөлігім — ЖИ сату агенті. Ол клиенттерге Telegram мен WhatsApp-та жауап береді, бірақ тек менеджер білім базасында жариялаған карточкалар бойынша — оның басқа дерек көзі жоқ. Клиент карточкаларда жоқ нәрсені сұраса немесе адаммен сөйлескісі келсе, әңгіме контекстімен бірге менеджерге өтеді. Баптаулар бетінде тест чаты бар: сол агент сол базамен жұмыс істейді, бірақ клиентке ештеңе жетпейді.",
      "LiveDune бөлімі спецификацияға сенбеуге үйретті. API құжаттамада уәде етілгеннен көп дерек қайтарды, оның бір бөлігі Мәскеу уақытымен келді, сондықтан Алматыдағы команда үшін посттар екі сағатқа жылжып кетті; сандар LiveDune кабинетімен өріс-өрісімен салыстырып шыққаннан кейін ғана сәйкес келді. Әр сұраныс клиенттің ақылы лимитін жұмсайды, сондықтан бәрі Convex-те кэштеледі, ал әзірлеу көшірмесі токенсіз жұмыс істейді.",
      "Жүйе күн сайын қолданылады. Мұндағы скриншоттар әзірлеу көшірмесінен алынған, ондағы адамдардың аттары бұлдыратылған.",
    ],
  },
  homemax: {
    en: [
      "Home Max Service sells repairs, cleaning and installation, passes each job to a master at a set rate and lives on the margin. Requests came from everywhere — calls, OLX, WhatsApp, Telegram, the website — and lived in people's heads. The CRM puts them in one place: a request becomes an order, the order goes to a feed, and a master takes it.",
      "Taking an order is the one place where two people can collide, so it's a single atomic mutation in Convex: the first master to tap «Take» gets it, the second sees that it's gone. Around that sit the boring parts that make a service company run — clients, payments and refunds, payouts to masters, deadlines with escalations, an audit log of every action and a dashboard of the margin.",
      "The AI does the reading. Calls are transcribed with Whisper and messages from every channel are parsed into a draft request — service, address, time — that an operator checks instead of typing. The main model sits behind an OpenAI-compatible gateway, with Llama on Cloudflare Workers AI as a fallback, so a provider outage doesn't stop the intake.",
      "Masters get their own cabinet as an installable PWA and a Telegram bot; clients get notifications. It's React 19 on Cloudflare Workers with Convex behind it, and most server modules have their own tests. The live stand runs on demo data, and the code is public on GitHub.",
    ],
    ru: [
      "Home Max Service продаёт ремонт, уборку и монтаж, отдаёт каждый заказ мастеру по ставке и живёт на марже. Заявки приходили отовсюду — звонки, OLX, WhatsApp, Telegram, сайт — и жили в головах. CRM собирает их в одном месте: заявка становится заказом, заказ попадает в ленту, мастер его берёт.",
      "Взять заказ — единственное место, где двое могут столкнуться, поэтому это одна атомарная мутация в Convex: кто первым нажал «Взять», тот и получил, второй видит, что заказ ушёл. Вокруг — скучные части, на которых держится сервисная компания: клиенты, оплаты и возвраты, выплаты мастерам, сроки с эскалациями, журнал всех действий и дашборд маржи.",
      "ИИ читает за людей. Звонки расшифровываются Whisper'ом, а сообщения из всех каналов разбираются в черновик заявки — услуга, адрес, время, — который оператор проверяет, а не набирает. Основная модель стоит за OpenAI-совместимым шлюзом, запасная — Llama на Cloudflare Workers AI, так что падение провайдера не останавливает приём.",
      "У мастеров свой кабинет как устанавливаемое PWA и Telegram-бот, клиенты получают уведомления. Это React 19 на Cloudflare Workers с Convex позади, у большинства серверных модулей свои тесты. Живой стенд работает на демо-данных, код открыт на GitHub.",
    ],
    kk: [
      "Home Max Service жөндеу, тазалау және монтаж қызметтерін сатады, әр тапсырысты белгіленген ставкамен шеберге береді және маржадан табыс табады. Өтінімдер жан-жақтан келетін — қоңыраулар, OLX, WhatsApp, Telegram, сайт — және адамдардың басында ғана сақталатын. CRM оларды бір жерге жинайды: өтінім тапсырысқа айналады, тапсырыс лентаға түседі, шебер оны алады.",
      "Тапсырысты алу — екі адам соқтығысуы мүмкін жалғыз жер, сондықтан бұл Convex-тегі бір атомарлық мутация: «Алу» батырмасын бірінші басқан шебер тапсырысты алады, екіншісі оның кетіп қалғанын көреді. Айналасында сервистік компанияны жүргізетін қызықсыз бөліктер тұр: клиенттер, төлемдер мен қайтарымдар, шеберлерге төленетін ақы, эскалациясы бар мерзімдер, әр әрекеттің аудит журналы және маржа дашборды.",
      "Оқу жұмысын ЖИ атқарады. Қоңыраулар Whisper арқылы мәтінге айналады, ал барлық арналардан келген хабарламалар өтінімнің жобасына — қызмет, мекенжай, уақыт — талданады, оператор оны қолмен термейді, тек тексереді. Негізгі модель OpenAI-үйлесімді шлюздің артында тұр, ал қосалқы ретінде Cloudflare Workers AI-дағы Llama бар, сондықтан провайдер істен шықса да өтінім қабылдау тоқтамайды.",
      "Шеберлердің орнатылатын PWA түріндегі жеке кабинеті және Telegram-боты бар; клиенттер хабарландырулар алады. Бұл Cloudflare Workers-тегі React 19, артында Convex тұр, серверлік модульдердің көбінің өз тесттері бар. Тірі стенд демо-деректермен жұмыс істейді, ал код GitHub-та ашық.",
    ],
  },
  "tasks-bot": {
    en: [
      "A small company wanted its tasks out of group chats. The brief was a Telegram bot, no web cabinet: a director, managers and masters, tasks with deadlines, reports with photos and files, review or return, overdue alerts, a summary every morning and evening, and everything mirrored into a Google Sheet.",
      "All the logic is one Convex mutation that takes a Telegram update and moves a conversation along; dialogue state lives in a table. Outgoing messages aren't sent from there — they're written to an outbox and delivered by a separate action. That split is what makes it testable: 29 tests run the bot's whole flows and check the outbox, without a network.",
      "People join by one-time invites from the director, so nobody can wander into the bot. A cron every five minutes catches deadlines and sends the summaries. The Google Sheet is updated with a debounce and a lock, so a burst of edits becomes one write and two writes never fight over a row.",
      "Two things I learned the hard way: `\\b` in JavaScript regular expressions doesn't treat Cyrillic as word characters, which quietly broke the word «завтра» in deadlines, and Convex cron names must be ASCII. The bot is live and in use; the image here is a drawing of its real messages, because a bot has no screen to photograph.",
    ],
    ru: [
      "Небольшая компания хотела вытащить задачи из групповых чатов. ТЗ — Telegram-бот без веб-кабинета: директор, руководители и мастера, задачи со сроками, отчёты с фото и файлами, проверка или возврат, уведомления о просрочке, сводка утром и вечером и всё это — зеркалом в Google Таблицу.",
      "Вся логика — одна мутация Convex, которая принимает апдейт Telegram и двигает диалог дальше; состояние диалогов лежит в таблице. Исходящие сообщения оттуда не отправляются — они пишутся в outbox и доставляются отдельным экшеном. Именно это разделение делает бота тестируемым: 29 тестов прогоняют целые сценарии и проверяют outbox без сети.",
      "Люди попадают в бота только по одноразовым приглашениям директора, случайный человек туда не зайдёт. Крон раз в пять минут ловит сроки и рассылает сводки. Google Таблица обновляется с задержкой и блокировкой: пачка правок превращается в одну запись, и две записи никогда не дерутся за строку.",
      "Две вещи, которые дались больно: `\\b` в регулярках JavaScript не считает кириллицу буквами — это тихо ломало слово «завтра» в сроках, — а имена кронов в Convex должны быть латиницей. Бот работает; картинка здесь — рисунок его настоящих сообщений, потому что у бота нет экрана, который можно сфотографировать.",
    ],
    kk: [
      "Шағын компания тапсырмаларын топтық чаттардан шығарғысы келді. Бриф — веб-кабинетсіз Telegram-бот: директор, менеджерлер және шеберлер, мерзімі бар тапсырмалар, фото мен файлдар тіркелген есептер, тексеру немесе қайтару, мерзімі өтіп кеткені туралы ескертулер, күн сайын таңертең және кешке жиынтық, әрі осының бәрі Google Sheets кестесіне айнадай көшіріледі.",
      "Бүкіл логика — Telegram апдейтін қабылдап, диалогты әрі қарай жылжытатын бір Convex мутациясы; диалогтардың күйі кестеде сақталады. Шығыс хабарламалар сол жерден жіберілмейді — олар outbox-қа жазылып, бөлек action арқылы жеткізіледі. Ботты тестілеуге мүмкіндік беретін де осы бөлу: 29 тест боттың толық сценарийлерін желісіз өткізіп, outbox-ты тексереді.",
      "Адамдар ботқа директордың бір реттік шақыруы арқылы ғана кіреді, сондықтан бөгде адам кездейсоқ кіріп кете алмайды. Бес минут сайын іске қосылатын cron мерзімдерді қадағалап, жиынтықтарды жібереді. Google Sheets кестесі debounce және құлыппен жаңартылады: қатарынан жасалған бірнеше түзету бір жазуға айналады, ал екі жазу бір жол үшін ешқашан таласпайды.",
      "Қиындықпен үйренген екі нәрсе: JavaScript тұрақты өрнектеріндегі `\\b` кириллицаны сөз таңбасы деп санамайды, бұл мерзімдердегі «завтра» сөзін байқатпай бұзып жүрді; ал Convex-тегі cron аттары ASCII болуы керек. Бот іске қосылған және қолданыста; мұндағы сурет — оның нақты хабарламаларының салынған көрінісі, өйткені боттың суретке түсіретін экраны жоқ.",
    ],
  },
  itkomek: {
    en: [
      "IT Komek is my development studio, and its site had to sell one idea: we show before we build. So the main block is a generator — you describe a product by voice or text, and in about half a minute you see what its interface could look like.",
      "Voice goes to Whisper on Groq through a Cloudflare Worker. A language model then writes a JSON specification of the screen with every line of text in it, and code — not the model — assembles the image prompt from a template for that product type. The picture is drawn by GPT-Image-2, chosen because it renders small interface text, including Kazakh, without the mush other models produce.",
      "The generator asks for no contact details. When someone likes their concept, it goes to us through a WhatsApp link with a page address; the Worker puts the concept on that page as its preview image, so the chat shows the picture itself rather than a bare link.",
      "The site is in Russian, Kazakh and English, with the prices and services from the studio's real price list. React 19 on Cloudflare Workers, with Convex keeping the generated concepts.",
    ],
    ru: [
      "IT Komek — моя студия разработки, и её сайт должен продавать одну мысль: сначала показываем, потом делаем. Поэтому главный блок — генератор: описываете продукт голосом или текстом и примерно через полминуты видите, как может выглядеть его интерфейс.",
      "Голос идёт в Whisper на Groq через Cloudflare Worker. Потом языковая модель пишет JSON-спецификацию экрана со всеми строками текста, а промпт для картинки собирает код — не модель — по шаблону своего типа продукта. Рисует GPT-Image-2: он единственный пишет мелкий текст интерфейса, включая казахский, без каши, в которую его превращают другие модели.",
      "Контакты генератор не просит. Если концепт понравился, он уходит к нам ссылкой в WhatsApp на страницу с ним; Worker ставит концепт превью этой страницы, поэтому в чате видна сама картинка, а не голая ссылка.",
      "Сайт на русском, казахском и английском, цены и услуги — из настоящего прайса студии. React 19 на Cloudflare Workers, сгенерированные концепты хранит Convex.",
    ],
    kk: [
      "IT Komek — менің әзірлеу студиям, ал оның сайты бір ғана ойды сатуы керек еді: алдымен көрсетеміз, кейін жасаймыз. Сондықтан басты блок — генератор: өнімді дауыспен немесе мәтінмен сипаттайсыз да, шамамен жарты минуттан кейін оның интерфейсі қалай көрінуі мүмкін екенін көресіз.",
      "Дауыс Cloudflare Worker арқылы Groq-тағы Whisper-ге барады. Содан кейін тілдік модель экранның JSON-спецификациясын барлық мәтін жолдарымен бірге жазады, ал сурет промптын модель емес, код сол өнім түрінің шаблоны бойынша жинайды. Суретті GPT-Image-2 салады: ол интерфейстің ұсақ мәтінін, соның ішінде қазақшасын, басқа модельдер сияқты ботқаға айналдырмай жазатыны үшін таңдалды.",
      "Генератор байланыс деректерін сұрамайды. Біреуге өз концепті ұнаса, ол бізге бет мекенжайы бар WhatsApp сілтемесі арқылы келеді; Worker концептіні сол беттің превью суреті етіп қояды, сондықтан чатта жалаң сілтеме емес, суреттің өзі көрінеді.",
      "Сайт орыс, қазақ және ағылшын тілдерінде, бағалар мен қызметтер студияның нақты прайс-парағынан алынған. Cloudflare Workers-тегі React 19, генерацияланған концептілерді Convex сақтайды.",
    ],
  },
  skillhub: {
    en: [
      "SkillHub was a client brief for an online-learning platform: a PDF spec and four mockups. I built the web MVP — three cabinets for student, teacher and admin, courses and lessons, homework with grading, certificates, payments, notifications and live classes. The mobile app is the next stage.",
      "The live classes are real WebRTC. The teacher's browser sends one stream to each student — a mesh, fine for a small group — and the handshake goes through a Convex table instead of a separate signalling server. Without a camera the teacher gets a demo screensaver, so a demo never shows a black box.",
      "Authorisation is my own token sessions with role checks in every server function rather than a library, because three roles see the same data from three angles. Two Convex surprises shaped the code: field names in a response can't be Cyrillic, and the server runs in UTC, so «today at 19:00» in the demo data is counted from midnight in UTC+5.",
      "Payments through Kaspi and Halyk are a demo; everything else works against a real backend. The stand has one-click demo logins for each role.",
    ],
    ru: [
      "SkillHub — клиентский заказ на платформу онлайн-обучения: ТЗ в PDF и четыре макета. Я собрал веб-MVP — три кабинета для ученика, преподавателя и админа, курсы и уроки, домашки с проверкой, сертификаты, оплаты, уведомления и живые эфиры. Мобильное приложение — следующий этап.",
      "Эфиры — настоящий WebRTC. Браузер преподавателя отправляет поток каждому ученику — mesh, для небольшой группы этого хватает, — а рукопожатие идёт через таблицу в Convex вместо отдельного сигнального сервера. Без камеры у преподавателя включается демо-заставка, чтобы демо никогда не показывало чёрный квадрат.",
      "Авторизация — свои токен-сессии с проверкой роли в каждой серверной функции, а не библиотека: три роли смотрят на одни данные с трёх сторон. Код сформировали два сюрприза Convex: имена полей в ответе не могут быть кириллицей, а сервер живёт в UTC, поэтому «сегодня в 19:00» в демо-данных считается от полуночи по UTC+5.",
      "Оплаты через Kaspi и Halyk — демо, всё остальное работает на настоящем бэкенде. На стенде есть вход в один клик для каждой роли.",
    ],
    kk: [
      "SkillHub — онлайн-оқыту платформасына клиенттің тапсырысы: PDF-тегі техникалық тапсырма және төрт макет. Мен веб-MVP құрдым — оқушы, мұғалім және әкімші үшін үш кабинет, курстар мен сабақтар, тексерілетін үй тапсырмалары, сертификаттар, төлемдер, хабарландырулар және тікелей эфирдегі сабақтар. Мобильді қосымша — келесі кезең.",
      "Тікелей сабақтар — нағыз WebRTC. Мұғалімнің браузері әр оқушыға бір ағын жібереді — бұл mesh, шағын топқа жеткілікті, — ал байланыс орнату бөлек сигнал серверінің орнына Convex кестесі арқылы жүреді. Камера болмаса, мұғалімде демо-заставка қосылады, сондықтан демо ешқашан қара шаршы көрсетпейді.",
      "Авторизация — кітапхана емес, әр серверлік функцияда рөлді тексеретін өзімнің токен-сессияларым, өйткені үш рөл бір деректерге үш түрлі қырынан қарайды. Кодты Convex-тің екі тосын ерекшелігі қалыптастырды: жауаптағы өріс аттары кириллица бола алмайды, ал сервер UTC бойынша жұмыс істейді, сондықтан демо-деректердегі «бүгін 19:00-де» UTC+5 бойынша түн ортасынан есептеледі.",
      "Kaspi және Halyk арқылы төлемдер — демо, қалғанының бәрі нақты бэкендпен жұмыс істейді. Стендте әр рөл үшін бір басумен демо-кіру бар.",
    ],
  },
  agentix: {
    en: [
      "Built for the zhezHACK pitch: an AI salesperson that answers a small business's clients in WhatsApp in Kazakh and Russian, takes the order and sends a Kaspi payment link, plus a cabinet where the owner sees chats, orders and what the AI said.",
      "Convex behind both the cabinet and the WhatsApp Cloud API webhook, an Astro landing page in front. Owners get Telegram notifications and a daily summary; sums in orders are checked in code, not trusted to the model.",
    ],
    ru: [
      "Сделано к питчу zhezHACK: ИИ-продавец, который отвечает клиентам малого бизнеса в WhatsApp на казахском и русском, принимает заказ и присылает ссылку на оплату Kaspi, плюс кабинет, где владелец видит чаты, заказы и что сказал ИИ.",
      "Convex за кабинетом и вебхуком WhatsApp Cloud API, лендинг на Astro впереди. Владельцу приходят уведомления и ежедневная сводка в Telegram; суммы в заказах проверяет код, а не модель.",
    ],
    kk: [
      "zhezHACK питчіне жасалды: шағын бизнестің клиенттеріне WhatsApp-та қазақ және орыс тілдерінде жауап беретін, тапсырысты қабылдап, Kaspi төлем сілтемесін жіберетін ЖИ-сатушы, сондай-ақ иесі чаттарды, тапсырыстарды және ЖИ не айтқанын көретін кабинет.",
      "Кабинеттің де, WhatsApp Cloud API вебхугінің де артында Convex тұр, алдында — Astro-дағы лендинг. Иелеріне Telegram-да хабарландырулар мен күнделікті жиынтық келеді; тапсырыстардағы сомаларды модельге сеніп қоймай, код тексереді.",
    ],
  },
  bauyrdaq: {
    en: [
      "A QR menu for Bauyrdaq, a Kazakh fast-food cafe. The QR codes are already printed, so the address can never change — everything else moved underneath it: the menu now lives in Cloudflare D1, and the old host only proxies the API.",
      "The owners edit prices and photos in an admin panel. The menu is one versioned document, so two people editing at once get a conflict instead of silently overwriting each other, and the last hundred versions are kept for rollback.",
    ],
    ru: [
      "QR-меню для Bauyrdaq, казахского фастфуда. QR-коды уже напечатаны, поэтому адрес менять нельзя никогда — всё остальное переехало под ним: меню теперь живёт в Cloudflare D1, а старый хостинг только проксирует API.",
      "Владельцы меняют цены и фото в админке. Меню — один документ с версией, поэтому двое, правящих одновременно, получают конфликт, а не тихо затирают друг друга, и последние сто версий хранятся для отката.",
    ],
    kk: [
      "Қазақ фастфуд кафесі Bauyrdaq үшін QR-мәзір. QR-кодтар басылып қойған, сондықтан мекенжай ешқашан өзгермеуі керек — қалғанының бәрі оның астында көшті: мәзір енді Cloudflare D1-де тұрады, ал ескі хостинг тек API-ді проксилейді.",
      "Иелері бағалар мен фотоларды әкімші панелінде өзгертеді. Мәзір — нұсқасы бар бір құжат, сондықтан бір уақытта өңдеп жатқан екі адам бір-бірінің өзгерісін үнсіз өшіріп тастамай, қақтығыс туралы хабар алады, ал соңғы жүз нұсқа кері қайтару үшін сақталады.",
    ],
  },
  "hr-komanda": {
    en: [
      "A client spec and 24 mockups for an HR platform covering the whole path of a person through a company: vacancies, testing, interviews, offers, onboarding, employee records. Nine roles, two languages — Russian and Kazakh — and a cabinet for the candidate.",
      "The codebase is split into modules that each own their server functions, seed data, routes and translations, so several agents could build it in parallel without stepping on each other. The whole demo is live, with one-click logins for every role.",
    ],
    ru: [
      "ТЗ и 24 макета HR-платформы на весь путь человека через компанию: вакансии, тестирование, собеседования, офферы, адаптация, кадровые данные. Девять ролей, два языка — русский и казахский — и кабинет кандидата.",
      "Код разбит на модули, у каждого свои серверные функции, сиды, маршруты и переводы, чтобы несколько агентов могли строить его параллельно, не мешая друг другу. Всё демо живое, с входом в один клик для каждой роли.",
    ],
    kk: [
      "Клиенттің техникалық тапсырмасы мен 24 макеті: адамның компаниядағы бүкіл жолын қамтитын HR-платформа — вакансиялар, тестілеу, сұхбаттар, офферлер, бейімдеу, кадрлық деректер. Тоғыз рөл, екі тіл — орыс және қазақ — және кандидат кабинеті.",
      "Код модульдерге бөлінген, әрқайсысының өз серверлік функциялары, бастапқы деректері, маршруттары мен аудармалары бар, сондықтан бірнеше агент оны бір-біріне кедергі келтірмей қатар құра алды. Бүкіл демо жұмыс істеп тұр, әр рөлге бір басумен кіруге болады.",
    ],
  },
  skillora: {
    en: [
      "An EdTech MVP built from a client's spec and mockups before the backend existed: lessons stream as HLS with the viewer's email as a watermark, homework is submitted and graded, certificates come out as PDFs.",
      "The data lives in the browser for now, synced between tabs, so a teacher and a student can sit side by side in two tabs — including a real WebRTC live class signalled over BroadcastChannel.",
    ],
    ru: [
      "EdTech-MVP по ТЗ и макетам клиента, собранный до появления бэкенда: уроки идут в HLS с email зрителя водяным знаком, домашки сдаются и проверяются, сертификаты выходят в PDF.",
      "Данные пока живут в браузере и синхронизируются между вкладками, поэтому преподаватель и ученик могут сидеть рядом в двух вкладках — включая настоящий WebRTC-эфир с сигналингом через BroadcastChannel.",
    ],
    kk: [
      "Бэкенд әлі жоқ кезде клиенттің техникалық тапсырмасы мен макеттері бойынша құрылған EdTech-MVP: сабақтар HLS форматында көрерменнің email-і су таңбасы ретінде қойылып беріледі, үй тапсырмалары тапсырылып, тексеріледі, сертификаттар PDF түрінде шығады.",
      "Деректер әзірге браузерде сақталып, қойындылар арасында синхрондалады, сондықтан мұғалім мен оқушы екі қойындыда қатар отыра алады — соның ішінде BroadcastChannel арқылы сигнал алмасатын нағыз WebRTC тікелей сабағында да.",
    ],
  },
  karman: {
    en: [
      "A money tracker for myself that I actually keep using because I don't type into it. I say «coffee twelve hundred, taxi two and a half thousand», Whisper transcribes it, and a model splits it into entries with categories.",
      "It's a PWA, tenge only, and the data never leaves the phone — IndexedDB, no account. It shows how much I can spend today from the month's budget and what's left of income by the 50/30/20 rule.",
    ],
    ru: [
      "Учёт денег для себя, которым я правда пользуюсь, потому что ничего в него не печатаю. Говорю «кофе тысяча двести, такси две пятьсот» — Whisper расшифровывает, а модель раскладывает на записи с категориями.",
      "Это PWA, только тенге, данные никогда не покидают телефон — IndexedDB, без аккаунта. Показывает, сколько можно потратить сегодня из бюджета месяца и что остаётся от дохода по правилу 50/30/20.",
    ],
    kk: [
      "Өзіме арналған ақша есебі: оны шынымен қолданып жүрмін, өйткені оған ештеңе термеймін. «Кофе мың екі жүз, такси екі мың бес жүз» деймін — Whisper оны мәтінге айналдырады, ал модель санаттары бар жазбаларға бөледі.",
      "Бұл PWA, тек теңгемен, ал деректер телефоннан ешқашан шықпайды — IndexedDB, аккаунтсыз. Айлық бюджеттен бүгін қанша жұмсауға болатынын және 50/30/20 ережесі бойынша табыстан не қалатынын көрсетеді.",
    ],
  },
  "life-secretary": {
    en: [
      "My own secretary in Telegram: I send a voice note, a text or a photo, and it becomes tasks, calendar events and notes, with a plan in the morning, a wrap-up in the evening and reminders in between. Events go straight into Google Calendar.",
      "It runs on a Cloudflare Worker with one Durable Object holding the state, a durable queue and the alarms. The model on Groq only understands; a deterministic planner decides. The model makes one tool call per turn, which lost items from long voice notes, so it now answers with a single JSON of all actions — and an eval of real phrases keeps it honest.",
    ],
    ru: [
      "Мой личный секретарь в Telegram: отправляю голосовое, текст или фото — получаются задачи, события в календаре и заметки, утром план, вечером итоги, между ними напоминания. События сразу попадают в Google Календарь.",
      "Работает на Cloudflare Worker с одним Durable Object, где лежат состояние, надёжная очередь и будильники. Модель на Groq только понимает, решает детерминированный планировщик. Модель делает один вызов инструмента за ход и теряла пункты из длинных голосовых, поэтому теперь отвечает одним JSON со всеми действиями — а eval на настоящих фразах держит её в рамках.",
    ],
    kk: [
      "Telegram-дағы жеке хатшым: дауыстық хабарлама, мәтін немесе фото жіберемін — ол тапсырмаларға, күнтізбе оқиғаларына және жазбаларға айналады; таңертең жоспар, кешке қорытынды, арасында еске салғыштар. Оқиғалар бірден Google Calendar-ға түседі.",
      "Ол Cloudflare Worker-де жұмыс істейді: күйді, сенімді кезекті және оятқыштарды бір Durable Object сақтайды. Groq-тағы модель тек түсінеді, ал шешімді детерминистік жоспарлаушы қабылдайды. Модель бір жүрісте бір ғана құрал шақыратын, сол себепті ұзын дауыстық хабарламалардағы пункттер жоғалып кететін, сондықтан енді ол барлық әрекетті бір JSON-мен қайтарады — ал нақты сөйлемдерден жасалған eval оны бақылауда ұстайды.",
    ],
  },
  "alaska-offers": {
    en: [
      "A CRM that looks for summer work for me and a few student friends on J-1 visas. It searches Google Places for businesses in Alaskan towns, reads their sites with an AI model to find the right email, scores them and sends a personal letter from me.",
      "Places is used in its free ID-only mode, with paid details fetched once per new business, and rejected ones are remembered so they're never paid for twice. Replies and progress come to a Telegram bot.",
    ],
    ru: [
      "CRM, которая ищет летнюю работу мне и паре друзей-студентов по визе J-1. Ищет бизнесы в городах Аляски через Google Places, читает их сайты ИИ-моделью, чтобы найти нужный email, оценивает и отправляет личное письмо от моего имени.",
      "Places используется в бесплатном режиме «только ID», платные детали запрашиваются один раз на новый бизнес, а отсеянные запоминаются, чтобы никогда не платить за них дважды. Ответы и прогресс приходят в Telegram-бота.",
    ],
    kk: [
      "Маған және J-1 визасымен жүрген бірнеше студент досыма жазғы жұмыс іздейтін CRM. Ол Google Places арқылы Аляска қалаларындағы бизнестерді іздейді, дұрыс email-ді табу үшін олардың сайттарын ЖИ-модельмен оқиды, бағалайды және менің атымнан жеке хат жібереді.",
      "Places-тің тек ID қайтаратын тегін режимі қолданылады, ақылы мәліметтер әр жаңа бизнеске бір рет сұралады, ал іріктеуден өтпегендері есте сақталады, сондықтан олар үшін ешқашан екі рет төленбейді. Жауаптар мен жұмыс барысы Telegram-ботқа келеді.",
    ],
  },
  cargoruqsat: {
    en: [
      "Trucks crossing from Kazakhstan to China book a place in the border queue online, and the good dates go in minutes. This bot watches two crossings — Nur Zholy–Khorgos and Kalzhat–Dulaty — and grabs the earliest date the moment it appears.",
      "The free places turned out to be visible without logging in, so monitoring never touches the client's account. The site recalculates about every twenty minutes, so the bot sleeps until the next expected refresh, and it counts booking attempts, because five unfinished ones in a day block the account for three hours.",
    ],
    ru: [
      "Грузовики, идущие из Казахстана в Китай, бронируют место в очереди на границе онлайн, и хорошие даты уходят за минуты. Этот бот следит за двумя переходами — Нур Жолы – Хоргос и Калжат – Дулаты — и забирает самую раннюю дату, как только она появляется.",
      "Свободные места оказались видны без входа, поэтому мониторинг вообще не трогает аккаунт клиента. Сайт пересчитывается примерно раз в двадцать минут, и бот спит до следующего ожидаемого обновления, а попытки брони считает: пять незавершённых за сутки блокируют аккаунт на три часа.",
    ],
    kk: [
      "Қазақстаннан Қытайға өтетін жүк көліктері шекарадағы кезектен онлайн орын брондайды, ал қолайлы күндер бірнеше минутта таусылады. Бұл бот екі өткелді — Нұр Жолы – Қорғас және Қалжат – Дулаты — бақылап, ең ерте күн пайда болған сәтте оны алып қояды.",
      "Бос орындар жүйеге кірмей-ақ көрінетін болып шықты, сондықтан мониторинг клиенттің аккаунтына мүлде тиіспейді. Сайт шамамен жиырма минут сайын қайта есептеледі, сондықтан бот келесі күтілетін жаңартуға дейін ұйықтайды, әрі брондау әрекеттерін санайды, өйткені бір тәулікте аяқталмаған бес әрекет аккаунтты үш сағатқа бұғаттайды.",
    ],
  },
  "focus-bali": {
    en: [
      "A landing page for a closed nine-day VIP tour to Bali, in Kazakh for a Kazakh-speaking audience: the programme day by day, the villa, the yacht, the experts who travel with the group, and the price.",
      "The hero is a video cut clean of any baked-in text, with the typography set on top so it stays sharp. Images I didn't have were generated, and the fonts were chosen for full Kazakh coverage.",
    ],
    ru: [
      "Лендинг закрытого девятидневного VIP-тура на Бали, на казахском для казахоязычной аудитории: программа по дням, вилла, яхта, эксперты, которые едут с группой, и цена.",
      "Первый экран — видео, очищенное от вшитого текста, а типографика поставлена поверх, чтобы оставаться чёткой. Недостающие картинки сгенерированы, шрифты подобраны с полным покрытием казахских букв.",
    ],
    kk: [
      "Балиге тоғыз күндік жабық VIP-турдың лендингі, қазақ тілді аудиторияға арналып қазақша жасалған: күн бойынша бағдарлама, вилла, яхта, топпен бірге баратын сарапшылар және баға.",
      "Бірінші экран — ішіне енгізілген мәтіннен тазартылған бейне, ал типографика анық тұруы үшін оның үстіне қойылған. Менде жоқ суреттер генерацияланды, ал қаріптер қазақ әріптерін толық қамтитындай таңдалды.",
    ],
  },
  kerege: {
    en: [
      "A site for KEREGE, a showroom of decorative wall panels in Shymkent and Almaty. It's deliberately not a shop: three actions — write on WhatsApp, get a route to the showroom, become a partner — and prices are discussed in chat.",
      "The catalogue photos came from different shoots, so I wrote a script that evens out their backgrounds to one tone and feathers the edges, and the catalogue stopped looking like a collage.",
    ],
    ru: [
      "Сайт для KEREGE — шоурума декоративных стеновых панелей в Шымкенте и Алматы. Это намеренно не магазин: три действия — написать в WhatsApp, построить маршрут до шоурума, стать партнёром, — а цены обсуждаются в чате.",
      "Фото каталога были с разных съёмок, поэтому я написал скрипт, который выравнивает их фон в один тон и растушёвывает края, — каталог перестал выглядеть коллажем.",
    ],
    kk: [
      "Шымкент пен Алматыдағы сәндік қабырға панельдерінің шоурумы KEREGE үшін сайт. Ол әдейі дүкен емес: үш әрекет — WhatsApp-қа жазу, шоурумға дейін маршрут алу, серіктес болу, — ал бағалар чатта талқыланады.",
      "Каталог фотолары әртүрлі түсірілімдерден алынған, сондықтан олардың фонын бір реңкке келтіріп, шеттерін жұмсартатын скрипт жаздым — каталог коллажға ұқсамай қалды.",
    ],
  },
  tenderai: {
    en: [
      "The interface of a B2B tender platform, rebuilt from a v0 export to a written spec and adapted to Kazakhstan: tenge, and the state, Samruk-Kazyna and commercial procurement sources instead of the Russian laws in the spec.",
      "Lots move across a kanban, each tender opens in a modal on top of the board or as its own page from a direct link, and an AI analysis of every lot is simulated. 93 unit tests and 45 end-to-end tests.",
    ],
    ru: [
      "Интерфейс B2B-платформы тендеров, пересобранный из экспорта v0 по письменному ТЗ и адаптированный под Казахстан: тенге и источники — госзакуп, Самрук-Казына и коммерческие закупки — вместо российских законов из ТЗ.",
      "Лоты двигаются по канбану, каждый тендер открывается модалкой поверх доски или отдельной страницей по прямой ссылке, ИИ-анализ лота симулируется. 93 юнит-теста и 45 end-to-end.",
    ],
    kk: [
      "B2B тендер платформасының интерфейсі: v0 экспортынан жазбаша техникалық тапсырма бойынша қайта құрылып, Қазақстанға бейімделген — теңге, ал ТТ-дағы ресей заңдарының орнына мемлекеттік сатып алу, Самұрық-Қазына және коммерциялық сатып алу дереккөздері.",
      "Лоттар канбан бойынша жылжиды, әр тендер тақтаның үстінде модаль терезеде немесе тікелей сілтеме бойынша жеке бет ретінде ашылады, ал әр лоттың ЖИ-талдауы симуляцияланады. 93 юнит-тест және 45 end-to-end тест.",
    ],
  },
  "bereke-auto": {
    en: [
      "A fleet-rental company's CRM, inherited after its developer vanished, with the source only on the server. Kaspi invoices to drivers had stopped arriving, and before that some went to drivers whose contracts were already closed.",
      "Reading the system through its own API: the Kaspi session died because someone logged into the cashier's account from another device, and closed contracts kept billing because the driver fell back to a per-driver daily amount that was never reset. Private client work, so no screenshots.",
    ],
    ru: [
      "CRM компании по аренде авто, доставшаяся после исчезнувшего разработчика, с исходниками только на сервере. Счета Kaspi водителям перестали приходить, а до этого часть уходила тем, у кого договор уже закрыт.",
      "Разобрал систему через её же API: сессия Kaspi умирала, потому что кто-то входил в аккаунт кассира с другого устройства, а закрытые договоры продолжали выставлять счета, потому что водитель откатывался на личную ежедневную сумму, которую никто не обнулял. Закрытая клиентская работа, поэтому без скриншотов.",
    ],
    kk: [
      "Автокөлік паркін жалға беретін компанияның CRM жүйесі: әзірлеушісі жоғалып кеткеннен кейін мұраға қалған, бастапқы коды тек серверде. Жүргізушілерге Kaspi шоттары келмей қалған, ал оған дейін кейбірі келісімшарты жабылып қойған жүргізушілерге жіберілген.",
      "Жүйені оның өз API-і арқылы оқып шықтым: Kaspi сессиясы біреу кассир аккаунтына басқа құрылғыдан кіргендіктен өшіп қалған, ал жабылған келісімшарттар бойынша шоттар шыға берген, өйткені жүргізуші ешқашан нөлденбеген жеке күнделікті сомаға қайта оралып отырған. Бұл жабық клиенттік жұмыс, сондықтан скриншоттар жоқ.",
    ],
  },
  "story-shorts": {
    en: [
      "A pipeline for vertical story videos: give it a topic, and Claude writes the script and the scenes as Remotion components, edge-tts voices it, ffmpeg mixes the music under the voice, Remotion renders, and a QC step checks the result.",
      "The hard part was timing. The speech engine's word timestamps run up to 135 ms ahead of the actual sound depending on the speaking rate, so the pipeline calibrates them per episode from the silences in the audio.",
    ],
    ru: [
      "Конвейер вертикальных видео-историй: даёшь тему — Claude пишет сценарий и сцены как компоненты Remotion, edge-tts озвучивает, ffmpeg сводит музыку под голос, Remotion рендерит, а шаг QC проверяет результат.",
      "Самым сложным оказался тайминг. Метки слов из синтеза речи опережают реальный звук до 135 мс в зависимости от темпа, поэтому конвейер калибрует их на каждый эпизод по паузам в аудио.",
    ],
    kk: [
      "Тік бейне-әңгімелерге арналған пайплайн: тақырып бересің — Claude сценарий мен сахналарды Remotion компоненттері ретінде жазады, edge-tts дыбыстайды, ffmpeg музыканы дауыстың астына араластырады, Remotion рендерлейді, ал QC қадамы нәтижені тексереді.",
      "Ең қиыны тайминг болды. Сөйлеу синтезі берген сөздердің уақыт белгілері сөйлеу қарқынына қарай нақты дыбыстан 135 мс-қа дейін озып кетеді, сондықтан пайплайн оларды әр эпизод үшін аудиодағы үзілістер бойынша калибрлейді.",
    ],
  },
  "kommo-mcp": {
    en: [
      "An MCP server that lets Claude and other assistants work with a Kommo CRM account: 23 tools for leads, contacts, companies, tasks and notes, plus read-only pipelines, users and custom fields. Deleting is deliberately not among them.",
      "It ships twice from the same tool logic: as a local server over stdio and as a remote one on a Cloudflare Worker with Durable Objects.",
    ],
    ru: [
      "MCP-сервер, через который Claude и другие ассистенты работают с аккаунтом Kommo CRM: 23 инструмента для сделок, контактов, компаний, задач и заметок, плюс только чтение воронок, пользователей и полей. Удаления среди них намеренно нет.",
      "Поставляется дважды из одной и той же логики инструментов: локальным сервером по stdio и удалённым — на Cloudflare Worker с Durable Objects.",
    ],
    kk: [
      "Claude мен басқа ассистенттерге Kommo CRM аккаунтымен жұмыс істеуге мүмкіндік беретін MCP-сервер: мәмілелер, контактілер, компаниялар, тапсырмалар және жазбалар үшін 23 құрал, оған қоса воронкаларды, пайдаланушыларды және қосымша өрістерді тек оқу. Жою әдейі қосылмаған.",
      "Ол бір құралдар логикасынан екі түрде шығады: stdio арқылы жұмыс істейтін жергілікті сервер және Durable Objects бар Cloudflare Worker-дегі қашықтағы сервер.",
    ],
  },
  "dramify-bot": {
    en: [
      "For an animation studio that makes films about couples: when a deal reaches the «Script» stage, the bot asks the client for their love story in Telegram, then writes a strict frame-by-frame brief with a fixed prompt and puts it into the CRM deal with a review task.",
      "Each deal has its own Durable Object with the conversation and a silence timer. The brief is validated and gets one corrective retry; if it still fails, a person takes over.",
    ],
    ru: [
      "Для студии, которая делает анимационные ролики о парах: когда сделка доходит до этапа «Сценарий», бот просит у клиента историю любви в Telegram, пишет строгое покадровое ТЗ по фиксированному промпту и кладёт его в сделку CRM с задачей на проверку.",
      "У каждой сделки свой Durable Object с диалогом и таймером тишины. ТЗ проверяется и получает одну попытку исправления; если и она не прошла — подключается человек.",
    ],
    kk: [
      "Жұптар туралы анимациялық фильмдер жасайтын студияға арналған: мәміле «Сценарий» кезеңіне жеткенде, бот клиенттен Telegram-да олардың махаббат тарихын сұрайды, содан кейін бекітілген промпт бойынша қатаң кадрма-кадр бриф жазып, оны тексеру тапсырмасымен бірге CRM-дегі мәмілеге салады.",
      "Әр мәміленің диалогы мен үнсіздік таймері сақталатын өз Durable Object-і бар. Бриф тексеріледі және бір рет түзетіп қайталау мүмкіндігін алады; содан кейін де өтпесе, іске адам кіріседі.",
    ],
  },
  topbir: {
    en: [
      "A public pay-to-rank leaderboard: companies pay through Stripe Checkout to stand higher, and the minimum to overtake is the leader's total plus a dollar. No accounts at all.",
      "Only the Stripe webhook moves a company's total, money is kept in cents, and ties go to whoever claimed first.",
    ],
    ru: [
      "Публичный лидерборд «плати и поднимайся»: компании платят через Stripe Checkout, чтобы стоять выше, а минимальная цена обгона — сумма лидера плюс доллар. Без аккаунтов вообще.",
      "Сумму компании двигает только вебхук Stripe, деньги хранятся в центах, а при равенстве выше тот, кто заплатил раньше.",
    ],
    kk: [
      "«Төле де, жоғарыла» қағидасымен жұмыс істейтін ашық көшбасшылар тақтасы: компаниялар жоғары тұру үшін Stripe Checkout арқылы төлейді, ал басып озудың ең төменгі бағасы — көшбасшының сомасы плюс бір доллар. Аккаунттар мүлде жоқ.",
      "Компанияның сомасын тек Stripe вебхугі өзгертеді, ақша центпен сақталады, ал сомалар тең болса, бірінші төлеген жоғары тұрады.",
    ],
  },
  higgsapi: {
    en: [
      "A team entry for the Higgsfield contest: an AI video editor forked from Diffusion Studio. I was on the frontend and the UX/UI.",
      "My part was the AI-edit flow and a comparison curtain that slides between the original clip and the AI variation, in SolidJS with Kobalte.",
    ],
    ru: [
      "Командная работа на конкурс Higgsfield: ИИ-видеоредактор на основе Diffusion Studio. Я отвечал за фронтенд и UX/UI.",
      "Моя часть — сценарий ИИ-правок и шторка сравнения, которая ездит между исходным клипом и вариантом от ИИ, на SolidJS с Kobalte.",
    ],
    kk: [
      "Higgsfield байқауына арналған командалық жұмыс: Diffusion Studio негізінде жасалған ЖИ-бейнередактор. Мен фронтенд пен UX/UI-ға жауап бердім.",
      "Менің бөлігім — ЖИ-түзету сценарийі және бастапқы клип пен ЖИ-нұсқаның арасында жылжитын салыстыру шымылдығы; SolidJS пен Kobalte-де жазылған.",
    ],
  },
  "threads-botty": {
    en: [
      "A Node CLI with no dependencies for the Threads API: OAuth, posting, replies and token refresh from the terminal.",
      "The bug worth remembering: OAuth returns the user id as a number larger than JavaScript can hold, so JSON.parse rounded it and every later request failed. A big-int-safe parser fixed it.",
    ],
    ru: [
      "Node CLI без зависимостей для API Threads: OAuth, посты, ответы и продление токена из терминала.",
      "Баг, который стоит помнить: OAuth отдаёт id пользователя числом больше, чем помещается в JavaScript, JSON.parse его округлял — и все следующие запросы падали. Починил парсером, безопасным для больших чисел.",
    ],
    kk: [
      "Threads API-іне арналған тәуелділіксіз Node CLI: OAuth, жариялау, жауаптар және токенді жаңарту — бәрі терминалдан.",
      "Есте сақтауға тұрарлық баг: OAuth пайдаланушы id-ін JavaScript сыйғыза алмайтын үлкен сан ретінде қайтарады, сондықтан JSON.parse оны дөңгелектеп жіберді де, кейінгі барлық сұраныстар құлады. Үлкен сандарға қауіпсіз парсер мәселені шешті.",
    ],
  },
  jobfinder: {
    en: [
      "A personal pipeline that looks for fully remote jobs open to someone in Kazakhstan: discovery across job boards, enrichment, and scoring against my CV.",
      "The gates are soft on purpose — a job is only blocked by an explicit restriction, not by missing data — and the facts it may use about me are pulled from the CV by regular expressions, not by a model.",
    ],
    ru: [
      "Личный конвейер, который ищет полностью удалённые вакансии, открытые для человека из Казахстана: сбор с площадок, обогащение и оценка по моему резюме.",
      "Фильтры намеренно мягкие — вакансию блокирует только явное ограничение, а не отсутствие данных, — а факты обо мне, которые можно использовать, достаются из резюме регулярками, а не моделью.",
    ],
    kk: [
      "Қазақстандағы адамға ашық, толық қашықтан істейтін жұмыстарды іздейтін жеке пайплайн: жұмыс сайттарынан жинау, деректерді байыту және менің түйіндемем бойынша бағалау.",
      "Сүзгілер әдейі жұмсақ: вакансияны деректердің жоқтығы емес, тек нақты шектеу ғана бөгейді, ал мен туралы пайдалануға болатын фактілер түйіндемеден модельмен емес, тұрақты өрнектер арқылы алынады.",
    ],
  },
};
