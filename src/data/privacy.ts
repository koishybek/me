/**
 * The privacy policy, in all three site languages.
 *
 * One page covers two things that both belong to me: this website and AutomateMe,
 * the Instagram assistant whose policy Meta requires at /privacy. The URL must stay.
 *
 * `{email}` in a paragraph is rendered as a mailto link; `{instagram}` as a link to
 * the Instagram account.
 */
import type { Localized } from "./projects";

export type PolicySection = { title: string; body: string[] };

export type Policy = {
  title: string;
  updated: string;
  lede: string;
  siteTitle: string;
  site: PolicySection[];
  appTitle: string;
  app: PolicySection[];
};

export const privacy: Localized<Policy> = {
  en: {
    title: "Privacy Policy",
    updated: "Last updated 9 December 2026",
    lede: "This page covers two things that belong to me, Olzhas Koishybek (Almaty, Kazakhstan): this website, koishybek.me, and AutomateMe, the assistant that answers comments and messages on my Instagram.",
    siteTitle: "This website",
    site: [
      {
        title: "What the site collects",
        body: [
          "Nothing by default. There are no accounts, no analytics, no advertising and no tracking pixels.",
        ],
      },
      {
        title: "Cookies and local storage",
        body: [
          "One cookie, lang, remembers the language you picked (Kazakh, Russian or English) for a year. It is needed for the site to work and is never shared.",
          "If you sign the guestbook, your browser keeps the time of your last note in local storage so the form can allow one note per minute. Closing the cookie notice is remembered the same way. Nothing else is stored on your device.",
        ],
      },
      {
        title: "Guestbook",
        body: [
          "The name, city and message you type into the guestbook are stored in a Supabase database and shown publicly on the guestbook page. Do not write anything you would not want published.",
          "To have a note removed, write to {email}.",
        ],
      },
      {
        title: "Q waitlist",
        body: [
          "If you join the waitlist on koishybek.me/q, your email, the option you picked (job interviews, sales calls or something else) and the page language are stored in a Convex database. They are used only to invite you to test Q and are never shared or sold.",
          "To be removed from the list, write to {email}.",
        ],
      },
      {
        title: "“Discuss a project” form",
        body: [
          "The form does not store or send anything by itself. It opens Telegram with a message already written; the request reaches me only if you press send there, and Telegram's own privacy policy applies.",
        ],
      },
      {
        title: "Hosting",
        body: [
          "The site is hosted on Vercel. Like any web server, it keeps technical request logs (IP address, browser, time) for security and debugging, under Vercel's privacy policy. I do not use them to identify visitors.",
        ],
      },
      {
        title: "What is not published",
        body: [
          "No phone number, home address, ID numbers, grades or official documents are published on this site.",
        ],
      },
      {
        title: "Questions and removal requests",
        body: ["Write to {email}. I reply within a few days."],
      },
    ],
    appTitle: "AutomateMe for Instagram",
    app: [
      {
        title: "Who we are",
        body: [
          "AutomateMe is owned by Olzhas Koishybek (Kazakhstan) and works with a single Instagram account, {instagram}. It replies to comments and direct messages and helps people reach the owner on WhatsApp.",
        ],
      },
      {
        title: "What data is processed",
        body: [
          "When you comment on a post by @koishybek.o or send it a direct message, the app receives through the official Instagram API your username, the text of your comment or message and when it was sent. It never receives passwords, contacts or any other account data.",
        ],
      },
      {
        title: "Why",
        body: [
          "Only to reply to you and pass your request to the owner. Direct-message replies are drafted by a language model, which receives the conversation text without your username. Data is never sold, never used for advertising and never shared with third parties other than these technical services.",
        ],
      },
      {
        title: "Retention",
        body: ["Conversation history is kept for no longer than 90 days and then deleted."],
      },
      {
        title: "Deleting your data",
        body: [
          "Send the word “DELETE” to @koishybek.o in a direct message or write to {email}. All your messages and comments are removed from the app's database within 7 days and we confirm the deletion.",
        ],
      },
    ],
  },
  ru: {
    title: "Политика конфиденциальности",
    updated: "Обновлено 9 декабря 2026",
    lede: "Эта страница про две вещи, которые принадлежат мне, Олжасу Койшыбеку (Алматы, Казахстан): этот сайт koishybek.me и AutomateMe — ассистента, который отвечает на комментарии и сообщения в моём Instagram.",
    siteTitle: "Этот сайт",
    site: [
      {
        title: "Что собирает сайт",
        body: [
          "По умолчанию — ничего. Здесь нет аккаунтов, аналитики, рекламы и трекинговых пикселей.",
        ],
      },
      {
        title: "Cookie и локальное хранилище",
        body: [
          "Одна cookie, lang, запоминает выбранный язык (казахский, русский или английский) на год. Она нужна для работы сайта и никуда не передаётся.",
          "Если вы оставили запись в гостевой книге, браузер хранит в локальном хранилище время последней записи, чтобы форма принимала не больше одной записи в минуту. Так же запоминается, что вы закрыли уведомление о cookie. Больше на вашем устройстве ничего не хранится.",
        ],
      },
      {
        title: "Гостевая книга",
        body: [
          "Имя, город и сообщение, которые вы пишете в гостевой книге, сохраняются в базе данных Supabase и публично показываются на странице гостевой книги. Не пишите того, что не хотели бы публиковать.",
          "Чтобы удалить запись, напишите на {email}.",
        ],
      },
      {
        title: "Лист ожидания Q",
        body: [
          "Если вы записываетесь в лист ожидания на koishybek.me/q, ваша почта, выбранный вариант (собеседования, продажи по звонкам или другое) и язык страницы сохраняются в базе данных Convex. Они нужны только чтобы позвать вас в тест Q, их никому не передают и не продают.",
          "Чтобы удалить себя из списка, напишите на {email}.",
        ],
      },
      {
        title: "Форма «Обсудить проект»",
        body: [
          "Форма сама ничего не хранит и не отправляет. Она открывает Telegram с уже написанным сообщением; заявка дойдёт до меня, только если вы нажмёте «отправить» там, и на неё распространяется политика конфиденциальности Telegram.",
        ],
      },
      {
        title: "Хостинг",
        body: [
          "Сайт размещён на Vercel. Как любой веб-сервер, он хранит технические журналы запросов (IP-адрес, браузер, время) для безопасности и отладки — по правилам политики конфиденциальности Vercel. Я не использую их, чтобы узнавать посетителей.",
        ],
      },
      {
        title: "Что не публикуется",
        body: [
          "На сайте не публикуются номер телефона, домашний адрес, идентификационные номера, оценки и официальные документы.",
        ],
      },
      {
        title: "Вопросы и запросы на удаление",
        body: ["Пишите на {email}. Отвечаю в течение нескольких дней."],
      },
    ],
    appTitle: "AutomateMe для Instagram",
    app: [
      {
        title: "Кто мы",
        body: [
          "Приложение AutomateMe принадлежит Олжасу Койшыбеку (Казахстан) и работает только с одним аккаунтом Instagram — {instagram}. Оно отвечает на комментарии и сообщения в директе и помогает связаться с автором в WhatsApp.",
        ],
      },
      {
        title: "Какие данные обрабатываются",
        body: [
          "Когда вы комментируете публикацию @koishybek.o или пишете в директ, приложение получает через официальный API Instagram ваше имя пользователя, текст комментария или сообщения и время отправки. Пароли, контакты и другие данные аккаунта приложение не получает.",
        ],
      },
      {
        title: "Зачем",
        body: [
          "Только чтобы ответить вам и передать ваш запрос автору. Ответы в директе готовит языковая модель: ей передаётся текст переписки без вашего имени пользователя. Данные не продаются, не используются для рекламы и не передаются третьим лицам, кроме этих технических сервисов.",
        ],
      },
      {
        title: "Сколько хранится",
        body: ["История переписки хранится не дольше 90 дней, затем удаляется."],
      },
      {
        title: "Как удалить свои данные",
        body: [
          "Напишите в директ @koishybek.o слово «УДАЛИТЬ» или письмо на {email}. Все ваши сообщения и комментарии будут удалены из базы приложения в течение 7 дней, а мы подтвердим удаление.",
        ],
      },
    ],
  },
  kk: {
    title: "Құпиялылық саясаты",
    updated: "Жаңартылған күні: 2026 жылғы 9 желтоқсан",
    lede: "Бұл бет маған, Олжас Қойшыбекке (Алматы, Қазақстан) тиесілі екі нәрсе туралы: осы koishybek.me сайты және AutomateMe — менің Instagram-дағы пікірлер мен хабарламаларға жауап беретін ассистент.",
    siteTitle: "Осы сайт",
    site: [
      {
        title: "Сайт не жинайды",
        body: [
          "Әдепкі бойынша — ештеңе. Мұнда аккаунттар, аналитика, жарнама және бақылау пиксельдері жоқ.",
        ],
      },
      {
        title: "Cookie және жергілікті сақтау",
        body: [
          "Бір ғана cookie, lang, таңдаған тіліңізді (қазақ, орыс немесе ағылшын) бір жыл бойы есте сақтайды. Ол сайттың жұмысы үшін қажет және ешкімге берілмейді.",
          "Егер қонақ кітабына жазба қалдырсаңыз, браузер соңғы жазбаның уақытын жергілікті сақтау орнында сақтайды — форма минутына бір жазбадан артық қабылдамауы үшін. Cookie туралы хабарламаны жапқаныңыз да осылай есте қалады. Құрылғыңызда басқа ештеңе сақталмайды.",
        ],
      },
      {
        title: "Қонақ кітабы",
        body: [
          "Қонақ кітабына жазған атыңыз, қалаңыз және хабарламаңыз Supabase дерекқорында сақталып, қонақ кітабы бетінде жария көрсетіледі. Жариялағыңыз келмейтін нәрсені жазбаңыз.",
          "Жазбаны өшіру үшін {email} мекенжайына жазыңыз.",
        ],
      },
      {
        title: "Q күту тізімі",
        body: [
          "koishybek.me/q бетінде күту тізіміне жазылсаңыз, поштаңыз, таңдаған нұсқаңыз (жұмыс сұхбаты, қоңырау арқылы сату не басқа) және бет тілі Convex дерекқорында сақталады. Олар тек сізді Q тестіне шақыру үшін қолданылады, ешкімге берілмейді және сатылмайды.",
          "Тізімнен шығу үшін {email} мекенжайына жазыңыз.",
        ],
      },
      {
        title: "«Жобаны талқылау» формасы",
        body: [
          "Форма өзі ештеңе сақтамайды және жібермейді. Ол дайын хабарламамен Telegram-ды ашады; өтінім маған сіз сол жерде «жіберу» батырмасын басқанда ғана жетеді және оған Telegram-ның құпиялылық саясаты қолданылады.",
        ],
      },
      {
        title: "Хостинг",
        body: [
          "Сайт Vercel-де орналасқан. Кез келген веб-сервер сияқты ол қауіпсіздік пен жөндеу үшін сұраулардың техникалық журналдарын (IP-мекенжай, браузер, уақыт) Vercel-дің құпиялылық саясатына сай сақтайды. Мен оларды келушілерді анықтау үшін қолданбаймын.",
        ],
      },
      {
        title: "Не жарияланбайды",
        body: [
          "Сайтта телефон нөмірі, үй мекенжайы, сәйкестендіру нөмірлері, бағалар және ресми құжаттар жарияланбайды.",
        ],
      },
      {
        title: "Сұрақтар және өшіру туралы өтініштер",
        body: ["{email} мекенжайына жазыңыз. Бірнеше күн ішінде жауап беремін."],
      },
    ],
    appTitle: "Instagram-ға арналған AutomateMe",
    app: [
      {
        title: "Біз кімбіз",
        body: [
          "AutomateMe қосымшасы Олжас Қойшыбекке (Қазақстан) тиесілі және тек бір Instagram аккаунтымен — {instagram} — жұмыс істейді. Ол пікірлер мен директтегі хабарламаларға жауап береді және автормен WhatsApp арқылы байланысуға көмектеседі.",
        ],
      },
      {
        title: "Қандай деректер өңделеді",
        body: [
          "@koishybek.o жарияланымына пікір қалдырғанда немесе директке жазғанда, қосымша ресми Instagram API арқылы пайдаланушы атыңызды, пікір не хабарлама мәтінін және жіберілген уақытын алады. Құпиясөздерді, контактілерді және аккаунттың басқа деректерін қосымша алмайды.",
        ],
      },
      {
        title: "Не үшін",
        body: [
          "Тек сізге жауап беру және өтінішіңізді авторға жеткізу үшін. Директтегі жауаптарды тілдік модель дайындайды: оған пайдаланушы атыңызсыз хат алмасу мәтіні ғана беріледі. Деректер сатылмайды, жарнамаға қолданылмайды және осы техникалық қызметтерден басқа үшінші тұлғаларға берілмейді.",
        ],
      },
      {
        title: "Қанша уақыт сақталады",
        body: ["Хат алмасу тарихы 90 күннен аспай сақталады, содан кейін өшіріледі."],
      },
      {
        title: "Деректеріңізді қалай өшіруге болады",
        body: [
          "@koishybek.o директіне «УДАЛИТЬ» немесе «DELETE» сөзін жазыңыз немесе {email} мекенжайына хат жіберіңіз. Барлық хабарламаларыңыз бен пікірлеріңіз қосымшаның дерекқорынан 7 күн ішінде өшіріледі, ал біз өшірілгенін растаймыз.",
        ],
      },
    ],
  },
};
