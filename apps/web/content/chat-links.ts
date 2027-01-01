/**
 * Terms the chat links automatically (first mention per answer), whatever the model writes.
 * Projects point to the project itself (app or download page), the case study only if there is none;
 * the CV to the PDF, technologies to their official sites.
 * Keep project entries in sync with case-studies.ts; add new technologies when they show up in the knowledge base.
 */
export const chatLinkTerms: { term: string; href: string }[] = [
  // Projects: straight to the project itself if it has a page or app; the case study (/projects/<slug>) only as fallback
  { term: "Vorleser", href: "/vorleser/" },
  { term: "Progressa", href: "https://app.progressa.team/" },
  { term: "Curriculum Compass", href: "/compass/" },
  { term: "Surebet", href: "/surebet/" },
  { term: "Playlist Transfer", href: "/playlist-transfer/" },
  { term: "Playlist-Transfer", href: "/playlist-transfer/" },
  { term: "Altes Schnetzerhaus", href: "/projects/schnetzerhaus" },
  { term: "Schnetzerhaus", href: "/projects/schnetzerhaus" },
  { term: "Hausbuch", href: "/projects/hausbuch" },
  // CV (this site)
  { term: "CV", href: "/simon-schnetzer-cv.pdf" },
  { term: "Lebenslauf", href: "/simon-schnetzer-cv.pdf" },
  { term: "résumé", href: "/simon-schnetzer-cv.pdf" },
  // Technologies (official sites)
  { term: "Next.js", href: "https://nextjs.org" },
  { term: "React", href: "https://react.dev" },
  { term: "TypeScript", href: "https://www.typescriptlang.org" },
  { term: "JavaScript", href: "https://developer.mozilla.org/docs/Web/JavaScript" },
  { term: "Tailwind CSS", href: "https://tailwindcss.com" },
  { term: "Python", href: "https://www.python.org" },
  { term: "Supabase", href: "https://supabase.com" },
  { term: "Docker", href: "https://www.docker.com" },
  { term: "Fastify", href: "https://fastify.dev" },
  { term: "Node.js", href: "https://nodejs.org" },
  { term: "Spotify Web API", href: "https://developer.spotify.com/documentation/web-api" },
  { term: "Caddy", href: "https://caddyserver.com" },
  { term: "nginx", href: "https://nginx.org" },
  { term: "SQLite", href: "https://sqlite.org" },
  { term: "Tailscale", href: "https://tailscale.com" },
  { term: "Figma", href: "https://www.figma.com" },
  { term: "GitHub Actions", href: "https://github.com/features/actions" },
  { term: "Playwright", href: "https://playwright.dev" },
  { term: "pytest", href: "https://pytest.org" },
  { term: "Cloudflare Workers AI", href: "https://developers.cloudflare.com/workers-ai/" },
  { term: "Ollama", href: "https://ollama.com" },
  { term: "PyInstaller", href: "https://pyinstaller.org" },
  { term: "pywebview", href: "https://pywebview.flowrl.com" },
  { term: "Scrum", href: "https://www.scrum.org" }
];
