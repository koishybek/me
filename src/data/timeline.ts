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
  /** Course names grouped by year, shown in the details sheet. Names only — no grades. */
  courses?: Localized<{ title: string; groups: { label: string; items: string[] }[] }>;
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
      kk: {
        org: "Тәуелсіз практика",
        note: "фриланс / Қазақстандағы бизнеске арналған ЖИ-автоматтандыру",
        role: "Тәуелсіз AI-әзірлеуші",
        summary:
          "Қазақстандағы шағын және орта бизнеске арналған ЖИ-автоматтандыру, чат-боттар және веб-қосымшалар. Әр жобаны брифтен продакшнға дейін өзім жүргіземін.",
        details: [
          "Ақылы өнімдерді басынан аяғына дейін жасаймын: талаптар, әзірлеу, деплой және тапсыру.",
          "Интернет-дүкендер, ЖИ-ассистенттер, ішкі құралдар және компания сайттары.",
          "Клиенттер ұсыныс бойынша келеді.",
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
      kk: {
        org: "Ozen",
        note: "ЖИ арқылы музыка генерациялау платформасы / Алматы",
        role: "AI-инженер",
        summary:
          "Жұмыс істеп тұрған генерация пайплайнында модельдерді интеграциялау қабатын құрдым — 6+ модель, RAG және LLM-төреші — және қазақша-орысша мәтін корпусын 51 есе ұлғайттым.",
        details: [
          "6+ модельді біріктіретін генерация пайплайнын продакшнға шығардым: мәтін мен стильге — Claude, LLM-төреші және фолбэк ретінде — Gemini, Gemma, эмбеддингтер; аудионы талдау — Essentia, Demucs және pyannote; соңғы рендер — Suno.",
          "KZ/RU мәтін корпусын 51 есе ұлғайттым — 35-тен 1 806 тексерілген жазбаға дейін — толық автоматтандырылған пайплайнмен: docx/TTML талдау, екі дереккөз бойынша салыстырып тексеру, 1024 өлшемді эмбеддингтер, кесте бойынша скрапинг.",
          "Командамен бірге бэкендті (монолит және екі микросервис) құрдым: single-shot және best-of-N генерациясы, корпус бойынша RAG-іздеу және пайдаланушы белсенділігіне негізделген кері байланыс циклі.",
          "Генерация сапасын автоматты LLM-төрешімен баптадым: ~450 басынан аяғына дейінгі іске қосу, оның ~220-сы релиз алдында қайта бағаланды.",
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
      kk: {
        org: "Хакатондар мен байқаулар",
        note: "хакатондар / кейс-чемпионаттар",
        role: "Higgsfield Applications Contest жеңімпазы",
        summary:
          "Viral Trend Presets үшін $5 000 — Higgsfield API негізіндегі вирустық видеоэффектілер агрегаторы. Сонымен қатар Halyk OIY-да 120-дан 3-орын, MentoriaHUB-та 300-ден 3-орын және AgroHackathon-да 300-ден 4-орын.",
        details: [
          "Higgsfield Applications Contest жеңімпазы ($5 000) — Viral Trend Presets қосымшасымен.",
          "120 команданың ішінен 3-орын — Halyk OIY.",
          "300-ден 3-орын — MentoriaHUB, 8–11 сыныптарға арналған геймификацияланған Telegram Mini App.",
          "300-ден 4-орын — Kazakhstan AgroHackathon.",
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
      kk: {
        org: "Work & Travel USA",
        note: "J-1 бағдарламасы / АҚШ",
        role: "АҚШ-та жұмыспен өткен жаз",
        summary:
          "Тек ағылшынша сөйлейтін ортада толық жұмыс күнімен өткен маусым. Кейін одан SWAT шықты — келесі J-1 студенттеріне арналған жұмыс каталогы және табыс калькуляторы.",
        details: [
          "J-1 Work & Travel, 2025: тек ағылшын тілді ортада толық жұмыс күні.",
          "FLEX жылымен қоса АҚШ-та барлығы екі жыл — және ағылшын тілі C1 деңгейінде.",
          "Онда көргендерім SWAT-қа айналды: АҚШ-тағы маусымдық жұмыс және таза табысты шынайы есептейтін калькулятор.",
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
      kk: {
        org: "IoT-Exponenta",
        note: "өнеркәсіптік IoT / ақылды есепке алу",
        role: "Деректер және автоматтандыру инженері",
        summary:
          "~15 000 ақылды есептегіштен келген 2 000 000+ телеметрия жазбасы бойынша аномалияларды анықтау — дәлдігі ~92%, ал деректерді қолмен тексеру ~40%-ға азайды.",
        details: [
          "Деректерді қолмен тексеруді ~40%-ға қысқарттым және ақаулы құрылғыларды клиенттерден бұрын таптым — датчиктердің ағынды деректеріндегі аномалияларды анықтау модельдерімен (дәлдігі ~92%).",
          "~15 000 ақылды есепке алу құрылғысынан келген 2 000 000+ шикі телеметрия жазбасын Python ETL пайплайндарымен талдауға дайын деректер жиындарына айналдырдым.",
          "Деректерді қабылдау мен сұрыптауды қайта құрып, инциденттерді шешу уақытын ~30%-ға қысқарттым: валидация ережелері, автоматты белгілеу, басымдық бойынша кезектер.",
          "Тұрақты өңдеуді автоматтандыру арқылы аптасына ~10 сағат үнемдедім; бес адамнан тұратын командада жабдық, микробағдарлама және деректер бойынша жұмысты үйлестірдім.",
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
    courses: {
      en: {
        title: "Courses",
        groups: [
          {
            label: "1st year · 2024–2025",
            items: [
              "Principles of Programming I",
              "Principles of Programming II",
              "Discrete Structures",
              "Calculus 1",
              "Calculus 2",
              "Linear Algebra for Engineers",
              "Information and Communication Technologies",
              "History of Kazakhstan",
              "Social and Political Studies",
              "English (C1)",
              "Kazakh Language",
            ],
          },
          {
            label: "2nd year · 2025–2026",
            items: [
              "Algorithms and Data Structures",
              "Object-Oriented Programming and Design",
              "Databases",
              "Computer Architecture",
              "Web Development",
              "IT Infrastructure and Computer Networks",
              "Statistics",
              "Startup Acceleration",
              "Kazakh Language 2",
            ],
          },
          {
            label: "Now · autumn 2026",
            items: [
              "Fundamentals of Information Systems",
              "Software Development Tools",
              "Fundamentals of Cybersecurity",
              "Business Fundamentals for Information Systems",
              "Unreal Engine I",
              "Soft Skills in English",
            ],
          },
        ],
      },
      ru: {
        title: "Дисциплины",
        groups: [
          {
            label: "1 курс · 2024–2025",
            items: [
              "Принципы программирования I",
              "Принципы программирования II",
              "Дискретные структуры",
              "Исчисление 1",
              "Исчисление 2",
              "Линейная алгебра для инженеров",
              "Информационно-коммуникационные технологии",
              "История Казахстана",
              "Модуль социально-политических знаний",
              "Английский язык (C1)",
              "Казахский язык",
            ],
          },
          {
            label: "2 курс · 2025–2026",
            items: [
              "Алгоритмы и структуры данных",
              "Объектно-ориентированное программирование и дизайн",
              "Базы данных",
              "Архитектура компьютерных систем",
              "Веб-разработка",
              "ИТ-инфраструктура и компьютерные сети",
              "Статистика",
              "Акселерация стартапов",
              "Казахский язык 2",
            ],
          },
          {
            label: "Сейчас · осень 2026",
            items: [
              "Основы информационных систем",
              "Инструментальные средства разработки ПО",
              "Основы кибербезопасности",
              "Основы бизнеса для информационных систем",
              "Игровой движок Unreal I",
              "Развитие мягких навыков на английском языке",
            ],
          },
        ],
      },
      kk: {
        title: "Пәндер",
        groups: [
          {
            label: "1-курс · 2024–2025",
            items: [
              "Бағдарламалау негіздері I",
              "Бағдарламалау негіздері II",
              "Дискретті құрылымдар",
              "Математикалық талдау 1",
              "Математикалық талдау 2",
              "Инженерлерге арналған сызықтық алгебра",
              "Ақпараттық-коммуникациялық технологиялар",
              "Қазақстан тарихы",
              "Әлеуметтік-саяси білім модулі",
              "Ағылшын тілі (C1)",
              "Қазақ тілі",
            ],
          },
          {
            label: "2-курс · 2025–2026",
            items: [
              "Алгоритмдер және деректер құрылымдары",
              "Объектіге бағытталған бағдарламалау және жобалау",
              "Дерекқорлар",
              "Компьютерлік жүйелер архитектурасы",
              "Веб-әзірлеу",
              "IT инфрақұрылымы және компьютерлік желілер",
              "Статистика",
              "Стартаптарды акселерациялау",
              "Қазақ тілі 2",
            ],
          },
          {
            label: "Қазір · 2026 жылдың күзі",
            items: [
              "Ақпараттық жүйелер негіздері",
              "Бағдарламалық жасақтаманы әзірлеу құралдары",
              "Киберқауіпсіздік негіздері",
              "Ақпараттық жүйелерге арналған бизнес негіздері",
              "Unreal ойын қозғалтқышы I",
              "Ағылшын тілінде жұмсақ дағдыларды дамыту",
            ],
          },
        ],
      },
    },
    copy: {
      en: {
        org: "KBTU",
        note: "Kazakh-British Technical University / Almaty",
        role: "BSc Information Systems",
        summary:
          "Third year, graduating in 2028. Alongside it: a Junior ETL Developer certificate from TechOrda and everything else on this page.",
        details: [
          "BSc Information Systems, third year — expected 2028.",
          "Junior ETL Developer certificate, TechOrda (2026).",
          "Kazakh and Russian — native. English — C1.",
        ],
      },
      ru: {
        org: "КБТУ",
        note: "Казахстанско-Британский технический университет / Алматы",
        role: "Бакалавриат, информационные системы",
        summary:
          "Третий курс, выпуск в 2028. Параллельно — сертификат Junior ETL Developer от TechOrda и всё остальное на этой странице.",
        details: [
          "Бакалавриат «Информационные системы», третий курс — выпуск в 2028.",
          "Сертификат Junior ETL Developer, TechOrda (2026).",
          "Казахский и русский — родные. Английский — C1.",
        ],
      },
      kk: {
        org: "ҚБТУ",
        note: "Қазақстан-Британ техникалық университеті / Алматы",
        role: "Бакалавриат, ақпараттық жүйелер",
        summary:
          "Үшінші курс, 2028 жылы бітіремін. Оқумен қатар — TechOrda-ның Junior ETL Developer сертификаты және осы беттегі қалғанның бәрі.",
        details: [
          "«Ақпараттық жүйелер» бакалавриаты, үшінші курс — 2028 жылы бітіремін.",
          "Junior ETL Developer сертификаты, TechOrda (2026).",
          "Қазақ және орыс тілдері — ана тілдерім. Ағылшын тілі — C1.",
        ],
      },
    },
  },
  {
    id: "school",
    head: "cowboy",
    start: { y: 2018 },
    end: { y: 2024 },
    related: [],
    copy: {
      en: {
        org: "NIS Karaganda",
        note: "Nazarbayev Intellectual School · a FLEX year in Iowa",
        role: "High school",
        summary:
          "Six years at Nazarbayev Intellectual School in Karaganda, graduating in 2024. In 2021–2022 I spent a fully funded FLEX year at Dubuque Senior High School in Iowa — it taught me to be independent, open-minded and comfortable in new environments.",
        details: [
          "Nazarbayev Intellectual School, Karaganda — 2018–2024.",
          "FLEX — a fully funded U.S. Department of State exchange: the 2021–2022 school year at Dubuque Senior High School, Dubuque, Iowa.",
          "The first of two stretches in the U.S.; the second was Work & Travel in 2025.",
        ],
      },
      ru: {
        org: "НИШ Караганда",
        note: "Назарбаев Интеллектуальная школа · год FLEX в Айове",
        role: "Школа",
        summary:
          "Шесть лет в Назарбаев Интеллектуальной школе в Караганде, выпуск в 2024. В 2021–2022 — полностью оплаченный год по программе FLEX в Dubuque Senior High School в Айове: он научил меня самостоятельности, открытости и спокойствию в незнакомой среде.",
        details: [
          "Назарбаев Интеллектуальная школа, Караганда — 2018–2024.",
          "FLEX — полностью оплаченная программа обмена Госдепартамента США: 2021–2022 учебный год в Dubuque Senior High School (Дубьюк, Айова).",
          "Первый из двух периодов в США; второй — Work & Travel в 2025.",
        ],
      },
      kk: {
        org: "НЗМ Қарағанды",
        note: "Назарбаев Зияткерлік мектебі · Айовадағы FLEX жылы",
        role: "Мектеп",
        summary:
          "Қарағандыдағы Назарбаев Зияткерлік мектебінде алты жыл оқып, 2024 жылы бітірдім. 2021–2022 жылдары FLEX бағдарламасымен Айовадағы Dubuque Senior High School-да толық қаржыландырылған бір жыл оқыдым — ол мені дербестікке, ашықтыққа және бейтаныс ортада еркін жүруге үйретті.",
        details: [
          "Назарбаев Зияткерлік мектебі, Қарағанды — 2018–2024.",
          "FLEX — АҚШ Мемлекеттік департаментінің толық қаржыландырылған алмасу бағдарламасы: 2021–2022 оқу жылы Dubuque Senior High School-да (Дубьюк, Айова).",
          "АҚШ-та болған екі кезеңнің біріншісі; екіншісі — 2025 жылғы Work & Travel.",
        ],
      },
    },
  },
];

/** Heads on the home stage: step 0 is the introduction, then one per chapter. */
export const STAGE_HEADS: HeadKey[] = ["neutral", ...timeline.map((item) => item.head)];

/** The chapter a project belongs to, if it belongs to one. */
export const chapterFor = (slug: string) => timeline.find((t) => t.related.includes(slug));
