import type {
  BookingBandContent,
  CodePeekContent,
  Contact,
  ContactBooking,
  DiscussionContent,
  EngagementsSection,
  Hero,
  NavItem,
  NotFound,
  ReviewSection,
  TestimonialsSection,
  WorkSection,
  WritingSection,
} from "./types";

/**
 * Single source of truth for site-wide content and identity.
 * Components render this content; they must not contain copy of their own.
 * Inline markup: **text** -> <strong>, *text* -> <em>, [label](href) -> a
 * link (src/lib/richText.tsx).
 */

export const site = {
  url: "https://dbln.me",
  name: "Dragos Bilaniuc",
  company: "Luckylabs Software SRL",
  /** Short brand form, e.g. the header's "/ Luckylabs". */
  companyShort: "Luckylabs",
  role: "Senior Software Engineer & Architect · Independent Consultant",
  // DRAFT, composed for production: the design reference carried no page
  // title. The description is the home hero's lede, in one piece.
  title: "Dragos Bilaniuc · Senior Software Engineer & Architect",
  description:
    "Since 2019, I’ve been taking greenfield products from zero to launch and growth, and modernizing systems inside large enterprise platforms. I also work on AI Reliability.",
  email: "dragos@dbln.me",
  location: "Cluj-Napoca, Romania",
  /** Structured halves of `location`, for the Person schema's PostalAddress. */
  locality: "Cluj-Napoca",
  countryCode: "RO",
  /** The portrait in public/: the reviewer cards of the two review pages. */
  portrait: "/images/dragos-640.jpg",
  /**
   * The CV, a PDF in public/. Links to it open the browser's own viewer in a
   * new tab (`hrefKind` "file"); to publish a new version, replace the file.
   */
  cv: "/dragos-bilaniuc-cv.pdf",
  socials: {
    devto: "https://dev.to/dragosbln",
    github: "https://github.com/dragosbln",
    linkedin: "https://www.linkedin.com/in/dragosbln",
    x: "https://twitter.com/dragosbln",
  },
} as const;

/** Ordered social links for display (schema.ts reads site.socials directly). */
export const socialLinks: NavItem[] = [
  { label: "dev.to", href: site.socials.devto },
  { label: "github", href: site.socials.github },
  { label: "linkedin", href: site.socials.linkedin },
  { label: "x", href: site.socials.x },
];

/**
 * The header. Work and Writing lead to their own pages, the review to its
 * section of the home page, and the CV (last, before the button) opens the
 * PDF. Section hrefs are "/#…" (not "#…") so they work from every page;
 * `ContentLink` renders each link by its kind.
 */
export const nav: { links: NavItem[]; cta: NavItem; menuLabel: string } = {
  links: [
    { label: "Work", href: "/work" },
    { label: "Writing", href: "/blog" },
    { label: "AI Reliability Review", href: "/#review" },
    { label: "CV", href: site.cv },
  ],
  // The header reaches the current page's own booking section when it has
  // one (HashLink `preferOnPage`), and the home page's from everywhere else.
  cta: { label: "Let’s talk", href: "/#contact" },
  // Names the button that opens the links from 860px down, where they
  // leave the bar for the menu panel.
  menuLabel: "Menu",
};

/**
 * The home hero (design: the landing reference of 2026-12-17): the lede ends
 * on a term that opens a short note, two actions, and the technical-profile
 * rail beside the text. The CV link is the header's alone (in the bar, and
 * in its menu from 860px down).
 */
export const hero: Hero = {
  eyebrow: site.role,
  title:
    "I bring *startup pragmatism* to enterprise projects and *enterprise rigor* to early-stage products.",
  lede: "Since 2019, I’ve been taking greenfield products from zero to launch and growth, and modernizing systems inside large enterprise platforms.",
  note: {
    before: "I also work on ",
    term: "AI Reliability",
    after: ".",
    text: "My AI work focuses on two questions. How can we ship AI-assisted code reliably? And when an agent acts inside a product, how do we know it took the right action? Read about it on [my blog](/blog?tag=ai).",
  },
  actions: {
    primary: { label: "Let’s talk", href: "/#contact" },
    secondary: { label: "See selected work", href: "/#work" },
  },
  profile: {
    label: "Technical profile",
    rows: [
      {
        label: "Core stack",
        primary: "TypeScript · AWS · GCP",
        secondary: "Node.js · Next.js · Postgres",
      },
      {
        label: "Architecture depth",
        primary: "Microservices · Auth · Observability",
        secondary: "DDD · Security · Event-Driven",
      },
      {
        label: "AI Engineering",
        primary: "AI Agents · Tool Design · MCP",
        secondary: "Agent Tracing · RAG · Evals",
      },
    ],
  },
};

/** Landing section 01: the three formats of working together. */
export const engagements: EngagementsSection = {
  num: "01",
  title: "How I engage",
  aside: "Three formats for working together.",
  items: [
    {
      id: "A",
      title: "Hands-on engineering & architecture",
      body: "I join your team to build a new product or feature, or modernize an existing system. I can lead the project or own a piece of it alongside your engineers, from the first design decisions through rollout.",
      when: "For a single project or a long-term engagement",
    },
    {
      id: "B",
      title: "Technical product advisory",
      body: "I help you weigh the engineering trade-offs behind a product idea, decide what belongs in the next release, and turn those decisions into a development brief or roadmap your team can use.",
      when: "For founders and product leads deciding what to build next",
    },
    {
      id: "C",
      title: "Fixed-scope AI reliability review",
      body: "I review one AI workflow before you launch it or give it more autonomy. You get findings, recommended changes, and checks your team can rerun. [See what the review covers](/#review).",
      when: "For teams building agents that take action",
    },
  ],
};

export const work: WorkSection = {
  num: "02",
  title: "Selected work",
  asideLink: { label: "Full case studies", href: "/work" },
  cta: { label: "Read all six case studies, in depth", href: "/work" },
  items: [
    {
      period: "2025–26",
      title: "Auth system re-architecture",
      role: "Lead Architect & Engineer · Pie Insurance",
      body: "Owned the authentication track of a unified frontend re-architecture across a Partner Portal with **7 micro-frontends** and **50+ backend microservices and BFFs**. Wrote the ADRs (framework, token storage, OAuth, multi-pool Cognito) and migrated the legacy Amplify/SRP auth to a modern OAuth flow on Cognito Managed Login.",
      tags: [
        "AWS",
        "OAuth2",
        "Cognito",
        "Security",
        "TypeScript",
        "Node.js",
        "Next.js",
        "Vercel",
        "Modernization",
      ],
    },
    {
      period: "2025",
      title: "Notifications & self-serve documents",
      role: "System Design · Pie Insurance",
      body: "Designed a generic notification system that works with **50+ services**, and applied it to ship a self-serve document-generation feature that cut manual support requests for document tracking by **roughly 80%** for over **20,000 insurance agents**.",
      tags: [
        "AWS",
        "Lambda",
        "CDK",
        "SNS",
        "SQS",
        "Microservices",
        "BFFs",
        "DynamoDB",
        "TypeScript",
        "Node.js",
        "Next.js",
      ],
    },
    {
      period: "2024–25",
      title: "Event-driven microservices backend",
      role: "Lead Backend Architect · Bullseye Web3 Studio",
      body: "Architected and led the event-driven microservices backend for a greenfield gaming project with an in-game economy, real-time interactions and social features, from zero to **150,000+ registered users**. GCP stayed **under $500/month** across 10+ services, mostly by deciding what not to build before product-market fit.",
      tags: [
        "GCP",
        "Cloud Run",
        "Pub/Sub",
        "MongoDB",
        "Microservices",
        "Modular Monoliths",
        "AI integrations",
        "Blockchain",
      ],
    },
    {
      period: "2020–25",
      title: "Healthtech, zero to one",
      role: "Fractional CTO · Parentool",
      body: "Acted as fractional CTO of a health-tech startup. Over 4 years, we took the product from idea to **12,000+ users** and **4,000 paid in-app conversations** across 50+ specialists, fully organic. Peaked at **#3 in App Store Health & Fitness**. Owned stack, team and delivery end to end.",
      tags: [
        "GCP",
        "Firebase",
        "TypeScript",
        "React Native",
        "Node.js",
        "Project Management",
      ],
    },
  ],
};

/** The customer-operations review page (src/content/customerOperations.ts). */
export const customerOperationsPath = "/customer-operations-review";

/**
 * Landing section 05: the engagement at a glance, beside the contexts the
 * review is read in. Each context links to its own page once that page
 * exists; until then it leads to the booking section, as Finance does.
 */
export const review: ReviewSection = {
  num: "05",
  title: "The AI Reliability Review",
  intro:
    "An independent review for teams preparing to release or expand AI agents or workflows. I examine agent behaviour and system design to establish what needs to change and how to verify it.",
  panel: {
    title: "The engagement, at a glance",
    bring: {
      label: "You bring",
      text: "One workflow and the next rollout decision.",
    },
    lenses: {
      label: "I review",
      items: ["Agent behaviour", "System design"],
    },
    receive: {
      label: "You receive",
      listLabel: "Review deliverables",
      items: ["Findings", "Roadmap", "Runnable checks"],
    },
    scope: "Fixed scope",
    duration: "Two to three weeks",
  },
  context: {
    label: "Review in context",
    items: [
      {
        name: "Customer relations",
        desc: "Customer-service agents, actions and handoffs.",
        href: customerOperationsPath,
      },
      // TODO(finance): links its own page once that exists; flip `href` to
      // it (and drop `ariaLabel`), nothing else changes.
      {
        name: "Finance",
        desc: "Invoices, payments and financial records.",
        href: "/#contact",
        ariaLabel: "Discuss a finance workflow",
      },
    ],
  },
};

export const testimonials: TestimonialsSection = {
  num: "03",
  title: "What teams say",
  aside: "From the people I’ve worked with.",
  asideLink: {
    label: "More on LinkedIn",
    href: `${site.socials.linkedin}/details/recommendations/`,
  },
  items: [
    {
      quote:
        "Before diving into the code, he takes the time to thoroughly understand the business requirements — that meticulous upfront analysis lets him anticipate complex edge cases and architectural roadblocks long before they reach production. He has the rare maturity to provide constructive pushback when necessary.",
      name: "Shilpi Reddy",
      role: "Engineering Leader · Pie Insurance",
      href: "https://www.linkedin.com/in/shilpi-reddyreddy-942408a/",
    },
    {
      quote:
        "He helped me transform my initial concepts into clear, structured documentation and provided insights that added real value to the project. What impressed me most was his ability to communicate technical concepts in a way that was accessible to everyone, ensuring alignment across the board. A consummate professional.",
      shortQuote:
        "What impressed me most was his ability to communicate technical concepts in a way that was accessible to everyone, ensuring alignment across the board. A consummate professional.",
      name: "Emin Eskiocak",
      role: "PropTech Entrepreneur",
      href: "https://www.linkedin.com/in/emineskiocak/",
    },
    {
      quote:
        "He delivered a highly functional, almost bugless solution in the exact timeline we agreed — and could explain to us, non-technical people, everything happening in the backend.",
      name: "Petruța Costea",
      role: "Founder · Parentool",
      href: "https://www.linkedin.com/in/petru%C8%9Ba-%C8%9Bulig%C4%83/",
    },
  ],
};

// Articles themselves live in src/content/posts/*.md; the landing section
// shows the newest `featuredCount` of them (src/lib/posts.ts).
export const writing: WritingSection = {
  num: "04",
  title: "Writing",
  asideLink: { label: "Read the blog", href: "/blog" },
  intro: "Research and practical work on software architecture and AI reliability.",
  featuredCount: 3,
};

/** The booking band on /review (`Contact` + `BookingFlow`). */
export const contact: Contact = {
  label: "Book a call",
  title: "Ready to find out where your AI product *breaks?*",
  body: "Pick your situation, pick a time. The intro call is 30 minutes.",
};

/**
 * The booking card's own strings, the same in every `BookingBand`: one
 * button loads the Cal.com calendar for the event `booking.event` below.
 * Each band names the conversation itself (`card.title`).
 */
export const bandCard: Omit<BookingBandContent["card"], "title"> = {
  meta: "30 min · Google Meet",
  button: "Show available times",
  note: "The calendar loads from Cal.com when you click.",
  privacyLabel: "Privacy notice",
  loading: "Loading available times…",
  slow: "The calendar is taking longer than expected.",
  failed: "The calendar couldn’t load.",
  emailFallback: "Arrange a time by email.",
  slotLabel: "Choose a time with Dragos",
  iframeTitle: "Book a 30-minute conversation with Dragos",
};

/**
 * The booking band that closes the home page and /work (`BookingBand`). The
 * customer-operations review page has its own invitation over the same card
 * (customerOperations.ts).
 */
export const collaborationBand: BookingBandContent = {
  label: "Let’s talk",
  title: "Interested in *collaborating?*",
  body: [
    "I’m open to remote engineering contracts (EU/US), either project-based or long-term engagements, where I can shape the architecture and build alongside your team.",
    "I’m also available for technical product advisory and AI reliability reviews.",
  ],
  mailPrompt:
    "Prefer email? Send me a few lines about the project or a link to the role. Expected weekly commitment would be helpful too.",
  card: { ...bandCard, title: "Intro call" },
};

/**
 * Discussion (comments) copy. Taken from the blog-social design where it
 * exists; `hint` replaces the prototype's "Stored in your browser. Be
 * decent." (comments are no longer browser-local) — DRAFT for Dragos.
 */
export const discussion: DiscussionContent = {
  heading: "Discussion",
  namePlaceholder: "Your name",
  bodyPlaceholder:
    "Add to the discussion — push back, ask, or share where you've seen this play out.",
  hint: "Posted publicly. Be decent.",
  postLabel: "Post comment",
  replyLabel: "Reply",
  cancelLabel: "Cancel",
  replyPlaceholder: "Reply to {name}…",
  removedLabel: "Comment removed",
  empty: "No comments yet — start the discussion.",
  posted: "Posted.",
  errorGeneric: "That didn't post. Try again in a moment.",
  errorRate: "Too fast. Give it a few seconds.",
  signInPrompt: "Want to keep and manage your comments? Sign in.",
  signInGoogle: "Google",
  signInGithub: "GitHub",
  signInAs: "Sign in as {name}",
  postingAs: "Posting as {name}",
  signOut: "Sign out",
  signInFailed: "Sign-in didn't finish. You can still comment as a guest.",
  deleteLabel: "Delete",
  deleteConfirm: "Delete your comment?",
  deleteFailed: "Couldn't delete that. Try again.",
  deleteNeedsSignIn: "Sign in first. This comment belongs to your account.",
  badgeAuthor: "Author",
  badgeMember: "Signed in",
  badgeGuest: "Guest",
  anonTitle: "Post as a guest?",
  anonBody:
    "You are not signed in. A guest comment can't be edited or deleted later, and it isn't tied to you. Sign in to keep and manage it.",
  anonSignIn: "Sign in",
  anonPostAnyway: "Post as guest",
  anonCancel: "Cancel",
};

/**
 * The code-reference pane on articles (design: claude_websie/blog-social/
 * code-peek.js, `COPY`; spec in claude_websie/design_handoff_code_peek).
 */
export const codePeek: CodePeekContent = {
  eyebrow: "Referenced in this article",
  wholeFile: "whole file",
  openOnGithub: "Open on GitHub",
  copyPermalink: "copy permalink",
  copied: "copied",
  loadError: "Couldn't load this file",
  closePane: "Close pane",
  closeSheet: "Close",
  filesLabel: "Files",
  resizeLabel: "Resize pane",
  resizeHint: "Drag to resize · double-click to reset",
  copyLabel: "Copy permalink",
  copiedLabel: "Link copied",
  rangeLabel: "{path}, lines {start} to {end}",
  lineLabel: "{path}, line {line}",
};

/**
 * The Cal.com booking flow (direction 3a in claude_websie/directions/brief.html),
 * shared by every page that renders Contact. `value` strings are the option
 * values of the hidden `format` booking field on the Cal event type; they must
 * match Cal's configuration exactly or the prefill silently no-ops. The
 * "What are you weighing?" question lives inside Cal's own booking form.
 */
export const booking: ContactBooking = {
  formatStep: "01 · Where are you with your AI feature?",
  timeStep: "02 · Pick a time",
  formats: [
    {
      num: "01",
      title: "Live, and misbehaving",
      desc: "Users or support are flagging it.",
      value: "live-misbehaving",
      chip: "Misbehaving",
    },
    {
      num: "02",
      title: "Live, but unmeasured",
      desc: "Nobody can say how often it fails.",
      value: "live-unmeasured",
      chip: "Unmeasured",
    },
    {
      num: "03",
      title: "Not shipped yet",
      desc: "You want it reviewed before launch.",
      value: "pre-launch",
      chip: "Pre-launch",
    },
    {
      num: "04",
      title: "Something else",
      desc: "Architecture, CTO work, or not sure.",
      value: "other",
      chip: "Other",
    },
  ],
  emailHint: "Prefer email? That works too.",
  veil: "Pick your situation to open the calendar",
  veilNote: "The calendar loads from Cal.com.",
  restart: {
    title: "Switch your situation?",
    body: "Switching restarts the booking. Anything you entered is lost.",
    confirm: "Switch",
    cancel: "Keep booking",
  },
  confirmed: {
    label: "You're on the calendar",
    title: "Talk soon. The *invite is in your inbox.*",
    body: "The details are on the right and in your calendar invitation. Bring what you're seeing: the complaints, the odd outputs, the thing you can't measure. If something shifts, the invite has the links to move or cancel it.",
    focusLabel: "Focus",
    weighingLabel: "Weighing",
    emailHint: "Something to send ahead? Email works.",
    timeStep: "02 · Scheduled",
    card: {
      title: "This meeting is scheduled",
      body: "A calendar invitation with all the details went to your email.",
      whatLabel: "What",
      whenLabel: "When",
      whoLabel: "Who",
      whereLabel: "Where",
      what: "Intro call · 30 min",
      where: "Google Meet",
      reschedule: "Reschedule",
      cancel: "Cancel",
    },
  },
  event: {
    title: "Intro call",
    meta: "30 min · Google Meet",
    calLink: "dragosbln/30min",
    chipPrefix: "Situation: ",
  },
};

/** /404 page copy (src/app/not-found.tsx). */
export const notFound: NotFound = {
  eyebrow: "Error · 404",
  title: "That page *isn't here.*",
  lede: "The URL is wrong, the page has moved, or it was never real. Head back to the front, or pick one of these.",
  links: [
    { label: "Home", href: "/" },
    { label: "Selected work", href: "/work" },
    { label: "Writing", href: "/blog" },
  ],
};
