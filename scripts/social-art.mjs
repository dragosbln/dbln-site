// The non-article cards share one frame and the site's own logo, photograph
// and typefaces. Render all five with node scripts/render-cover-png.mts --social.
import { readFileSync } from "node:fs";
import { cards } from "../src/content/social.ts";
import { site } from "../src/content/site.ts";

const mark = readFileSync("src/app/icon.svg", "utf8").replace(/^[\s\S]*?<\/style>|<\/svg>/g, "");
const photo = readFileSync("public" + site.portrait).toString("base64");

const designs = {
  home: {
    label: "Independent consultant",
    title: "Senior Software",
    emphasis: "Engineer &amp; Architect",
    footer: "TypeScript   ·   Node.js   ·   AWS   ·   GCP",
    art: `
      <clipPath id="crop"><circle r="157"/></clipPath>
      <circle r="167" stroke="#0a5b55" stroke-width="1.5" fill="none"/>
      <image x="-157" y="-157" width="314" height="314" clip-path="url(#crop)" href="data:image/jpeg;base64,${photo}"/>`,
  },
  work: {
    label: "Selected work · Six case studies",
    title: "Software engineering",
    emphasis: "&amp; architecture",
    footer: "Pie Insurance   ·   Bullseye   ·   Parentool",
    art: `
      <g stroke="#17191c" stroke-width="2.5" stroke-linejoin="round">
        <path d="M-158 52 0 -29 158 52V75L0 156 -158 75Z" fill="#d2cec3"/>
        <path d="M-158 52 0 133 158 52 0 -29Z" fill="#efebe2"/>
        <path d="M0 133v23" />
        <path d="M-158 -18 0 -99 158 -18V5L0 86 -158 5Z" fill="#0a5b55"/>
        <path d="M-158 -18 0 63 158 -18 0 -99Z" fill="#9ad1c4"/>
        <path d="M0 63v23" />
        <defs><g id="module">
          <path d="M-72 0 0 -37 72 0V30L0 67 -72 30Z" fill="#d2cec3"/>
          <path d="M0 37 72 0V30L0 67Z" fill="#aaa89f"/>
          <path d="M-72 0 0 -37 72 0 0 37Z" fill="#faf8f2"/>
        </g></defs>
      </g>
      <g stroke="#17191c" stroke-width="2.5" stroke-linejoin="round">
        <use href="#module" y="-118"/><use href="#module" x="-83" y="-75"/>
        <use href="#module" x="83" y="-75"/><use href="#module" y="-32"/>
      </g>`,
  },
  writing: {
    label: "Writing",
    title: "Software architecture",
    emphasis: "&amp; AI reliability",
    footer: "System design   ·   AI agents   ·   Testing",
    art: `
      <g stroke="#17191c" stroke-width="2.5" stroke-linejoin="round">
        <path d="M0 -60Q-60 -106 -162 -90V90Q-70 77 0 120Q70 77 162 90V-90Q60 -106 0 -60Z" fill="#17191c"/>
        <path d="M0 -60Q-65 -118 -148 -104V76Q-68 70 0 113Q70 70 148 76V-104Q65 -118 0 -60Z" fill="#e1dfd4"/>
        <path d="M0 -60Q-52 -117 -132 -118V60Q-60 62 0 113Q60 62 132 60V-118Q52 -117 0 -60Z" fill="#fcfaf5"/>
        <path d="M0 113V-60Q26 -110 93 -145V30Q40 52 0 113Z" fill="#82c7b9" stroke="#0a5b55"/>
        <path d="M0 -60Q-52 -117 -132 -118V60Q-60 62 0 113Z" fill="#fcfaf5"/>
        <path d="M-109 -80Q-68 -72 -25 -44M-109 -55Q-68 -47 -25 -19M-109 -30Q-68 -22 -25 6M-109 -5Q-77 0 -56 13"
          fill="none" stroke="#64665e" stroke-width="4" stroke-linecap="round"/>
      </g>`,
  },
  customerOperations: {
    label: "Independent · Fixed scope",
    title: "AI reliability review",
    emphasis: "for customer service",
    footer: "One workflow   ·   Two to three weeks",
    art: `
      <g fill="none" stroke="#17191c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
        <path d="M-57 0H-5V-89H64M-5 0V89H64M52 -100L64 -89 52 -78M52 78L64 89 52 100"/>
        <rect x="-19" y="-14" width="28" height="28" transform="rotate(45 -5 0)" fill="#f6f4ef"/>
        <path d="M-146 -43H-78Q-56 -43 -56 -21V22Q-56 44 -78 44H-117L-148 68V44Q-168 44 -168 22V-21Q-168 -43 -146 -43Z" fill="#17191c"/>
        <path d="M-142 -10H-82M-142 10H-106" stroke="#f6f4ef" stroke-width="6"/>
        <circle cx="120" cy="-89" r="44" fill="#0a5b55" stroke="#0a5b55"/>
        <path d="M100 -89L114 -75 140 -103" stroke="#fff" stroke-width="6"/>
        <circle cx="120" cy="89" r="44" fill="#f6f4ef"/>
        <circle cx="120" cy="77" r="11"/>
        <path d="M98 110C98 87 142 87 142 110"/>
      </g>`,
  },
  site: {
    label: "Personal website",
    title: site.name,
    emphasis: "dbln.me",
    footer: site.location,
    art: `<circle r="142" fill="#0a5b55"/><g transform="translate(-100,-115) scale(.94)" fill="#f6f4ef">${mark}</g>`,
  },
};

export function socialCards() {
  return Object.entries(designs).map(([key, { label, title, emphasis, footer, art }]) => ({
    file: "public" + cards[key].url,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="#17191c">
      <defs>
        <pattern id="grid" width="21" height="21" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill="#0a5b55" opacity=".23"/>
        </pattern>
      </defs>
      <rect width="1200" height="630" fill="#f6f4ef"/>
      <path d="M66 110H1134M66 520H1134" stroke="#cbc7bd" stroke-width="1.5"/>
      <g transform="translate(57 33) scale(.23)">${mark}</g>
      <text x="114" y="71" font-family="Hanken Grotesk" font-weight="700" font-size="31">${site.name}</text>
      <g font-family="Spline Sans Mono" font-weight="500" font-size="21" letter-spacing="2.8" fill="#0a5b55">
        <text x="1134" y="70" text-anchor="end">DBLN.ME</text>
        <text x="70" y="224">${label.toUpperCase()}</text>
      </g>
      <g font-family="Newsreader" font-size="76" font-weight="440" letter-spacing="-2.2" word-spacing="4" style="font-variation-settings:'opsz' 60">
        <text x="66" y="329">${title}</text>
        <text x="66" y="417" fill="#0a5b55" font-style="italic">${emphasis}</text>
      </g>
      <rect x="790" y="143" width="362" height="345" fill="url(#grid)"/>
      <g transform="translate(964 315)">${art}</g>
      <text x="69" y="584" font-family="Hanken Grotesk" font-size="29" font-weight="500" xml:space="preserve">${footer}</text>
      <g fill="#0a5b55" transform="translate(1126 575)">
        <circle r="6"/><circle cx="-24" r="6" opacity=".5"/><circle cx="-48" r="6" opacity=".22"/>
      </g>
    </svg>`,
  }));
}
