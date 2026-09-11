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
  body?: string[];
};

export const projects: Project[] = [
  { slug: "qulture", name: "QULTURE", oneLiner: "E-commerce for an Astana clothing brand with an AI product consultant. Next.js, Prisma, OpenAI.", year: "2026", stack: ["Next.js","TypeScript","Prisma","OpenAI"], status: "live", category: "commercial", url: "https://qulture.koishybek-o.workers.dev/", repo: "https://github.com/koishybek/qulture" },
  { slug: "caspianpulse", name: "CaspianPulse GIS", oneLiner: "Satellite oil-spill detection on the Caspian Sea using Sentinel-1 radar, with drift forecast and inspection-ready reports.", year: "2026", stack: ["Python","Sentinel-1","GIS"], status: "live", category: "hackathon", url: "https://cas-pulse.vercel.app/", repo: "https://github.com/koishybek/CasPulse" },
  { slug: "metrix-montazh", name: "Metrix Montazh", oneLiner: "Offline-first app that lets field installers file work-completion acts with no signal, syncing when back online.", year: "2026", stack: ["React","TypeScript","PWA"], status: "live", category: "commercial", url: "https://metrix-montazh.vercel.app/", repo: "https://github.com/koishybek/metrix-montazh", metric: "Paid delivery, used daily by installer crews" },
  { slug: "iot-mcp", name: "Smart Metrix MCP Server", oneLiner: "MCP server exposing an IoT smart-metering platform to AI agents — device status and telemetry in natural language.", year: "2026", stack: ["Python","MCP"], status: "live", category: "commercial", repo: "https://github.com/koishybek/iot-mcp", metric: "150+ users" },
  { slug: "proksi", name: "Proksi", oneLiner: "AI-ready infrastructure for enterprise systems through the Model Context Protocol.", year: "2026", stack: ["TypeScript","MCP"], status: "live", category: "product", url: "https://proksi.dev/" },
  { slug: "zovu", name: "Zovu", oneLiner: "C2C marketplace for local services in Kazakhstan — escrow wallet, RU/KZ, designed for a 50+ audience.", year: "2026", stack: ["PWA","NestJS","PostgreSQL"], status: "prototype", category: "product", url: "https://zovu.pages.dev/" },
  { slug: "omnify", name: "Omnify", oneLiner: "AI sales agent for WhatsApp, Telegram and Instagram with a knowledge base, CRM and operator inbox.", year: "2026", stack: ["Python","LLM agents"], status: "prototype", category: "product", repo: "https://github.com/koishybek/Omnify" },
  { slug: "swat", name: "SWAT", oneLiner: "Seasonal US job catalog and net-earnings calculator for J-1 students from Central Asia.", year: "2026", stack: ["TypeScript","Telegram Bot API"], status: "live", category: "product", url: "https://swat-rho-five.vercel.app/", repo: "https://github.com/koishybek/swat" },
  { slug: "edustream", name: "EduStream", oneLiner: "ESG and sustainability education platform.", year: "2026", stack: ["TypeScript","React"], status: "prototype", category: "product", url: "https://mobile-three-tau.vercel.app/onboarding", repo: "https://github.com/koishybek/edustream" },
  { slug: "sololeveling", name: "Sololeveling", oneLiner: "AI calorie tracker with RPG-style progression, mobile-first PWA.", year: "2026", stack: ["TypeScript","PWA"], status: "prototype", category: "product", url: "https://sololeveling-amber.vercel.app/" },
  { slug: "k0bi", name: "k0bi", oneLiner: "Built at Ozen, an AI music-generation platform.", year: "2026", stack: ["Python","LLM"], status: "live", category: "employment", url: "https://k0bi.aaiff.ai/" },
  { slug: "metrix", name: "Metrix", oneLiner: "Status monitoring for smart water meters.", year: "2026", stack: ["TypeScript","IoT"], status: "live", category: "commercial", url: "https://metrix-eight-beta.vercel.app/" },
  { slug: "ai-resume", name: "AI Resume Maker", oneLiner: "Generates tailored résumés with AI.", year: "2026", stack: ["TypeScript"], status: "prototype", category: "product", url: "https://ai-resume-rho-roan.vercel.app/", repo: "https://github.com/koishybek/AI-resume" },
  { slug: "axion", name: "AxionGroup × takuma.kz", oneLiner: "Corporate website.", year: "2026", stack: ["TypeScript"], status: "live", category: "commercial", url: "https://axion-group-umber.vercel.app/" },
  { slug: "dramify", name: "Dramify", oneLiner: "Studio website.", year: "2026", stack: ["Web"], status: "live", category: "commercial", url: "https://www.dramifystudio.com/" },
  { slug: "janjurek", name: "janjurek", oneLiner: "Memorial site for family stories.", year: "2026", stack: ["Web"], status: "live", category: "commercial", url: "https://janjurek.kz/" },
  { slug: "auction", name: "Auction", oneLiner: "Real-estate and car auction — price steps of +3%, every bid resets a 50-second timer.", year: "2026", stack: ["TypeScript"], status: "private", category: "commercial" },
  { slug: "kompra-mcp", name: "MCP Server for Kompra Group", oneLiner: "Company-data MCP for due-diligence queries — Kompra × AIESEC case championship.", year: "2026", stack: ["Python","MCP"], status: "prototype", category: "hackathon" },
  { slug: "bahandi", name: "Bahandi", oneLiner: "QSR write-off PWA with iiko integration and a fraud gate: photo capture, timestamps, perceptual hashing, AI vision.", year: "2026", stack: ["Supabase","React"], status: "prototype", category: "hackathon" },
  { slug: "mentoriahub", name: "MentoriaHUB", oneLiner: "Gamified EdTech for grades 8–11 as a Telegram Mini App — 3rd of 300 teams.", year: "2026", stack: ["TypeScript"], status: "prototype", category: "hackathon" },
  { slug: "viral-trend-presets", name: "Viral Trend Presets App", oneLiner: "Aggregator of viral video effects on the Higgsfield API — Winner, Higgsfield Applications Contest ($5,000).", year: "2026", stack: ["Higgsfield API"], status: "prototype", category: "hackathon" },
  { slug: "iot-exponenta", name: "IoT-Exponenta", oneLiner: "Anomaly detection over 2,000,000+ telemetry records from ~15,000 devices · ~92% accuracy · −40% manual QA.", year: "2024–2026", stack: ["Python","ETL"], status: "archived", category: "employment" },
  { slug: "ozen", name: "Ozen", oneLiner: "Model-integration layer for a production music-generation pipeline · 6+ models · corpus scaled 51×.", year: "2026", stack: ["Python","RAG","LLM-as-judge"], status: "archived", category: "employment" },
];

export const featuredSlugs = ["qulture", "caspianpulse", "metrix-montazh"] as const;

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
