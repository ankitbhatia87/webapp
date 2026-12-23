import { WorkHighlight } from "./interface";

/** Taken from the résumé, framed around the leverage each role created. Most recent first. */
export const WORK_HIGHLIGHTS: WorkHighlight[] = [
  {
    company: "Banxa",
    sector: "Fintech · Crypto payments",
    title: "A design system, and a checkout twice as fast",
    summary:
      "Leading Banxa's Vue 3 design system end to end: a TypeScript-first library on a three-tier token cascade that any team can theme per merchant at runtime. I also own the performance of regulated checkout flows, including MiCA wallet validation, and set the team's engineering standards.",
    period: "Jul 2025 – Present",
    role: "Senior UI Engineer",
    metrics: [
      { value: "2.3×", label: "faster checkout: LCP cut from 7s to 3s" },
      { value: "Vue 3", label: "design system, authored and published" }
    ],
    focus: ["Design system", "Design tokens", "MiCA compliance", "Core Web Vitals"]
  },
  {
    company: "Novo",
    sector: "Fintech · Small business banking",
    title: "The architecture behind a top revenue line",
    summary:
      "Designed the SPA and micro-frontend architecture Novo's product suite was built on, then led frontend delivery for Express ACH, Novo Funding and Debit Card. Led the move from JavaScript to TypeScript and shipped feature flags and role-based access end to end in Node, GraphQL and React.",
    period: "Sep 2021 – Dec 2024",
    role: "Senior Frontend Engineer II",
    metrics: [
      { value: "60%", label: "of company revenue from Debit Card, built on that architecture" },
      { value: "$10M+", label: "funding disbursed to small businesses" },
      { value: "$200K", label: "new revenue in the first month" }
    ],
    focus: ["Micro-frontends", "TypeScript migration", "GraphQL", "Feature flags"]
  },
  {
    company: "Sberbank",
    sector: "Retail banking · Guarantees and loans",
    title: "Teams that ship without waiting on each other",
    summary:
      "Designed reusable React patterns on a micro-frontend platform so independently deployed teams could release without coordinating. Closed architectural gaps in the Guarantees and Loans modules before they became scaling problems, and drove TypeScript and ESLint adoption across squads to bring bug rates down.",
    period: "Oct 2024 – Apr 2025",
    role: "Lead Software Engineer, Frontend",
    metrics: [{ value: "Zero", label: "release coordination needed between independently deployed teams" }],
    focus: ["Micro-frontends", "Component patterns", "TypeScript adoption", "Code review"]
  }
];
