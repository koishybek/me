import type { Localized } from "./projects";

export const SITE_URL = "https://koishybek.me";

export const site = {
  name: "Olzhas Koishybek",
  /** Lowercase wordmark in the header. */
  mark: "olzhas koishybek",
  role: "AI / LLM Engineer",
  city: "Almaty",
  email: "koishybek.o@gmail.com",
  github: "https://github.com/koishybek",
  linkedin: "https://www.linkedin.com/in/olzhas-koishybek-367787282/",
  telegram: "https://t.me/mrolzz",
  telegramHandle: "@mrolzz",
  cvPath: "/Olzhas_Koishybek_CV.pdf",
};

/** First screen: the name, two short paragraphs, then what I do away from the screen. */
export const intro: Localized<{
  first: string;
  last: string;
  lines: string[];
  offline: { label: string; items: string[] };
}> = {
  en: {
    first: "Olzhas",
    last: "Koishybek",
    lines: [
      "AI / LLM engineer in Almaty with two years of production work — RAG pipelines, model integration, anomaly detection, and the apps people use on top of them.",
      "I take products from brief to production: data, backend and interface. Third-year Information Systems student at KBTU, open to full-time roles.",
    ],
    offline: {
      label: "Off-screen",
      items: ["chess", "football", "hockey", "Tetris", "hackathons"],
    },
  },
  // The name stays in Latin on the Russian site too — that is how it is spelled everywhere else.
  ru: {
    first: "Olzhas",
    last: "Koishybek",
    lines: [
      "AI / LLM-инженер из Алматы, два года в продакшене — RAG-пайплайны, интеграция моделей, поиск аномалий и приложения, которыми поверх этого пользуются люди.",
      "Довожу продукты от брифа до продакшена: данные, бэкенд и интерфейс. Третий курс КБТУ, «Информационные системы», открыт к работе на фултайм.",
    ],
    offline: { label: "Вне экрана", items: ["шахматы", "футбол", "хоккей", "тетрис", "хакатоны"] },
  },
  kk: {
    first: "Olzhas",
    last: "Koishybek",
    lines: [
      "Алматыдағы AI / LLM инженермін, продакшнда екі жыл жұмыс істедім: RAG-пайплайндар, модель интеграциясы, аномалияларды анықтау және солардың үстіндегі қосымшалар.",
      "Өнімдерді брифтен продакшнға дейін жеткіземін: деректер, бэкенд және интерфейс. ҚБТУ-да «Ақпараттық жүйелер» бағыты бойынша үшінші курс студентімін, толық жұмыс күніне дайынмын.",
    ],
    offline: {
      label: "Экраннан тыс",
      items: ["шахмат", "футбол", "хоккей", "тетрис", "хакатондар"],
    },
  },
};
