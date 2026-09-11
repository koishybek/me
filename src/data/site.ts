import type { Localized } from "./projects";

export const SITE_URL = "https://display-snapshot-dupe.lovable.app";

export const SITE_DESCRIPTION =
  "AI / LLM engineer in Almaty. Two years of production work — RAG pipelines, LLM integration, IoT anomaly detection, and the apps people use on top of them.";

export const site = {
  name: "Olzhas Koishybek",
  role: "AI / LLM Engineer",
  city: "Almaty",
  email: "koishybek.o@gmail.com",
  github: "https://github.com/koishybek",
  telegram: "https://t.me/mrolzz",
  cvPath: "/Olzhas_Koishybek_CV.pdf",
  /** Digits only, with country code — this is what wa.me expects. */
  whatsapp: "77776291638",
};

export const experience: Localized<{ role: string; meta: string; lines: string[] }[]> = {
  en: [
    {
      role: "AI Engineer",
      meta: "Ozen · Feb–Aug 2026",
      lines: [
        "Built the model-integration layer of a live music-generation pipeline (6+ models, RAG, LLM-as-judge).",
        "Scaled the corpus 51\u00d7.",
      ],
    },
    {
      role: "Data & Automation Engineer",
      meta: "IoT-Exponenta · Oct 2024–Mar 2026",
      lines: [
        "Anomaly detection over 2M+ telemetry records from ~15,000 devices, ~92% accuracy.",
        "Cut manual data QA by ~40%.",
      ],
    },
    {
      role: "Independent AI Developer",
      meta: "Aug 2026–now",
      lines: ["AI automation and web apps for small businesses in Kazakhstan."],
    },
  ],
  ru: [
    {
      role: "AI-инженер",
      meta: "Ozen · февраль–август 2026",
      lines: [
        "Построил слой интеграции моделей в живом пайплайне генерации музыки (6+ моделей, RAG, LLM-судья).",
        "Увеличил корпус в 51 раз.",
      ],
    },
    {
      role: "Инженер по данным и автоматизации",
      meta: "IoT-Exponenta · октябрь 2024 – март 2026",
      lines: [
        "Поиск аномалий по 2 000 000+ записей телеметрии с ~15 000 устройств, точность ~92%.",
        "Сократил ручную проверку данных примерно на 40%.",
      ],
    },
    {
      role: "Независимый AI-разработчик",
      meta: "с августа 2026",
      lines: ["ИИ-автоматизация и веб-приложения для малого бизнеса в Казахстане."],
    },
  ],
};

export const recognition: Localized<string[]> = {
  en: [
    "Winner — Higgsfield Applications Contest ($5,000)",
    "3rd of 300 — MentoriaHUB",
    "3rd of 120 — Halyk OIY",
    "4th of 300 — AgroHackathon",
  ],
  ru: [
    "Победитель — Higgsfield Applications Contest ($5 000)",
    "3-е место из 300 — MentoriaHUB",
    "3-е место из 120 — Halyk OIY",
    "4-е место из 300 — AgroHackathon",
  ],
};

export const aboutParagraphs: Localized<string[]> = {
  en: [
    "I'm a third-year Computer Science student at KBTU, where I'm building a strong foundation in CS and solving real problems alongside it.",
    "I spent two years in the US — first on a FLEX exchange program, then on Work & Travel. It taught me to be independent, open-minded and comfortable in new environments.",
    "I speak Kazakh, Russian and English. I enjoy building things people actually use — whether it's an AI tool, a web app or something that makes everyday work a bit easier.",
  ],
  ru: [
    "Учусь на третьем курсе КБТУ по компьютерным наукам — собираю крепкую базу и параллельно решаю настоящие задачи.",
    "Два года прожил в США: сначала по обмену FLEX, потом по Work & Travel. Это научило меня самостоятельности, открытости и спокойствию в незнакомой среде.",
    "Говорю на казахском, русском и английском. Люблю делать вещи, которыми действительно пользуются, — ИИ-инструмент, веб-приложение или просто то, что немного облегчает ежедневную работу.",
  ],
};
