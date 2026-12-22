/**
 * Content shapes. Every content export in src/content/ is annotated with one
 * of these so pages and components share a single contract.
 *
 * Strings marked "rich text" support the inline-markup subset rendered by
 * src/lib/richText.tsx: **text** -> <strong>, *text* -> <em>,
 * [label](href) -> a link.
 */

export type NavItem = {
  label: string;
  href: string;
};

export type SectionIntro = {
  /** Two-digit section number, e.g. "01". */
  num: string;
  title: string;
  aside?: string;
  /** Optional link appended after the aside text. */
  asideLink?: NavItem;
  /**
   * Text after the link. When present the link renders inline (no arrow)
   * so the aside reads as one sentence: "…skip this and [book the call]."
   */
  asideTail?: string;
};

export type PageHero = {
  eyebrow: string;
  /** Rich text. */
  title: string;
  lede: string;
  /** Plain-text page summary for <meta name="description">, og and feeds. */
  metaDescription: string;
};

/**
 * The home hero's inline disclosure: the lede's closing sentence carries a
 * term ("I also work on [AI Reliability].") that opens a short note under
 * the lede.
 */
export type HeroNote = {
  /** The sentence around the term. */
  before: string;
  term: string;
  /** Closes that sentence and the paragraph. */
  after: string;
  /** Rich text: the note itself. */
  text: string;
};

/** A row of the home hero's technical-profile rail: a mono key over two lines. */
export type HeroProfileRow = {
  label: string;
  /** The bold line ("TypeScript · AWS · GCP"). */
  primary: string;
  /** The lighter line under it. */
  secondary: string;
};

export type Hero = {
  /** "·"-separated; each segment wraps as a unit. */
  eyebrow: string;
  /** Rich text. */
  title: string;
  /** The lede up to the note's sentence, which closes the same paragraph. */
  lede: string;
  note: HeroNote;
  /** A line of its own under the lede; the note opens between the two. */
  location: string;
  /** The ink pill and the ghost link beside it. */
  actions: { primary: NavItem; secondary: NavItem };
  /** The rail beside the text; `label` names the aside and its phone toggle. */
  profile: { label: string; rows: HeroProfileRow[] };
};

export type WorkItem = {
  period: string;
  title: string;
  /** "Role · Company" sub-line. */
  role: string;
  /** Rich text — stats emphasized with **…**. */
  body: string;
  tags: string[];
};

/** One of the three ways of working together (home section 01). */
export type Engagement = {
  /** Single-letter index ("A"). */
  id: string;
  title: string;
  /** Rich text: a card may close on a link to the section it summarises. */
  body: string;
  /** The foot line: who or what the format is for. */
  when: string;
};

/** The home review section's engagement panel: three steps on one rail. */
export type EngagementPanel = {
  title: string;
  bring: { label: string; text: string };
  /** The two lenses, set side by side in serif. */
  lenses: { label: string; items: string[] };
  receive: {
    label: string;
    /** aria-label of the deliverables list. */
    listLabel: string;
    items: string[];
  };
  /** The teal mono line at the rail's end: "Fixed scope · Two to three weeks". */
  scope: string;
  duration: string;
};

/**
 * A context the review is read in. Links to that context's page; until the
 * page exists, to the booking section, with `ariaLabel` naming the action.
 */
export type ReviewContextItem = {
  name: string;
  desc: string;
  href: string;
  ariaLabel?: string;
};

export type Testimonial = {
  /** Verbatim — never rewrite real quotes. */
  quote: string;
  /**
   * A shorter cut of the same quote for compact placements (the review
   * page's slider). A verbatim subset of `quote`, never a paraphrase.
   */
  shortQuote?: string;
  name: string;
  role: string;
  /** Optional link to the author's public profile (LinkedIn). */
  href?: string;
};

export type Post = {
  /** /blog/<slug> route segment; also the markdown filename in src/content/posts. */
  slug: string;
  title: string;
  /** ISO date, e.g. "2026-06-09". */
  date: string;
  /** Minutes — computed from word count by src/lib/posts.ts, not authored. */
  readTime: number;
  tags: string[];
  excerpt: string;
  /**
   * Optional copy for search results and share cards. The page and the feed
   * keep `title` and `excerpt`. `metaTitle` is the search title, `cardTitle`
   * the share card's (see `articleCardTitle` in src/lib/cardTitle.ts for what
   * the card shows without one).
   */
  metaTitle?: string;
  cardTitle?: string;
  metaDescription?: string;
  /** Cover figure, e.g. "/blog/covers/<slug>.svg". */
  cover: string;
  coverAlt: string;
  /** ISO date of the last substantive revision, when one happened. */
  updated?: string;
  /**
   * Public copies of this article on other platforms (dev.to, Medium
   * publications…), each declaring this site as its canonical. Feeds the
   * article's JSON-LD `sameAs` only; never rendered. Empty when none.
   */
  syndication: string[];
};

export type PostWithBody = Post & {
  /** Raw markdown body (no frontmatter). */
  body: string;
};

export type CaseStudy = {
  /** Anchor id, jump-nav target and diagram-registry key. */
  id: string;
  /** Short evidence summary shared by the portfolio schema and llms.txt. */
  metaDescription: string;
  name: string;
  /** "Sector · qualifier" mono kicker. */
  sector: string;
  period: string;
  role: string;
  engagement: string;
  /** Rich text: the role in two to four sentences, its figures in **bold**. */
  intro: string;
  /** Rich text, one entry per bullet. */
  highlights: string[];
  /** Rich text: the hardest problem of the engagement, the one the diagram shows. */
  challenge: string;
  proof: Testimonial | null;
  stack: string[];
  /**
   * Present when the case shows a diagram. The animated SVG is registered by
   * `id` in src/components/CaseDiagram; the caption (outward-facing copy)
   * lives here with the rest of the case content.
   */
  diagram?: { caption: string };
};

export type WorkSection = SectionIntro & { items: WorkItem[]; cta?: NavItem };
export type EngagementsSection = SectionIntro & { items: Engagement[] };
export type ReviewSection = SectionIntro & {
  /** One paragraph under the head: what the review is and who it is for. */
  intro: string;
  panel: EngagementPanel;
  context: { label: string; items: ReviewContextItem[] };
};
export type TestimonialsSection = SectionIntro & { items: Testimonial[] };
export type WritingSection = SectionIntro & {
  /** One line under the head ("Research and practical work on…"). */
  intro: string;
  /** How many of the newest posts the landing section shows. */
  featuredCount: number;
};

/**
 * The booking band (`BookingBand`): one button loads Cal.com (click-to-load,
 * AGENTS.md "Contact booking"). The home page and /work share one; the
 * customer-operations review page has its own. The event is `calEvent` in
 * site.ts.
 */
export type BookingBandContent = {
  label: string;
  /** Rich text. */
  title: string;
  /** One paragraph per entry. */
  body: string[];
  /** The small line under the body ("No preparation or system access needed."). */
  prep?: string;
  /** Above the email link. */
  mailPrompt: string;
  card: {
    /** Site-authored header, shown until Cal's own event details load. */
    title: string;
    meta: string;
    /** The click-to-load button. */
    button: string;
    /** Under the button: names the third party the click will contact. */
    note: string;
    privacyLabel: string;
    /** Status line while the booker loads. */
    loading: string;
    /** Status after the slow-load timeout, before the email fallback link. */
    slow: string;
    /** Status when the embed cannot load, before the email fallback link. */
    failed: string;
    emailFallback: string;
    /** aria-label of the calendar region. */
    slotLabel: string;
    /** title of the booker iframe once it has loaded. */
    iframeTitle: string;
  };
};

export type NotFound = {
  eyebrow: string;
  /** Rich text. */
  title: string;
  lede: string;
  links: NavItem[];
};

/** Copy for the article Discussion section (comments). */
export type DiscussionContent = {
  heading: string;
  namePlaceholder: string;
  bodyPlaceholder: string;
  /** Small note next to the post button ("Posted publicly. …"). */
  hint: string;
  postLabel: string;
  replyLabel: string;
  cancelLabel: string;
  /** `{name}` interpolates the parent commenter's first name. */
  replyPlaceholder: string;
  removedLabel: string;
  empty: string;
  /** Screen-reader announcement after a successful post. */
  posted: string;
  errorGeneric: string;
  errorRate: string;
  /** Remember-me / sign-in affordance. */
  signInPrompt: string;
  signInGoogle: string;
  signInGithub: string;
  /** `{name}` interpolates the remembered account name. */
  signInAs: string;
  /** `{name}` interpolates the signed-in account name. */
  postingAs: string;
  signOut: string;
  signInFailed: string;
  deleteLabel: string;
  deleteConfirm: string;
  deleteFailed: string;
  deleteNeedsSignIn: string;
  /** Comment badges. */
  badgeAuthor: string;
  badgeMember: string;
  badgeGuest: string;
  /** Warning dialog shown before an anonymous post. */
  anonTitle: string;
  anonBody: string;
  anonSignIn: string;
  anonPostAnyway: string;
  anonCancel: string;
};

/**
 * Copy for the article code-reference pane (CodePeek). `{path}`, `{start}`,
 * `{end}` and `{line}` interpolate in the dialog labels.
 */
export type CodePeekContent = {
  /** Mono eyebrow above the repo line. */
  eyebrow: string;
  /** Range slot for a reference without a line range. */
  wholeFile: string;
  openOnGithub: string;
  copyPermalink: string;
  /** Transient label after a copy. */
  copied: string;
  loadError: string;
  /** Close-button labels: desktop pane / phone sheet. */
  closePane: string;
  closeSheet: string;
  /** aria-label of the file-tabs nav. */
  filesLabel: string;
  resizeLabel: string;
  resizeHint: string;
  /** aria-labels of the round copy button (phone). */
  copyLabel: string;
  copiedLabel: string;
  /** Dialog labels. */
  rangeLabel: string;
  lineLabel: string;
};

/** One numbered block of the privacy notice. */
export type PrivacySection = {
  /** Two-digit index shown in the mono kicker ("01"). */
  num: string;
  title: string;
  /** Rich text paragraphs. */
  body: string[];
};

/**
 * /privacy page copy. Every claim here is a statement about what the code
 * actually does: change one and the other has to move with it.
 */
export type PrivacyNotice = {
  hero: PageHero;
  /** ISO date of the last substantive change, shown under the hero. */
  updated: string;
  /** Mono prefix for that date ("Last updated"). */
  updatedLabel: string;
  sections: PrivacySection[];
  /** Closing block; its email link renders from `site.email`. */
  contact: PrivacySection & { emailHint: string };
};

/* ---------- Questions (`QuestionList`) ---------- */

export type Question = {
  /** "01" … "14" */
  num: string;
  q: string;
  a: string;
};

export type QuestionsSection = SectionIntro & {
  items: Question[];
  /** How many rows show before the "more" row; absent, every row shows. */
  visibleCount?: number;
  /** The "more" row's label ("Nine more questions"). */
  moreLabel?: string;
};

/* ---------- The customer-operations review page (/customer-operations-review) ---------- */
/*
 * Design source: the approved customer-operations reference page
 * (dbln-review-customer-operations.html, 2026-11-03). Section ids and
 * in-page hrefs come from `anchors` in src/content/customerOperations.ts.
 */

/** A row of the hero panel's "Comes out" list: number, title, format. */
export type GlanceRow = { num: string; title: string; format: string };

export type CustomerOperationsHero = {
  eyebrow: string;
  /** Rich text: the emphasised close ("*handle next*"). */
  title: string;
  lede: string;
  /** Plain-text name of the offer for <title>, the breadcrumb and the Service schema. */
  pageTitle: string;
  /** Plain-text page summary for <meta name="description"> and og. */
  metaDescription: string;
  /** The two doors: primary pill, ghost text link. */
  doors: { primary: NavItem; secondary: NavItem };
  panel: {
    title: string;
    goesIn: { label: string; items: { title: string; body: string }[] };
    lenses: {
      label: string;
      items: { title: string; body: string }[];
      /** The line under the two lenses ("Trace the behavior back to the system."). */
      bridge: string;
    };
    comesOut: { label: string; items: GlanceRow[] };
    /** The teal mono line at the foot of the rail ("Two to three weeks"). */
    timeline: string;
  };
};

/** The three panels of the story illustration sprite, left to right. */
export type StoryArt = "team" | "pattern" | "conditions";

type StoryCardBase = {
  /** For the live status line ("Showing the doubt."). */
  name: string;
  /** aria-label of the card ("Step 1 of 3: the doubt"). */
  ariaLabel: string;
  /** Teal uppercase label ("THE TRIGGER", "01 · THE DOUBT"). */
  label: string;
  title: string;
};

/** A card of the horizontal review story: the narrow trigger, or an illustrated step. */
export type StoryCard =
  | (StoryCardBase & { kind: "trigger" })
  | (StoryCardBase & {
      kind: "step";
      art: StoryArt;
      /** aria-label of the illustration. */
      artAlt: string;
      /** The paragraph that flows around the illustration with the title. */
      lead: string;
      body?: string;
      /** The serif pull line in the wash box (step 2). */
      finding?: string;
      /** Rich text: the small line after the finding ("**Also found:** …"). */
      more?: string;
    });

export type StorySection = SectionIntro & {
  /** The Back/Next controls: the nav's aria-label and the two button labels. */
  nav: { label: string; back: string; next: string };
  /** aria-label of the scrolling region. */
  railLabel: string;
  /** Live status line; `{name}` interpolates the settled card's `name`. */
  status: string;
  cards: StoryCard[];
};

export type ProcessStep = {
  /** "0" … "6"; also the list's start number. */
  num: string;
  name: string;
  /** Right-aligned time indicator ("Days 1–2"). */
  timing: string;
  summary: string;
  prose: string;
  team: string;
  checkpoint: string;
};

export type ProcessPhase = {
  title: string;
  note: string;
  steps: ProcessStep[];
  /** Rich text: the wash line under the phase ("**If something critical turns up:** …"). */
  critical?: string;
};

export type ProcessSection = SectionIntro & {
  /** The two dt labels of every step's detail. */
  meta: { team: string; checkpoint: string };
  phases: ProcessPhase[];
};

export type DeliverableKey = "summary" | "findings" | "design" | "roadmap" | "checks";

/** The three rollout-gate files of the checks editor. */
export type CheckCaseKey = "retry" | "cap" | "status";

/** An inline cross-reference ("(G01)") that opens another deliverable, and a gate file in it. */
export type XRef = { label: string; go: DeliverableKey; caseKey?: CheckCaseKey };

/** Text with inline cross-references. */
export type RefText = (string | XRef)[];

export type LabelledValue = { label: string; value: RefText };

export type Deliverable = {
  key: DeliverableKey;
  title: string;
  /** Shorter title for the picker, when the full one is long. */
  navTitle?: string;
  format: string;
  purpose: string;
};

export type CheckLine = { tone?: "comment" | "key" | "string"; text: string };

export type CheckCase = {
  key: CheckCaseKey;
  filename: string;
  lines: CheckLine[];
  /** The failing run's title ("G01 · Duplicate payment") and its detail. */
  failure: string;
  expected: string;
};

/** The texts of the design finding's architecture diagram; the geometry is the component's. */
export type ArchitectureLabels = {
  alt: string;
  runtime: string;
  service: string;
  tool: string;
  faultFrom: string;
  faultTo: string;
  store: [string, string];
  api: string;
  apiMeta: string;
};

export type DeliverablesBrowser = SectionIntro & {
  /** aria-label of the deliverable picker. */
  pickerLabel: string;
  items: Deliverable[];
  summary: { label: string; heading: string; bullets: RefText[]; bottom: string };
  findings: { label: string; heading: string; body: string; evidence: LabelledValue[] };
  design: {
    label: string;
    heading: string;
    body: string;
    columns: LabelledValue[];
    diagram: ArchitectureLabels;
  };
  roadmap: {
    step: { label: string; heading: string; body: string; meta: LabelledValue[] };
    /** The collapsed later items. */
    next: string[];
  };
  checks: {
    /** aria-label of the file list. */
    filesLabel: string;
    folders: { gates: string; regression: string; fixtures: string };
    /** Before the open file's name ("gates / "). */
    openPrefix: string;
    cases: CheckCase[];
    regression: string[];
    fixtures: string[];
    terminal: { command: string; runs: { status: "pass" | "fail"; text: string }[] };
    note: string;
  };
};

export type ReviewerCard = SectionIntro & {
  /** Under the name; the name and portrait are `site.name` / `site.portrait`. */
  role: string;
  location: string;
  bio: string[];
  commitment: string;
  /** A profile (new tab) or a page of this site. */
  links: NavItem[];
  testimonial: {
    label: string;
    /** A verbatim cut of a quote in `testimonials` (site.ts). */
    quote: string;
    name: string;
    role: string;
    href?: string;
  };
  writing: {
    label: string;
    all: NavItem;
    articles: { title: string; desc: string; href: string }[];
  };
};
