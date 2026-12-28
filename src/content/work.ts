import type { CaseStudy, PageHero } from "./types";

/**
 * /work page content (design: the work reference of 2026-12-18): the
 * portfolio. Each entry describes a role and follows a fixed spine:
 * intro → highlights → the toughest challenge → diagram → proof.
 * Prose is rich text: **…** -> <strong>, [label](href) -> a link
 * (src/lib/richText.tsx). A case renders its diagram when it has a
 * `diagram: { caption }` AND src/components/CaseDiagram registers an SVG for
 * its id. The page closes on the home page's booking band
 * (`collaborationBand` in site.ts).
 */

export const workHero: PageHero = {
  eyebrow: "Selected work",
  title: "*Greenfield* products and enterprise *modernization*.",
  lede: "At Parentool, a healthtech startup, I started with the founders’ Figma designs. At Pie Insurance, 5,000 agencies already relied on the portal we were changing. In both roles, I made architecture decisions and wrote the code that put them into production. More of my work below.",
  metaDescription:
    "Six engineering case studies, including authentication at Pie Insurance, an event-driven backend at Bullseye and technical leadership at Parentool.",
};

/** aria-label of the sticky jump-nav over the entries. */
export const caseNavLabel = "Engagements";

export const caseStudies: CaseStudy[] = [
  {
    id: "pie",
    metaDescription:
      "Redesigned Partner Portal authentication on AWS Cognito and led the team that shipped self-service documents. Manual requests to track documents fell by roughly 80%.",
    name: "Pie Insurance",
    sector: "Insurance · enterprise platform",
    period: "2025 — 2026",
    role: "Senior Software Engineer (contract)",
    engagement: "Hands-on senior engineering",
    intro:
      "Led architecture, modernization and delivery on Pie’s Partner Portal, used by over **55,000 small businesses** and 5,000 insurance agencies across the US. Worked with Product, Engineering, UI/UX, Finance and executive leadership.",
    highlights: [
      "Redesigned the authentication system to replace the legacy Amplify/SRP flow, producing **6 ADRs adopted by the entire org** on security, token storage, OAuth, multi-pool Cognito strategy and API Gateway integration.",
      "Led a team of 4 senior engineers to design and deliver a notification system for self-serve insurance document generation; manual support requests for document tracking fell **~80%** after launch.",
      "Its event-driven pipeline became the foundation of a general notification system that processed events from **50+ services** and served real-time notifications to thousands of agents in the Portal.",
      "Responded to platform-wide incidents, including a federated sign-in outage from a stale infrastructure deployment, which I fixed within 2 hours.",
      "Created AI skills and workflows (Claude Code, Codex) that sped up scaffolding and refactors, while retaining ownership of architecture and review decisions.",
    ],
    challenge:
      "The Portal’s **7 micro-frontends** and **50+ backend microservices and BFFs** all sat behind a legacy Amplify/SRP sign-in that kept tokens in cookies any script could read. The decisions to replace it were expensive to reverse, so I wrote them as ADRs first and took them through three teams and AWS Enterprise Support. Sign-in now runs on Cognito Managed Login over OAuth 2.0, with tokens in httpOnly cookies read by an API Gateway authorizer.",
    proof: {
      quote:
        "Before diving into the code, he takes the time to thoroughly understand the business requirements — that meticulous upfront analysis lets him anticipate complex edge cases and architectural roadblocks long before they reach production. He has the rare maturity to provide constructive pushback when necessary.",
      name: "Shilpi Reddy",
      role: "Engineering Leader · Pie Insurance",
      href: "https://www.linkedin.com/in/shilpi-reddyreddy-942408a/",
    },
    stack: [
      "TypeScript",
      "Node.js",
      "Next.js",
      "AWS",
      "Cognito",
      "OAuth2",
      "Security",
      "Lambda",
      "SNS",
      "SQS",
      "DynamoDB",
      "CDK",
      "Microservices",
      "BFFs",
      "Event-driven",
      "Vercel",
      "Modernization",
    ],
    diagram: {
      caption:
        "fig. tokens moved from JS-readable cookies to httpOnly; auth from browser SRP to OAuth 2.0 on Managed Login.",
    },
  },
  {
    id: "bullseye",
    metaDescription:
      "Built and operated the event-driven GCP backend for AI Nexus, which reached roughly 150,000 registered users. Integrated third-party AI tools for chat, image generation and speech across two products.",
    name: "Bullseye Web3 Studio",
    sector: "Web3 · AI agents & gaming",
    period: "2024 — 2025",
    role: "Lead Backend Architect & Developer (contract)",
    engagement: "Architecture + hands-on build",
    intro:
      "Led backend architecture for two new Web3 products, AI Nexus ([a1x.io](https://a1x.io)) and A1X Clone Machine ([clone.a1x.io](https://clone.a1x.io)), working with Unity developers, game designers and blockchain engineers.",
    highlights: [
      "Designed and operated the event-driven backend for AI Nexus, a Unity multiplayer game that reached roughly **150,000 users**, with real-time inventory, in-game transactions, AI tools and blockchain payments.",
      "Held GCP infrastructure cost **under $500/month** while running 10+ microservices spanning sync and async flows, secrets management, observability, CI/CD and production databases.",
      "Built the payment and account services for A1X Clone Machine, a Unity web app that turns social feeds into AI agents for talk shows and games; **10,000+ agents** created on the platform shortly after launch.",
      "Connected the two products over shared MultiversX blockchain infrastructure (wallet creation, transaction execution, smart-contract interactions), enabling **2,000+ daily blockchain transactions**.",
      "Integrated AI tools across both platforms: chatbots, image generation, text-to-voice pipelines, procedural skyboxes.",
    ],
    challenge:
      "Neither product had product-market fit, so nobody could say how fast either would grow. Every module got the same blueprint and its own database, with async events in between. The three modules that talk to each other the most ship as one deployable: splitting them early would have cost a lot of time before we knew the split was justified. For the same reason we skipped an orchestrator and custom websockets.",
    proof: null,
    stack: [
      "Node.js",
      "NestJS",
      "Express",
      "GCP",
      "Cloud Run",
      "Pub/Sub",
      "MongoDB",
      "Microservices",
      "Modular Monoliths",
      "Event-driven",
      "AI integrations",
      "Blockchain",
      "CI/CD",
    ],
    diagram: {
      caption:
        "fig. one blueprint per module, a database per module, events in between; the rest deliberately left out.",
    },
  },
  {
    id: "parentool",
    metaDescription:
      "Led a React Native and Firebase healthtech product from idea to 12,000+ users and 4,000+ paid consultations across 50+ specialists.",
    name: "Parentool",
    sector: "Healthtech · 0→1",
    period: "2020 — 2025",
    role: "CTO & shareholder (part-time)",
    engagement: "Fractional CTO",
    intro:
      "Acting CTO of a healthtech startup, leading technical strategy, architecture and delivery from idea to **12,000+ users at a 7% paid conversion rate**, all through organic growth.",
    highlights: [
      "Reached **#3 in App Store Health & Fitness (Romania)**, with **4,000+ paid in-app consultations** across 50+ specialists.",
      "Designed and implemented the architecture for a mobile-first, multi-service platform: real-time messaging, in-app purchases, news feed generation and specialist matching.",
      "Built and scaled a cross-platform React Native app on a Firebase/GCP serverless stack, including analytics, authentication and secure payment flows.",
      "Coordinated conversations with external collaborators across finance, UI/UX, marketing and business. Decided which features to build, presented technical tradeoffs, measured outcomes and integrated them into development roadmaps.",
    ],
    challenge:
      "Parentool was bootstrapped, so the backend had to stay small. For everyday use the React Native app talks to Firebase directly, with no server of ours in between. Anything that involves money goes through Cloud Functions: paying to unlock a specialist is checked on the server before anything is written. A simple production LLM chatbot took the same route, with a function calling OpenAI and the app’s own articles as context.",
    proof: {
      quote:
        "He delivered a highly functional, almost bugless solution in the exact timeline we agreed — and could explain to us, non-technical people, everything happening in the backend.",
      name: "Petruța Costea",
      role: "Founder · Parentool",
      href: "https://www.linkedin.com/in/petru%C8%9Ba-%C8%9Bulig%C4%83/",
    },
    stack: [
      "TypeScript",
      "React Native",
      "Node.js",
      "Firebase",
      "GCP",
      "Cloud",
      "Software Architecture",
      "Project Management",
    ],
    diagram: {
      caption:
        "fig. Firebase direct for the everyday; Cloud Functions as the gate for paid ops and the OpenAI chatbot.",
    },
  },
  {
    id: "reach",
    metaDescription:
      "Co-designed the AWS backend and led full-stack delivery of a financial planning app.",
    name: "Reach Finance",
    sector: "Fintech",
    period: "2022 — 2023",
    role: "Full-stack lead",
    engagement: "Hands-on + architecture",
    intro:
      "Full-stack lead from day one on a fintech app that works as a personal financial advisor. Users set goals such as buying a house or retiring early, then get projections, a concrete strategy and progress tracking. Co-designed the AWS backend and led full-stack delivery.",
    highlights: [
      "Built the React Native app from design and business requirements.",
      "Co-designed the AWS backend: architecture, code structure and the team’s development process.",
      "Worked in a tight feedback loop with business and design, so the structure and the product could grow together.",
    ],
    challenge:
      "A user adjusts a goal and expects the graphs to follow at once, but the heavier proprietary models belong on the backend, next to the financial data. So the calculations are split. The reactive pieces recalculate on the device, and the full projection runs on AWS and is merged back into the same screens. Both paths have to show the same numbers, and keeping the two engines consistent took the most care.",
    proof: {
      quote:
        "Truly a stellar developer. As we were building a very complex fintech application, his experience, problem-solving and speed were extremely valuable. He creates the right solutions, is 100% reliable, and delivers what you need — in time and quality.",
      name: "Daniel Hecker",
      role: "Project Manager / Deputy Division Head · Frankfurter Bankgesellschaft",
    },
    stack: ["React Native", "Node.js", "AWS", "Software Architecture"],
    diagram: {
      caption:
        "fig. reactive calculations on-device, proprietary ones on AWS next to the data; one UI, matching numbers.",
    },
  },
  {
    id: "glede",
    metaDescription:
      "Stabilized a live mobile app and shipped Apple Wallet and B2B features.",
    name: "Glede",
    sector: "Consumer · production rescue",
    period: "2021 — 2022",
    role: "Mobile expert · full-stack",
    engagement: "Hands-on senior engineering",
    intro:
      "Brought in as the mobile expert on a microgifting app with **30,000+ users**. You send a small gift such as a coffee or flowers, and the recipient installs the app to redeem it. A struggling production codebase was causing problems for paying customers. Stabilized production, then shipped the Apple Wallet and B2B features.",
    highlights: [
      "Fixed the critical production problems affecting paying users and improved performance in the hot paths.",
      "Shipped an Apple Wallet integration for gift redemption.",
      "Built the first B2B features, the product’s move beyond consumer gifting.",
      "Worked across the stack: React Native and Next.js front ends, Node.js on Firebase and GCP.",
    ],
    challenge:
      "The production codebase was causing real problems for paying customers, and the business wanted a B2B direction on top of it. We moved the app to a new codebase one module at a time, with users shifting over gradually, so it stayed live throughout and never needed a big-bang switch. The old codebase got critical fixes only. Everything new, B2B and Apple Wallet redemption included, shipped in the new one.",
    proof: {
      quote:
        "An amazing programmer. He had no problems turning business requirements into code, and worked really well with our designers — even when the design wasn't ready yet.",
      name: "Erik Kjernlie",
      role: "Co-Founder & CTO · Glede",
    },
    stack: ["React Native", "Node.js", "Firebase", "GCP", "Software Architecture"],
    diagram: {
      caption:
        "fig. migrate module by module, shift users gradually, ship the new stuff in the new codebase only.",
    },
  },
  {
    id: "equinet",
    metaDescription:
      "Implemented collaborative features and conflict handling for an offline-first React Native app.",
    name: "Equinet — by Mustad",
    sector: "Field service · offline-first",
    period: "2021",
    role: "Senior engineer",
    engagement: "Hands-on senior engineering",
    intro:
      "Joined a team two years into Equinet, an offline-first React Native app that farriers use to run their business: scheduling, inventory and multi-user organizations. The job was to improve performance, ship new features and raise the quality of the codebase.",
    highlights: [
      "Designed and implemented organization management and collaborative actions inside the offline-first architecture.",
      "Improved performance and code quality across an existing two-year-old codebase.",
      "Worked in a team of React Native and Ruby developers, and gave feedback that improved the team’s process.",
    ],
    challenge:
      "The app is offline-first: every device keeps its own copy of the data and queues edits locally. Multi-user organizations made that hard, because two members can edit the same record while both are offline. When they reconnect, a sync layer resolves the conflicts centrally and sends one organization state back to every device. Most of the work went into that sync and conflict handling.",
    proof: {
      quote:
        "One of those valuable developers you'd want to build your team around — a pragmatic problem solver, keen to improve code and product quality while keeping the user in mind.",
      name: "Sebastiaan Ordelman",
      role: "Product Director & CTO",
    },
    stack: ["React Native", "Node.js", "Offline-first"],
    diagram: {
      caption:
        "fig. two devices, one org: offline edits queue locally, conflicts resolve centrally, every device converges.",
    },
  },
];
