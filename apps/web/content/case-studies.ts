import type { ProjectLogoName } from "@/content/portfolio";

export type LinkIconKind = "download" | "github" | "chat" | "app" | "school";

/** Long-form project pages (/projects/[slug]). Every entry shows up under "More projects" on the others, without exception. Public facts only, taken from the knowledge base. */
export interface CaseStudy {
  slug: string;
  title: string;
  logo: ProjectLogoName;
  /** Used as <title> and for search results, so it names what the project is */
  seoTitle: string;
  /** Last real content change (YYYY-MM-DD) – goes into the sitemap as lastmod; update it when the page changes */
  updated: string;
  description: string;
  role: string;
  period: string;
  tagline: string;
  /** src = light mode, darkSrc = dark mode (the site follows the system setting) */
  image: { src: string; darkSrc?: string; alt: string };
  /** Three phone screenshots (390 × 844 @2x, dark) for the top of the case study – mobile first */
  mobile: { src: string; alt: string }[];
  /** Optional comparison with the version this project replaces */
  before?: { src: string; alt: string; width: number; height: number; caption: string };
  links: { label: string; href: string; icon: LinkIconKind }[];
  intro: string[];
  sections: { heading: string; items: string[] }[];
  stack: string[];
  /** schema.org type for structured data */
  schemaType: "SoftwareApplication" | "WebApplication" | "CreativeWork";
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "vorleser",
    title: "Vorleser",
    logo: "vorleser",
    updated: "2026-12-08",
    seoTitle: "Vorleser – open-source read-aloud app",
    description:
      "Free, open-source desktop app for macOS and Windows that turns any text into an audiobook, with natural voices and optional local AI voice cloning.",
    role: "Solo developer – idea, design, development and release",
    period: "Since 11/2026 · version 3",
    tagline: "Turns any text into an audiobook – free, without an account.",
    image: { src: "/images/projects/vorleser.jpg", darkSrc: "/images/projects/vorleser-dark.jpg", alt: "Download page of the Vorleser app with the app icon and download buttons for macOS and Windows" },
    mobile: [
      { src: "/images/projects/mobile/vorleser-1.jpg", alt: "The Vorleser download page on a phone: app icon, tagline and the download button for Mac" },
      { src: "/images/projects/mobile/vorleser-2.jpg", alt: "What Vorleser does: formats, natural voices, chapter menu, export and your own voice" },
      { src: "/images/projects/mobile/vorleser-3.jpg", alt: "Three illustrated steps for installing Vorleser on a Mac" }
    ],
    links: [
      { label: "Download page", href: "https://simon.schnetzer.at/vorleser/", icon: "download" },
      { label: "Source code on GitHub", href: "https://github.com/SimonSchneZzer/vorleser", icon: "github" }
    ],
    intro: [
      "Vorleser reads EPUB, PDF, plain text, Markdown, HTML and pasted text aloud in natural German and English voices. It also works offline, and if you want, it reads with your own voice as a local AI model that runs on your computer.",
      "It is my strongest own project: I built and published it on my own, from the first idea to releases for macOS and Windows with its own updater."
    ],
    sections: [
      {
        heading: "What it does",
        items: [
          "Natural voices in German and English, plus an offline voice",
          "Optional voice cloning: your own voice as a local AI model that runs on CPU and GPU",
          "Word-by-word follow-along highlighting, chapter menu and saved reading position",
          "Dictation, reading selected text from any app, bookmarks",
          "Export as audiobook (M4B, MP3, WAV) with chapter markers",
          "Text recognition (OCR) for scanned PDFs using the platform’s native OCR"
        ]
      },
      {
        heading: "How it is built",
        items: [
          "Python backend and a web interface without a build step, together in a native desktop window (pywebview)",
          "Frontend in HTML, CSS and vanilla JavaScript with its own German/English localisation",
          "Backend on Python 3.12 with an HTTP server and JSON API built only on the standard library",
          "Speech AI: edge-tts and piper-tts for speech, chatterbox-tts for voice cloning, faster-whisper for dictation and word timestamps",
          "Distribution via PyInstaller as .dmg for macOS and an installer for Windows, with partial updates",
          "Tests with pytest including browser tests; CI/CD with GitHub Actions builds and releases on every git tag"
        ]
      }
    ],
    stack: ["Python", "Vanilla JavaScript", "pywebview", "Speech AI", "faster-whisper", "PyInstaller", "GitHub Actions", "pytest"],
    schemaType: "SoftwareApplication"
  },
  {
    slug: "progressa",
    title: "Progressa",
    logo: "progressa",
    updated: "2026-12-08",
    seoTitle: "Progressa – real-time Kanban with AI coach",
    description:
      "Real-time Kanban app with planning poker, an AI coach and XP rewards, built by a five-person FH Salzburg team led by Simon Schnetzer as Scrum Master.",
    role: "Project lead / Scrum Master and frontend developer",
    period: "2026 · FH Salzburg · team of 5",
    tagline: "Real-time Kanban boards, planning poker, an AI coach and XP rewards.",
    image: { src: "/images/projects/progressa.jpg", darkSrc: "/images/projects/progressa-dark.jpg", alt: "Landing page of Progressa with the headline and a preview of the Kanban board" },
    mobile: [
      { src: "/images/projects/mobile/progressa-1.jpg", alt: "Progressa's landing page on a phone with the headline and the launch sign-up" },
      { src: "/images/projects/mobile/progressa-2.jpg", alt: "The Kanban board section: live cursors, team presence and drag & drop" },
      { src: "/images/projects/mobile/progressa-3.jpg", alt: "The AI coach suggesting next steps like breaking a task into smaller ones" }
    ],
    links: [
      { label: "Open Progressa", href: "https://app.progressa.team/", icon: "app" },
      { label: "FH Salzburg project page", href: "https://portfolio.fh-salzburg.ac.at/projects/2026-progressa", icon: "school" }
    ],
    intro: [
      "Progressa is a project management app for small teams, built in an interdisciplinary team of MultiMediaTechnology and MultiMediaArt students at FH Salzburg.",
      "I led the project as Scrum Master – agile, but not strictly by the textbook – and worked on the frontend. We used Progressa itself to manage our own development."
    ],
    sections: [
      {
        heading: "What it does",
        items: [
          "Kanban boards with drag and drop and real-time updates",
          "Epics and stories, and planning poker for shared effort estimation",
          "An AI coach with situational awareness and a “suggested ticket” feature",
          "Gamification with XP and level-ups for completed tasks"
        ]
      },
      {
        heading: "My part",
        items: [
          "Leading a five-person team: planning, sprints, priorities and coordination between design and development",
          "Frontend development in React on top of Supabase",
          "Dogfooding: running the team’s own work in Progressa and feeding the findings back into the product"
        ]
      }
    ],
    stack: ["React", "Supabase", "Figma", "Scrum"],
    schemaType: "WebApplication"
  },
  {
    slug: "curriculum-compass",
    title: "Curriculum Compass",
    logo: "compass",
    updated: "2026-12-28",
    seoTitle: "Curriculum Compass – FH Salzburg curricula",
    description:
      "Unofficial overview of all 41 FH Salzburg degree programmes by Simon Schnetzer: pick your major and electives and see every semester with ECTS and SWS.",
    role: "Concept, data pipeline, design and development",
    period: "2026",
    tagline: "Every FH Salzburg curriculum, tailored to your major – in one calm overview.",
    image: { src: "/images/projects/compass.jpg", darkSrc: "/images/projects/compass-dark.jpg", alt: "Curriculum Compass showing the MultiMediaArt master with the Producing specialisation, semester totals and courses" },
    mobile: [
      { src: "/images/projects/mobile/curriculum-compass-1.jpg", alt: "Curriculum Compass on a phone: pick your department at FH Salzburg" },
      { src: "/images/projects/mobile/curriculum-compass-2.jpg", alt: "The MultiMediaArt master with the Producing specialisation chosen and semester 1 with 30 ECTS" },
      { src: "/images/projects/mobile/curriculum-compass-3.jpg", alt: "The courses of a semester, split into the specialisation and courses for everyone" }
    ],
    links: [
      { label: "Open Curriculum Compass", href: "/compass/", icon: "app" },
      { label: "Source code on GitHub", href: "https://github.com/SimonSchneZzer/curriculum-compass", icon: "github" }
    ],
    intro: [
      "The official curriculum pages list every course of every major in one long table. Curriculum Compass turns them into a view of your own studies: choose your major or specialisation, pick your electives, and see what you take each semester.",
      "It covers 41 degree programmes in all six departments of FH Salzburg, in English and German, and works offline. It is unofficial; where it differs from the study regulations, the regulations apply."
    ],
    sections: [
      {
        heading: "What it does",
        items: [
          "Majors, specialisations and electives per programme, with ECTS and SWS totals and an estimate of the weekly workload",
          "Content and learning outcomes of every course in tooltips, so the page stays calm",
          "Search across all programmes and courses, also by short names such as MMA or CIS",
          "Choices are saved in the browser; a share link carries the picked electives",
          "An absence counter per course: count missed sessions and see at a glance whether you are fine (up to 25 %), need a compensation task (up to 50 %) or have failed",
          "Works offline as a progressive web app, interface in English and German"
        ]
      },
      {
        heading: "Data you can trust",
        items: [
          "A Python script reads the official curriculum pages and builds one JSON file per programme",
          "Special cases (bundled electives, choices that span several semesters) are checked against the programme brochures",
          "Errors on the source pages are shown with a note instead of being silently fixed",
          "A weekly check on my home server compares the data, the department pages and the brochures and notifies me about changes; nothing is published without review"
        ]
      }
    ],
    stack: ["HTML", "CSS", "JavaScript", "Python", "Service Worker", "Docker", "Caddy"],
    schemaType: "WebApplication"
  },
  {
    slug: "schnetzerhaus",
    title: "Altes Schnetzerhaus",
    logo: "schnetzerhaus",
    updated: "2027-01-01",
    seoTitle: "Schnetzerhaus – holiday house website",
    description:
      "Redesign by Simon Schnetzer for a holiday house in Lech am Arlberg: one calm page and a calendar of free dates that comes straight from the booking system.",
    role: "Concept, design and development",
    period: "Since 12/2026 · in progress",
    tagline: "A farmhouse from around 1790 gets a website that is easy to read and easy to look after.",
    image: { src: "/images/projects/schnetzerhaus.jpg", alt: "New home page of the Schnetzerhaus: large headline on pale green above a photo of the dark wooden house with green shutters" },
    mobile: [
      { src: "/images/projects/mobile/schnetzerhaus-1.jpg", alt: "The Schnetzerhaus home page on a phone with a photo of the house" },
      { src: "/images/projects/mobile/schnetzerhaus-2.jpg", alt: "The rooms on a phone: a wooden bedroom with beds and washbasin, more rooms to the side" },
      { src: "/images/projects/mobile/schnetzerhaus-3.jpg", alt: "Calendar on a phone: free days in green, booked days in red, arrival and departure days split diagonally" }
    ],
    before: {
      src: "/images/projects/schnetzerhaus-before.png",
      alt: "The previous website: small photos, small blue headings and narrow text columns",
      width: 768,
      height: 372,
      caption: "The website it replaces"
    },
    links: [],
    intro: [
      "The Alte Schnetzerhaus is a self-catering holiday house in Lech am Arlberg. Its website runs on a very old content management system, with small pictures and free dates typed in as a list.",
      "I am designing and building the replacement. It is not on the house’s own domain yet, so this page shows the current state of the work."
    ],
    sections: [
      {
        heading: "From three drafts to one",
        items: [
          "I built three complete drafts with different ideas instead of discussing one, and we chose together",
          "We removed elements from the different designs and combined what was left into one",
          "The familiar sections stayed: home, facilities, location, history and contact",
          "The house is usually full in winter, so pictures, texts and dates lead with summer"
        ]
      },
      {
        heading: "What guests see",
        items: [
          "One page with large photos, few colours and short texts, plus a page for each of the eight rooms",
          "A month calendar that shows free, booked, arrival and departure days at a glance",
          "The full history of the house, one chapter at a time",
          "Guests see what is free and then get in touch personally; there is no online booking on purpose"
        ]
      },
      {
        heading: "Dates without extra work",
        items: [
          "The calendar takes its dates from Hausbuch, the booking system I built for the house, so nobody maintains them twice",
          "Only booked and blocked periods reach the website, never a guest’s name",
          "The same data feeds an iCal file for booking portals"
        ]
      }
    ],
    stack: ["HTML", "CSS", "JavaScript", "Python", "iCal", "Docker", "nginx", "Caddy", "Playwright"],
    schemaType: "CreativeWork"
  },
  {
    slug: "hausbuch",
    title: "Hausbuch",
    logo: "hausbuch",
    updated: "2027-01-01",
    seoTitle: "Hausbuch – holiday house booking system",
    description:
      "Booking system by Simon Schnetzer for a holiday house: calendar, customers, invoices and statistics in one place instead of an Excel sheet.",
    role: "Concept, design and development",
    period: "Since 12/2026 · in use",
    tagline: "Twenty years of bookings move from an Excel sheet into a system that is easier to use than the sheet.",
    image: { src: "/images/projects/hausbuch.jpg", alt: "Hausbuch on a computer: the winter season as a calendar with green booking bars, and the next stays below (invented guests)" },
    mobile: [
      { src: "/images/projects/mobile/hausbuch-1.jpg", alt: "Hausbuch on a phone: who is in the house now, who comes next and which weeks are free (invented guests)" },
      { src: "/images/projects/mobile/hausbuch-2.jpg", alt: "The booking calendar on a phone with public holidays highlighted (invented guests)" },
      { src: "/images/projects/mobile/hausbuch-3.jpg", alt: "The customer list on a phone with buttons to call or write (invented guests)" }
    ],
    links: [
      { label: "Try the demo", href: "https://simon.schnetzer.at/hausbuch/", icon: "app" },
      { label: "Ask about buying it", href: "mailto:simon@schnetzer.at?subject=Hausbuch", icon: "chat" }
    ],
    intro: [
      "The Alte Schnetzerhaus is a holiday house in Lech am Arlberg. Its bookings lived in an Excel sheet that went back to 2006. Hausbuch replaces it and keeps customers, stays and invoices in one place.",
      "The real one holds guest data, so it only runs on a private network. The public demo is the same software with invented guests: everyone gets their own copy to try out, and it disappears afterwards. It is in German."
    ],
    sections: [
      {
        heading: "What it does",
        items: [
          "Shows half a year at a glance; a new stay is entered by dragging across the days, and double bookings are caught while dragging",
          "Creates invoices as PDF with a live preview, including tourist tax, VAT and partial payments",
          "One search finds customers, stays and invoices, and jumps to the exact field that matched",
          "Statistics on income, occupancy and free gaps, where a click on a figure leads to what is behind it"
        ]
      },
      {
        heading: "Made for everyday use",
        items: [
          "Designed around the daily work with bookings, and adjusted after feedback from real use",
          "Changes can be undone, and deleting always asks first",
          "The phone has its own view, mainly for looking things up: who is here, who comes next, what is still unpaid",
          "An Excel copy is saved every night, so the data never depends on my software alone"
        ]
      },
      {
        heading: "Under the hood",
        items: [
          "Python and SQLite without extra packages, and an interface without a framework",
          "The house’s new website and a booking portal receive the booked dates automatically, never a guest’s name",
          "Invoice numbers stay without gaps, and a finished invoice never changes; a correction gets a new number",
          "Automated tests cover the calculations and click through the interface; backups run daily"
        ]
      },
      {
        heading: "Use it for your own house",
        items: [
          "Would you like to use Hausbuch for your own holiday house? It is for sale on request",
          "Send me an email or use “Hausbuch anfragen” in the demo, and tell me briefly what you rent out"
        ]
      }
    ],
    stack: ["Python", "SQLite", "JavaScript", "HTML", "CSS", "Docker", "Tailscale", "Playwright"],
    schemaType: "WebApplication"
  },
  {
    slug: "surebet",
    title: "Surebet",
    logo: "surebet",
    updated: "2026-12-08",
    seoTitle: "Surebet – arbitrage scanner on odds APIs",
    description:
      "Study project by Simon Schnetzer: odds from several official APIs, matched across sources, arbitrage found automatically and calculated after fees.",
    role: "Concept, research, data pipeline, design and development",
    period: "2026",
    tagline: "Odds from several sources, one honest calculation – and a clear line on what may be shown publicly.",
    image: { src: "/images/projects/surebet.jpg", darkSrc: "/images/projects/surebet-dark.jpg", alt: "The Surebet page with open arbitrage opportunities, the best odds per outcome and the profit in percent" },
    mobile: [
      { src: "/images/projects/mobile/surebet-1.jpg", alt: "Surebet on a phone: current surebets, games watched and bookmakers" },
      { src: "/images/projects/mobile/surebet-2.jpg", alt: "An open surebet with the best odds per outcome and the Calculate button" },
      { src: "/images/projects/mobile/surebet-3.jpg", alt: "History of found surebets with profit and how long each lasted" }
    ],
    links: [{ label: "Open Surebet", href: "/surebet/", icon: "app" }],
    intro: [
      "When bookmakers disagree enough about a game, you can bet on every outcome and still win whatever happens – a surebet. They are rare and usually last only minutes, so finding them is a data problem.",
      "Surebet runs on my home server every ten minutes. It pulls odds from several official APIs, puts the same game from different sources together and checks every market. The public page shows only bookmakers with an Austrian or EU licence; at home I see everything."
    ],
    sections: [
      {
        heading: "What it does",
        items: [
          "Collects odds from The Odds API, OddsPapi and the API-Sports family (football, basketball, hockey, handball, volleyball, baseball, rugby)",
          "Matches the same game across sources with fuzzy team-name matching – it would rather not merge than merge wrongly, because a wrong match looks like a fake surebet",
          "Finds arbitrage in 1X2, winner and over/under markets and explains every margin step by step",
          "A calculator splits a stake so every outcome pays the same, including exchange commission and rounding to round amounts",
          "Live interface without reloading, in English and German, light and dark mode following the system"
        ]
      },
      {
        heading: "Engineering under tight limits",
        items: [
          "Free API tiers are small (some 250 requests a month), so each source gets a token bucket that spreads its quota evenly over the month or day",
          "One scan computes two views: everything for my home network, and a filtered public file with only licensed bookmakers and no internal details",
          "Daily checks on the server test the page, the scanner and that the public file never contains a blocked bookmaker",
          "The state of every source on my home server dashboard; push notifications only for real operational problems – a crashed scan or a new bookmaker that still needs a licence check"
        ]
      },
      {
        heading: "Done carefully",
        items: [
          "Before publishing, I asked the data providers in writing whether derived values may be shown publicly – both confirmed",
          "I checked the licence status of about 390 bookmaker names from the APIs; only those with an Austrian or EU licence appear publicly",
          "No links to bookmakers, no ads, no betting brokerage; a security review covered escaping, response size limits and strict security headers"
        ]
      }
    ],
    stack: ["Python", "SQLite", "HTML", "CSS", "JavaScript", "nginx", "Docker", "Caddy", "systemd"],
    schemaType: "WebApplication"
  },
  {
    slug: "playlist-transfer",
    title: "Playlist Transfer",
    logo: "playlist",
    updated: "2026-12-08",
    seoTitle: "Playlist Transfer – Apple Music to Spotify",
    description:
      "Own project by Simon Schnetzer: move an Apple Music playlist to Spotify, check every match and save it privately in your own Spotify account.",
    role: "Concept, research, design and development",
    period: "2026",
    tagline: "Paste a link, check the matches, and the playlist is in your own Spotify – nothing more to read than you need.",
    image: { src: "/images/projects/playlist-transfer.jpg", alt: "Playlist Transfer with Apple Music's Today's Hits: every track next to its Spotify match, 100 of 100 found" },
    mobile: [
      { src: "/images/projects/mobile/playlist-transfer-1.jpg", alt: "Playlist Transfer on a phone: paste an Apple Music link or pick a file" },
      { src: "/images/projects/mobile/playlist-transfer-2.jpg", alt: "Review list of Apple Music’s Today’s Hits: every track next to its Spotify match, 100 of 100 found" },
      { src: "/images/projects/mobile/playlist-transfer-3.jpg", alt: "More tracks with their Spotify matches, each one selectable" }
    ],
    links: [
      { label: "Open Playlist Transfer", href: "/playlist-transfer/", icon: "app" },
      { label: "Source code on GitHub", href: "https://github.com/SimonSchneZzer/playlist-transfer", icon: "github" }
    ],
    intro: [
      "Switching from Apple Music to Spotify usually means rebuilding playlists by hand, or handing a third-party service access to both accounts. Playlist Transfer does it in three steps: paste a public Apple Music link (or drop the exported file), check the matches, and the playlist is created privately in your own Spotify account.",
      "It only works in this direction, and the page says why: writing playlists to Apple Music needs Apple's paid developer programme. I would rather be honest about that than pretend."
    ],
    sections: [
      {
        heading: "What it does",
        items: [
          "Reads the first 100 tracks from a public Apple Music link; for longer playlists the exported file from the Music app (XML, text or M3U) is read entirely in the browser and never uploaded",
          "Finds every track on Spotify and shows each pair side by side: sure, check or not found, with a search for the rest",
          "Signing in with Spotify creates the playlist privately in the visitor's own account; without an approved account, the matched links can be copied and pasted into a playlist in the Spotify desktop app",
          "Interface follows the system language (English and German); explanations sit behind small question marks that open short animated tutorials"
        ]
      },
      {
        heading: "Matching without shared IDs",
        items: [
          "Apple's public pages carry no ISRC codes, so tracks are compared by title, artists, duration and album",
          "Live, remix and acoustic versions count as different recordings, a wrong main artist is never preselected, and a different album with a noticeably different length is marked for review",
          "It would rather ask than guess: a wrong \"sure\" ends up in someone's playlist, a \"check\" costs one click",
          "Unit tests cover the page parser, the scoring and the file formats; a daily check on my home server tests that Apple links are still readable and that the Spotify search still matches"
        ]
      },
      {
        heading: "Running it carefully",
        items: [
          "Node.js without dependencies and without a database; Spotify tokens stay in memory only, and searches are cached and rate-limited per visitor",
          "Spotify's development mode allows five approved accounts, so others can request access through a form or use the copy-links route",
          "Push notifications when Apple changes its page structure, the Spotify quota runs out or someone asks for access; usage numbers on my home server dashboard"
        ]
      }
    ],
    stack: ["Node.js", "JavaScript", "HTML", "CSS", "Spotify Web API", "OAuth", "Docker", "Caddy", "Playwright"],
    schemaType: "WebApplication"
  },
  {
    slug: "portfolio-chatbot",
    title: "Portfolio with AI chatbot",
    logo: "chatbot",
    updated: "2026-12-08",
    seoTitle: "Portfolio with an AI chatbot (Next.js)",
    description:
      "How Simon Schnetzer built his portfolio with an AI chat: Next.js, Fastify, a curated knowledge base with guardrails and Cloudflare Workers AI.",
    role: "Concept, prompt engineering and fullstack development",
    period: "2026",
    tagline: "A portfolio you can talk to – grounded in a curated knowledge base.",
    image: { src: "/images/projects/chatbot.jpg", alt: "The portfolio of Simon Schnetzer with the chat open, answering a question about the Vorleser app" },
    mobile: [
      { src: "/images/projects/mobile/portfolio-chatbot-1.jpg", alt: "The portfolio home on a phone with the headline and the 3D project stack" },
      { src: "/images/projects/mobile/portfolio-chatbot-2.jpg", alt: "The chat answering “What is the Vorleser app?”" },
      { src: "/images/projects/mobile/portfolio-chatbot-3.jpg", alt: "A case study page on a phone with logo, role and links" }
    ],
    links: [
      { label: "Try the chat", href: "/#chat", icon: "chat" },
      { label: "Source code on GitHub", href: "https://github.com/SimonSchneZzer/Portfolio", icon: "github" }
    ],
    intro: [
      "Instead of a static CV page, visitors can ask the portfolio questions and get answers in my voice – in English or German.",
      "The answers come only from a curated knowledge base about my work, with guardrails that keep the chat on professional topics and away from private or confidential details."
    ],
    sections: [
      {
        heading: "How it works",
        items: [
          "Next.js frontend with streamed answers that float in letter by letter",
          "Fastify backend that passes the whole knowledge base to the model with clear rules about tone and claims",
          "Gemma 4 on Cloudflare Workers AI; if it is unavailable, a self-hosted model on my home server answers instead",
          "Topic guardrails, a per-visitor rate limit and confidentiality rules for client work",
          "Deployed with Docker and Caddy on my home server"
        ]
      }
    ],
    stack: ["Next.js", "React", "TypeScript", "Fastify", "Cloudflare Workers AI", "Ollama", "Docker", "Caddy"],
    schemaType: "CreativeWork"
  }
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
