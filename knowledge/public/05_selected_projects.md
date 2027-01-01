# Selected Projects

## Vorleser – open-source read-aloud app with voice cloning
**Role:** Solo developer (own project)  
since 11/2026, currently version 3  
Links: https://simon.schnetzer.at/vorleser/ (download page) and https://simon.schnetzer.at/projects/vorleser (case study)

Simon's strongest own project: he built and published it on his own, from idea to release.

- free desktop app for macOS (Apple Silicon) and Windows, no account needed
- "turns any text into an audiobook": reads EPUB, PDF, plain text, Markdown, HTML, and pasted text aloud
- natural voices in German and English, plus an offline voice
- optional voice cloning: your own voice as a local AI model that runs on CPU and GPU
- word-by-word follow-along highlighting, chapter menu, saved reading position, dictation
- reads selected text from any app aloud, bookmarks
- export as audiobook (M4B, MP3, WAV)
- text recognition (OCR) for scanned PDFs using the platform's native OCR
- own updater with partial updates
- free software under GPL-3.0-or-later

Architecture and tech:
- Python backend and a web interface without a build step, together in a native desktop window (pywebview)
- frontend in HTML, CSS, and vanilla JavaScript with its own German/English localisation
- backend: Python 3.12 with an HTTP server and JSON API built only on the standard library
- speech AI: edge-tts (online), piper-tts (offline), chatterbox-tts for voice cloning, faster-whisper for dictation and word timestamps
- audio export with ffmpeg including chapter markers
- distribution via PyInstaller as .dmg for macOS and an installer for Windows
- tooling: uv with locked dependencies, pytest including browser tests
- CI/CD with GitHub Actions: tests, builds for macOS and Windows, release on git tag

## Progressa – real-time Kanban app with an AI coach
**Role:** Project lead / Scrum Master and Frontend Developer  
FH Salzburg (MultiMediaTechnology × MultiMediaArt), 2026, team of 5  
Links: https://app.progressa.team/, https://simon.schnetzer.at/projects/progressa (case study) and https://portfolio.fh-salzburg.ac.at/projects/2026-progressa

- Kanban boards with drag and drop and real-time updates
- epics and stories, planning poker for shared effort estimation
- AI coach with situational awareness and a "suggested ticket" feature
- gamification: XP and level-ups for completed tasks
- Simon led the project agile, but not strictly by the textbook, and worked on the frontend
- dogfooding: the team used Progressa itself as the project management tool for its own development
- tech: React, Supabase, Figma
- shows that Simon can build a project management tool and lead the team building it

## Curriculum Compass – the FH Salzburg curricula, tailored to your major
**Role:** Solo developer (own project)  
since 11/2026  
Links: https://simon.schnetzer.at/compass/, https://simon.schnetzer.at/projects/curriculum-compass (case study) and https://github.com/SimonSchneZzer/curriculum-compass

An unofficial overview of the curricula of FH Salzburg that Simon built on his own, from the data to the interface.

- covers 41 degree programmes in all six departments of FH Salzburg
- students pick their major or specialisation and their electives and see what they take each semester, with ECTS and SWS totals and an estimate of the weekly workload
- course content and learning outcomes in tooltips, search across all programmes and courses (also by short names like MMA or CIS)
- choices are saved in the browser, share links carry the picked electives, works offline, interface in English and German
- absence counter per course: students count missed sessions and see whether they are fine (up to 25 %), need a compensation task (up to 50 %) or have failed (stays in the browser)
- "/" in the search asks an AI about the open programme (Cloudflare Workers AI via a small Python service on the home server; the app's own totals and course lists are passed in so the answers stay correct)
- data pipeline in Python: reads the official curriculum pages and writes one JSON file per programme; special cases are checked against the programme brochures, and errors on the source pages are shown with a note instead of being silently fixed
- a weekly check on Simon's home server compares the data, the department pages and the brochures and notifies him about changes; nothing is published without review
- tech: plain HTML, CSS and JavaScript without a build step, service worker for offline use, Python standard library for the data, self-hosted with Docker and Caddy
- privacy-friendly: no cookies, no account; visits are counted with a self-hosted, cookie-free counter
- shows product thinking (turning a long official table into a view for one student), careful work with data, and shipping and running a real service

## Surebet – arbitrage betting scanner on official odds APIs
**Role:** Solo developer (own project)  
since 11/2026  
Links: https://simon.schnetzer.at/surebet/ and https://simon.schnetzer.at/projects/surebet (case study); source code is private

A study project Simon built on his own: it finds "surebets" – cases where bookmakers' odds differ so much that betting on every outcome guarantees a small profit.

- a scanner on Simon's home server runs every 10 minutes and pulls odds from several official APIs (The Odds API, OddsPapi, the API-Sports family for football, basketball, hockey, handball, volleyball, baseball, rugby)
- matches the same game across sources with fuzzy team-name matching; it prefers not merging over merging wrongly, because a wrong match looks like a fake surebet
- checks 1X2, winner and over/under markets; a calculator splits the stake so every outcome pays the same, including exchange commission and rounding
- free API quotas are small, so each source has a token bucket that spreads requests evenly over the month or day
- one scan produces two views: the full view on his home network and a public page that shows only bookmakers with an Austrian or EU licence and no internal details
- before publishing, Simon asked the data providers in writing whether derived values may be shown publicly (both confirmed) and checked the licence status of about 390 bookmaker names; no links to bookmakers, no ads, no betting brokerage
- daily automated checks, a dashboard with the state of every source, push alerts for crashed scans and new bookmakers that still need a licence check, a security review (escaping, response size limits, strict security headers)
- interface in English and German, light and dark mode following the system settings
- tech: Python standard library and SQLite for the scanner, plain HTML, CSS and JavaScript for the interface, nginx, Docker, Caddy, systemd timers
- shows working with messy real-world data, careful product and legal judgement, and running a service end to end
- it is a study project, not betting advice and not a commercial service

## Playlist Transfer – Apple Music playlists to Spotify
**Role:** Solo developer (own project)  
since 12/2026  
Links: https://simon.schnetzer.at/playlist-transfer/, https://simon.schnetzer.at/projects/playlist-transfer (case study) and https://github.com/SimonSchneZzer/playlist-transfer

A web app Simon built on his own that moves an Apple Music playlist to Spotify in three steps: paste a link, check the matches, create the playlist.

- reads the first 100 tracks from a public Apple Music link; longer playlists come from the file exported by the Music app (XML, text or M3U), which is read only in the browser and never uploaded
- only Apple Music → Spotify, and the page says why: creating playlists in Apple Music needs Apple's paid developer programme
- matching without shared IDs (Apple's public pages have no ISRC): title, artists, duration and album are scored; live/remix/acoustic versions count as different recordings, a wrong main artist is never preselected, and a different album with a noticeably different length is marked for review – it would rather ask than guess
- every pair is shown side by side as sure, check or not found, with a search for the rest
- signing in with Spotify (OAuth) creates the playlist privately in the visitor's own account; Spotify's development mode allows five approved accounts, so everyone else can copy the matched links and paste them into a playlist in the Spotify desktop app, or request access through a form
- design: almost black with neon Apple pink and Spotify green, very large type, as little text as possible – explanations sit behind question marks that open short animated tutorials; English and German following the system language
- tech: Node.js without dependencies and without a database, plain HTML, CSS and JavaScript, Spotify Web API; tokens only in memory, cached and rate-limited searches; self-hosted with Docker and Caddy
- operations: unit tests for parser, scoring and file formats, daily checks on the home server (page loads, Apple link readable, Spotify search matches), push notifications for problems and access requests, usage numbers on his home server dashboard
- shows API integration with OAuth, careful matching of messy real-world data, and a bold, minimal interface

## Altes Schnetzerhaus – new website for a holiday house
**Role:** Concept, design and development  
since 12/2026, in progress  
Link: https://simon.schnetzer.at/projects/schnetzerhaus (case study)

A redesign of the website of the Altes Schnetzerhaus, a self-catering holiday house from around 1790 in Lech am Arlberg. It replaces a very old content management system. The new site is not on the house's own domain yet.

- three complete drafts first, then one chosen together with the owners and developed further
- one calm page with large photos, few colours and short texts, plus a page for each of the eight rooms; leads with summer, because the house is usually full in winter
- month calendar with free, booked, arrival and departure days; no online booking on purpose, guests get in touch personally
- free dates come automatically from Hausbuch, the booking system Simon built for the house; only booked and blocked periods, never guest names; an iCal file is available for booking portals
- tech: static HTML, CSS and JavaScript, built with a small Python script; Python for the dates; self-hosted with Docker, nginx and Caddy
- shows design work with real stakeholders, clear visual decisions and removing repetitive upkeep

## Hausbuch – booking system for a holiday house
**Role:** Concept, design and development  
since 12/2026, in use  
Links: https://simon.schnetzer.at/hausbuch/ (public demo in German with invented guests), https://simon.schnetzer.at/projects/hausbuch (case study)  
For sale on request: anyone who wants to use Hausbuch for their own holiday house can write to simon@schnetzer.at or use "Hausbuch anfragen" in the demo. There is no published price.

A booking system for the Altes Schnetzerhaus, a holiday house in Lech am Arlberg. It replaces an Excel sheet with bookings going back to 2006.

- calendar of half a year at a glance; stays are entered by dragging across the days, double bookings are caught while dragging
- invoices as PDF with a live preview, including tourist tax, VAT and partial payments
- one search for customers, stays and invoices; statistics on income, occupancy and free gaps
- designed around the daily work with bookings and adjusted after feedback from real use
- changes can be undone; the phone has its own view, mainly for looking things up; an Excel copy is saved every night
- the house's new website and a booking portal receive the booked dates automatically, without guest names
- the real system contains guest data, so it runs only on a private network (Tailscale); the public demo is the same software with invented guests, each visitor gets a temporary copy
- tech: Python and SQLite without extra packages, plain HTML, CSS and JavaScript; Docker, Tailscale; automated tests with Playwright
- shows replacing a grown spreadsheet with a simple tool for a real everyday user

## LSD – Lazy Student Dashboard
**Role:** Frontend Developer and UX Designer  
FH Salzburg, 2025, team of 2  
Link: https://portfolio.fh-salzburg.ac.at/projects/2025-lsd-lazy-student-dashboard

- web app that helps students keep track of attendance and study progress
- imports the timetable from .ics calendar files
- progress display for teaching units and ECTS, with animated progress bars
- tracking of missed units per course, ECTS calculator, course configurator
- tech: Next.js, React, JavaScript

## Client projects at neke-neke
**Role:** UX Design and Frontend Development

Because of a confidentiality agreement, these are described without client names or internal details:
- end-to-end practice management system with AI phone assistance in healthcare
- interfaces for technical monitoring systems
- chat frontends for AI applications

## Seek Discomfort
**Role:** Fullstack Developer / Designer

- high-fidelity prototype
- included concept work, UI work, and fullstack implementation
- reflects Simon's ability to combine structure, design, and technical execution

## Portfolio Chatbot
**Role:** Prompt Engineer / Fullstack Developer  
Links: https://simon.schnetzer.at (try the chat) and https://simon.schnetzer.at/projects/portfolio-chatbot (case study)

This project is the chatbot on Simon's portfolio website, tailored to his own professional profile.

- Next.js frontend and Fastify backend
- the whole curated knowledge base is passed to the model, with guardrails that keep it focused on professionally relevant information
- answers come from Gemma 4 on Cloudflare Workers AI; if that is unavailable, it falls back to a self-hosted model via Ollama on Simon's home server
- deployed with Docker and Caddy on his home server
- reflects Simon's interest in product structure, interface quality, and practical AI-supported user experiences
