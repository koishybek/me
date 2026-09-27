import type { Localized } from "./projects";

export const SITE_URL = "https://koishybek.me";

export const SITE_DESCRIPTION =
  "AI / LLM engineer in Almaty. Two years of production work — RAG pipelines, LLM integration, IoT anomaly detection, and the apps people use on top of them.";

export const site = {
  name: "Olzhas Koishybek",
  /** Lowercase wordmark in the header. */
  mark: "olzhas koishybek",
  role: "AI / LLM Engineer",
  city: "Almaty",
  email: "koishybek.o@gmail.com",
  github: "https://github.com/koishybek",
  telegram: "https://t.me/mrolzz",
  telegramHandle: "@mrolzz",
  /** Shown as written; the tel: link uses the digits below. */
  phone: "+7 777 629 16 38",
  cvPath: "/Olzhas_Koishybek_CV.pdf",
  /** Digits only, with country code — this is what wa.me and tel: expect. */
  whatsapp: "77776291638",
};

/** First screen: the name, then two short paragraphs. */
export const intro: Localized<{ first: string; last: string; lines: string[] }> = {
  en: {
    first: "Olzhas",
    last: "Koishybek",
    lines: [
      "AI / LLM engineer in Almaty with two years of production work — RAG pipelines, model integration, anomaly detection, and the apps people use on top of them.",
      "I take products from brief to production: data, backend and interface. Third-year CS student at KBTU, open to full-time roles.",
    ],
  },
  // The name stays in Latin on the Russian site too — that is how it is spelled everywhere else.
  ru: {
    first: "Olzhas",
    last: "Koishybek",
    lines: [
      "AI / LLM-инженер из Алматы, два года в продакшене — RAG-пайплайны, интеграция моделей, поиск аномалий и приложения, которыми поверх этого пользуются люди.",
      "Довожу продукты от брифа до продакшена: данные, бэкенд и интерфейс. Третий курс КБТУ, открыт к работе на фултайм.",
    ],
  },
};
