/**
 * Copy for /q — the landing page of Q, a Chrome extension that prompts answers
 * during video calls. English is the source; Russian and Kazakh are translations.
 *
 * Facts here come from the Q repository (job projects/Q): the 2–3 s figure is the
 * measured time from the end of a question to the first words of a hint on the
 * deployed server (09.12.2026), Kazakh speech recognition is not yet verified,
 * audio is not stored, Groq transcribes and OpenAI is the fallback.
 */
import type { Localized } from "./projects";

/** Waitlist endpoint (Convex HTTP action in the Q project). Public by design. */
export const Q_WAITLIST_URL = "https://strong-meadowlark-310.convex.site/waitlist";

export type QRole = "interview" | "sales" | "other";

type DemoScene = {
  mode: string;
  them: string;
  them_role: string;
  you: string;
  heard: string;
  label: string;
  topic: string;
  points: string[];
  sayLabel: string;
  /** `[…]` marks a blank the person fills in themselves. */
  say: string;
  source: string;
  seconds: string;
};

export type QCopy = {
  meta: { title: string; description: string };
  nav: { how: string; modes: string; faq: string; join: string; by: string };
  hero: { title: string; lede: string; secondary: string };
  /** The section with the full call demo. */
  live: { title: string; body: string };
  form: {
    email: string;
    emailPlaceholder: string;
    role: string;
    roles: Record<QRole, string>;
    submit: string;
    sending: string;
    done: string;
    already: string;
    badEmail: string;
    failed: string;
    note: string;
    privacy: string;
  };
  demo: {
    status: { listening: string; thinking: string; hint: string };
    listening: string;
    question: string;
    you: string;
    scenes: [DemoScene, DemoScene];
  };
  how: { title: string; steps: { title: string; body: string }[] };
  modes: { title: string; items: { name: string; who: string; body: string }[] };
  honest: {
    title: string;
    body: string;
    blankCaption: string;
    missingCaption: string;
    missing: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  cta: { title: string; body: string };
  footer: string;
};

export const qCopy: Localized<QCopy> = {
  en: {
    meta: {
      title: "Q — live prompter for interviews and sales calls",
      description:
        "A Chrome extension that listens to your Google Meet or Zoom call and shows the answer from your résumé or price list in 2–3 seconds.",
    },
    nav: {
      how: "How it works",
      modes: "Modes",
      faq: "Questions",
      join: "Join the waitlist",
      by: "by Olzhas Koishybek",
    },
    hero: {
      title: "AI prompter for job interviews and sales calls",
      lede: "Q listens to your Google Meet or Zoom call and, 2–3 seconds after a question, shows what to answer, taken from your résumé or price list.",
      secondary: "How it works",
    },
    live: {
      title: "You talk. Q has the answer",
      body: "This is how it looks on a call: the panel sits next to the other person and does not cover their face. Switch between the modes.",
    },
    form: {
      email: "Email",
      emailPlaceholder: "you@example.com",
      role: "What do you need Q for",
      roles: { interview: "Job interviews", sales: "Sales calls", other: "Something else" },
      submit: "Join the waitlist",
      sending: "Sending",
      done: "Done. We will write when Q is ready for testing",
      already: "This email is already on the list",
      badEmail: "Check the email address",
      failed: "Could not send. Try again in a minute",
      note: "We use the email only to invite you to test Q.",
      privacy: "Privacy policy",
    },
    demo: {
      status: { listening: "listening", thinking: "thinking", hint: "hint" },
      listening: "Listening to the call",
      question: "Question",
      you: "You",
      scenes: [
        {
          mode: "Interview",
          them: "Aigerim",
          them_role: "HR",
          you: "You",
          heard: "Tell me about a project you are proud of. How big was the team?",
          label: "Hint",
          topic: "Project",
          points: [
            "Support bot for a car service: replies in 3 s",
            "Requests up 30% in two months",
            "Team size is not in your résumé",
          ],
          sayLabel: "Say it like this",
          say: "I built a support bot for a car service: it replies in three seconds, and requests went up 30% in two months. The team was [how many people].",
          source: "Source: résumé · Projects",
          seconds: "2.1 s",
        },
        {
          mode: "Sales",
          them: "Daniyar",
          them_role: "Client",
          you: "You",
          heard: "How much is it for three stores, and do you integrate with 1C?",
          label: "Hint",
          topic: "Price",
          points: [
            "“Network” plan: up to 5 stores, 39,000 ₸ a month",
            "Setup is free",
            "1C is not in your documents",
          ],
          sayLabel: "Say it like this",
          say: "For three stores it is the Network plan, 39,000 tenge a month, setup included. I will check the 1C question and send it today.",
          source: "Source: Price list 2026 · line 14",
          seconds: "2.4 s",
        },
      ],
    },
    how: {
      title: "How it works",
      steps: [
        {
          title: "Add what you know",
          body: "Paste your résumé and the job post, or your price list and terms. Q answers only from this.",
        },
        {
          title: "Open the call in Chrome",
          body: "Google Meet, or Zoom with “Join from browser”. Click the Q icon or press Ctrl + Shift + Q.",
        },
        {
          title: "Read and answer",
          body: "When the other person asks something, Q shows the key points and one line you can say out loud.",
        },
      ],
    },
    modes: {
      title: "Two modes",
      items: [
        {
          name: "Interview",
          who: "For candidates",
          body: "Points from your résumé, an outline for behavioural questions and a short answer for technical ones. Details that are not in your résumé stay as blanks for you to fill.",
        },
        {
          name: "Sales",
          who: "For people who sell on calls",
          body: "Prices, terms and answers to objections, word for word from your documents, with the source. If the price list does not have it, Q says so.",
        },
      ],
    },
    honest: {
      title: "Q does not make things up",
      body: "A made-up price or project is worse than a pause. Q takes facts only from what you gave it, and where something is missing it leaves a blank or says the documents do not have it.",
      blankCaption: "A blank you fill in yourself",
      missingCaption: "When the answer is not in the documents",
      missing: "This is not in your documents",
    },
    faq: {
      title: "Questions",
      items: [
        {
          q: "Which calls does it work with",
          a: "Google Meet and Zoom opened in Chrome. For Zoom, choose “Join from browser”: the desktop Zoom app is not supported yet.",
        },
        {
          q: "Does Q store my calls",
          a: "No audio is stored. Speech is sent to Groq for transcription (OpenAI if Groq is unavailable), and the text of the conversation is kept in your browser only while the call is on.",
        },
        {
          q: "Should I tell the other person",
          a: "Yes. In many countries recording or transcribing a call needs everyone’s consent. Say at the start that you take notes with an assistant.",
        },
        { q: "Which languages", a: "Russian and English. Kazakh is in testing." },
        { q: "How much does it cost", a: "Testing is free." },
      ],
    },
    cta: {
      title: "Be one of the first 20 testers",
      body: "We are looking for people with interviews or sales calls in the coming weeks. Short call before and after a week of use.",
    },
    footer: "Q is made by Olzhas Koishybek in Almaty",
  },

  ru: {
    meta: {
      title: "Q — суфлёр для собеседований и звонков с клиентами",
      description:
        "Расширение Chrome: слушает звонок в Google Meet или Zoom и через 2–3 секунды показывает ответ из вашего резюме или прайса.",
    },
    nav: {
      how: "Как работает",
      modes: "Режимы",
      faq: "Вопросы",
      join: "В лист ожидания",
      by: "Олжас Койшыбек",
    },
    hero: {
      title: "ИИ-суфлёр для собеседований и звонков с клиентами",
      lede: "Q слушает звонок в Google Meet или Zoom и через 2–3 секунды после вопроса показывает, что ответить. Из вашего резюме или прайса.",
      secondary: "Как работает",
    },
    live: {
      title: "Вы говорите — Q подсказывает",
      body: "Так это выглядит на звонке: панель стоит сбоку и не закрывает лицо собеседника. Переключайте режимы.",
    },
    form: {
      email: "Почта",
      emailPlaceholder: "you@example.com",
      role: "Для чего вам Q",
      roles: { interview: "Собеседования", sales: "Продажи по звонкам", other: "Другое" },
      submit: "В лист ожидания",
      sending: "Отправляю",
      done: "Готово. Напишем, когда Q будет готов к тесту",
      already: "Эта почта уже в списке",
      badEmail: "Проверьте адрес почты",
      failed: "Не отправилось. Попробуйте через минуту",
      note: "Почту используем только чтобы позвать вас в тест Q.",
      privacy: "Политика конфиденциальности",
    },
    demo: {
      status: { listening: "слушает", thinking: "думает", hint: "подсказка" },
      listening: "Слушаю звонок",
      question: "Вопрос",
      you: "Вы",
      scenes: [
        {
          mode: "Интервью",
          them: "Айгерим",
          them_role: "HR",
          you: "Вы",
          heard: "Расскажите о проекте, которым гордитесь. Сколько человек было в команде?",
          label: "Подсказка",
          topic: "Проект",
          points: [
            "Бот поддержки для автосервиса: ответ за 3 с",
            "Заявок больше на 30% за два месяца",
            "Размера команды в резюме нет",
          ],
          sayLabel: "Скажите так",
          say: "Я сделал бота поддержки для автосервиса: он отвечает за три секунды, и за два месяца заявок стало на 30% больше. В команде было [сколько человек].",
          source: "Источник: резюме · Проекты",
          seconds: "2,1 с",
        },
        {
          mode: "Продажи",
          them: "Данияр",
          them_role: "Клиент",
          you: "Вы",
          heard: "Сколько это стоит на три магазина, и есть ли интеграция с 1С?",
          label: "Подсказка",
          topic: "Цена",
          points: [
            "Тариф «Сеть»: до 5 магазинов, 39 000 ₸ в месяц",
            "Внедрение бесплатно",
            "Про 1С в документах нет",
          ],
          sayLabel: "Скажите так",
          say: "На три магазина подойдёт тариф «Сеть», 39 000 тенге в месяц, внедрение бесплатно. Про 1С уточню и пришлю сегодня.",
          source: "Источник: Прайс 2026 · строка 14",
          seconds: "2,4 с",
        },
      ],
    },
    how: {
      title: "Как это работает",
      steps: [
        {
          title: "Дайте Q свои документы",
          body: "Вставьте резюме и текст вакансии или прайс и условия. Q отвечает только из них.",
        },
        {
          title: "Откройте звонок в Chrome",
          body: "Google Meet или Zoom через «Join from browser». Нажмите значок Q или Ctrl + Shift + Q.",
        },
        {
          title: "Читайте и отвечайте",
          body: "Когда собеседник задаёт вопрос, Q показывает главное и одну фразу, которую можно сказать вслух.",
        },
      ],
    },
    modes: {
      title: "Два режима",
      items: [
        {
          name: "Интервью",
          who: "Для кандидатов",
          body: "Тезисы из вашего резюме, схема ответа на вопросы про опыт и короткий ответ на технические. Чего нет в резюме, остаётся пропуском, который вы заполните сами.",
        },
        {
          name: "Продажи",
          who: "Для тех, кто продаёт по звонкам",
          body: "Цены, условия и ответы на возражения слово в слово из ваших документов, с источником. Если в прайсе этого нет, Q так и скажет.",
        },
      ],
    },
    honest: {
      title: "Q не выдумывает",
      body: "Выдуманная цена или проект хуже паузы. Q берёт факты только из того, что вы ему дали. Если чего-то не хватает, оставляет пропуск или пишет, что в документах этого нет.",
      blankCaption: "Пропуск, который вы заполняете сами",
      missingCaption: "Когда ответа нет в документах",
      missing: "В ваших документах этого нет",
    },
    faq: {
      title: "Вопросы",
      items: [
        {
          q: "С какими звонками работает",
          a: "Google Meet и Zoom, открытые в Chrome. В Zoom выберите «Join from browser»: приложение Zoom для компьютера пока не поддерживается.",
        },
        {
          q: "Q хранит мои звонки",
          a: "Аудио не хранится. Речь уходит в Groq для расшифровки (в OpenAI, если Groq недоступен), а текст разговора лежит в вашем браузере только пока идёт звонок.",
        },
        {
          q: "Нужно ли предупреждать собеседника",
          a: "Да. Во многих странах на запись или расшифровку звонка нужно согласие всех участников. Скажите в начале, что ведёте заметки с помощником.",
        },
        { q: "Какие языки", a: "Русский и английский. Казахский в тесте." },
        { q: "Сколько стоит", a: "Тест бесплатный." },
      ],
    },
    cta: {
      title: "Станьте одним из первых 20 тестеров",
      body: "Ищем людей, у которых в ближайшие недели собеседования или звонки с клиентами. Короткий созвон до и после недели использования.",
    },
    footer: "Q делает Олжас Койшыбек в Алматы",
  },

  kk: {
    meta: {
      title: "Q — сұхбат пен сату қоңырауларына арналған суфлёр",
      description:
        "Chrome кеңейтімі: Google Meet немесе Zoom қоңырауын тыңдап, 2–3 секундта түйіндемеңізден не прайстан жауапты көрсетеді.",
    },
    nav: {
      how: "Қалай жұмыс істейді",
      modes: "Режимдер",
      faq: "Сұрақтар",
      join: "Күту тізіміне",
      by: "Олжас Қойшыбек",
    },
    hero: {
      title: "Жұмыс сұхбаты мен клиент қоңырауына арналған ЖИ-суфлёр",
      lede: "Q Google Meet не Zoom қоңырауын тыңдап, сұрақтан кейін 2–3 секундта не деп жауап беру керегін көрсетеді. Түйіндемеңізден не прайстан.",
      secondary: "Қалай жұмыс істейді",
    },
    live: {
      title: "Сіз сөйлейсіз — Q жауабын көрсетеді",
      body: "Қоңырауда былай көрінеді: панель жанында тұрады, әңгімелесушінің бетін жаппайды. Режимдерді ауыстырып көріңіз.",
    },
    form: {
      email: "Пошта",
      emailPlaceholder: "you@example.com",
      role: "Q не үшін керек",
      roles: { interview: "Жұмыс сұхбаты", sales: "Қоңырау арқылы сату", other: "Басқа" },
      submit: "Күту тізіміне жазылу",
      sending: "Жіберіп жатырмын",
      done: "Дайын. Q тестке дайын болғанда жазамыз",
      already: "Бұл пошта тізімде бар",
      badEmail: "Пошта мекенжайын тексеріңіз",
      failed: "Жіберілмеді. Бір минуттан кейін қайталаңыз",
      note: "Поштаны тек Q тестіне шақыру үшін қолданамыз.",
      privacy: "Құпиялық саясаты",
    },
    demo: {
      status: { listening: "тыңдап тұр", thinking: "ойланып тұр", hint: "кеңес" },
      listening: "Қоңырауды тыңдап тұрмын",
      question: "Сұрақ",
      you: "Сіз",
      scenes: [
        {
          mode: "Сұхбат",
          them: "Әйгерім",
          them_role: "HR",
          you: "Сіз",
          heard: "Мақтан тұтатын жобаңыз туралы айтып беріңізші. Командада қанша адам болды?",
          label: "Кеңес",
          topic: "Жоба",
          points: [
            "Автосервиске арналған қолдау боты: 3 с-та жауап береді",
            "Екі айда өтінім 30%-ға өсті",
            "Команда саны түйіндемеде жоқ",
          ],
          sayLabel: "Былай айтыңыз",
          say: "Автосервиске қолдау ботын жасадым: ол үш секундта жауап береді, екі айда өтінім 30%-ға өсті. Командада [қанша адам] болды.",
          source: "Дереккөз: түйіндеме · Жобалар",
          seconds: "2,1 с",
        },
        {
          mode: "Сату",
          them: "Данияр",
          them_role: "Клиент",
          you: "Сіз",
          heard: "Үш дүкенге бағасы қанша, 1С-пен интеграция бар ма?",
          label: "Кеңес",
          topic: "Баға",
          points: [
            "«Желі» тарифі: 5 дүкенге дейін, айына 39 000 ₸",
            "Енгізу тегін",
            "1С туралы құжаттарда жоқ",
          ],
          sayLabel: "Былай айтыңыз",
          say: "Үш дүкенге «Желі» тарифі сәйкес келеді, айына 39 000 теңге, енгізу тегін. 1С туралы нақтылап, бүгін жіберемін.",
          source: "Дереккөз: Прайс 2026 · 14-жол",
          seconds: "2,4 с",
        },
      ],
    },
    how: {
      title: "Қалай жұмыс істейді",
      steps: [
        {
          title: "Құжаттарыңызды беріңіз",
          body: "Түйіндеме мен вакансия мәтінін, не прайс пен шарттарды қойыңыз. Q тек солардан жауап береді.",
        },
        {
          title: "Қоңырауды Chrome-да ашыңыз",
          body: "Google Meet, не Zoom-да «Join from browser». Q белгісін басыңыз не Ctrl + Shift + Q.",
        },
        {
          title: "Оқып, жауап беріңіз",
          body: "Әңгімелесуші сұрақ қойғанда Q негізгі ойларды және дауыстап айтуға болатын бір сөйлемді көрсетеді.",
        },
      ],
    },
    modes: {
      title: "Екі режим",
      items: [
        {
          name: "Сұхбат",
          who: "Үміткерлерге",
          body: "Түйіндемеңізден негізгі ойлар, тәжірибе туралы сұрақтарға жауап сызбасы және техникалық сұрақтарға қысқа жауап. Түйіндемеде жоқ дерек бос орын болып қалады, оны өзіңіз толтырасыз.",
        },
        {
          name: "Сату",
          who: "Қоңырау арқылы сататындарға",
          body: "Бағалар, шарттар және қарсылықтарға жауаптар құжаттарыңыздан сөзбе-сөз, дереккөзімен. Прайста болмаса, Q солай дейді.",
        },
      ],
    },
    honest: {
      title: "Q ойдан шығармайды",
      body: "Ойдан шығарылған баға не жоба үзілістен де жаман. Q деректі тек сіз берген құжаттардан алады. Бірдеңе жетпесе, бос орын қалдырады не құжаттарда жоқ деп жазады.",
      blankCaption: "Өзіңіз толтыратын бос орын",
      missingCaption: "Жауап құжаттарда болмаса",
      missing: "Бұл құжаттарыңызда жоқ",
    },
    faq: {
      title: "Сұрақтар",
      items: [
        {
          q: "Қандай қоңырауларда жұмыс істейді",
          a: "Chrome-да ашылған Google Meet пен Zoom. Zoom-да «Join from browser» таңдаңыз: компьютерге арналған Zoom қолданбасы әзірге қолдау таппайды.",
        },
        {
          q: "Q қоңырауларымды сақтай ма",
          a: "Аудио сақталмайды. Сөз мәтінге айналдыру үшін Groq-қа жіберіледі (Groq қолжетімсіз болса, OpenAI-ға), ал әңгіме мәтіні браузеріңізде тек қоңырау кезінде тұрады.",
        },
        {
          q: "Әңгімелесушіге айту керек пе",
          a: "Иә. Көп елде қоңырауды жазуға не мәтінге айналдыруға барлық қатысушының келісімі керек. Басында көмекшімен жазба жүргізетініңізді айтыңыз.",
        },
        { q: "Қандай тілдер", a: "Орыс және ағылшын. Қазақ тілі тестте." },
        { q: "Бағасы қанша", a: "Тест тегін." },
      ],
    },
    cta: {
      title: "Алғашқы 20 тестердің бірі болыңыз",
      body: "Алдағы апталарда жұмыс сұхбаты не клиентпен қоңырауы бар адамдарды іздейміз. Бір апта қолданудың алдында және кейін қысқа қоңырау.",
    },
    footer: "Q-ды Алматыда Олжас Қойшыбек жасап жатыр",
  },
};
