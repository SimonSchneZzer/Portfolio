import type { Metadata } from "next";
import { Shell } from "@/components/redesign/shell";
import { TLink } from "@/components/redesign/transition";

// Imprint (§ 25 MedienG, small website) and privacy notice (GDPR Art. 13), also for /compass (Curriculum Compass)
// /vorleser (download page + the app's anonymous weekly count, vorleser/zaehler.py), /surebet (odds study project) and
// /playlist-transfer (Apple Music → Spotify, repo playlist-transfer: Spotify login, session only in server memory) and /schnetzerhaus (draft, counter + enquiry form via our own server, repo schnetzerhaus/anfrage), /schnetzerin (draft, counter only), /hausbuch (public demo, repo hausbuch/hausbuch/demo.py: own copy per visitor in memory, one cookie).
// Keep this in sync with what the site really does: visit counter (components/visit-counter.tsx, GoatCounter on the
// home server), access logs (Caddy, masked IPs), chat (apps/api, Cloudflare Workers AI) and localStorage (feedback rate limit).
export const metadata: Metadata = {
  title: "Imprint & Privacy – Simon Schnetzer",
  description: "Imprint and privacy notice for simon.schnetzer.at.",
  alternates: { canonical: "/legal" },
  robots: { index: false, follow: true }
};

const contactEmail = "simon@schnetzer.at";
const lastUpdated = "30 December 2026";

export default function LegalPage() {
  return (
    <Shell>
      <TLink href="/" className="rd-back">← Home</TLink>
      <article className="rd-legal">
        <section id="imprint" className="legal-section">
          <p className="rd-kicker">Impressum</p>
          <h1>Imprint</h1>
          <p>
            Information according to § 25 of the Austrian Media Act (MedienG).
          </p>
          <dl className="legal-facts">
            <dt>Media owner and responsible for content</dt>
            <dd>Simon Schnetzer, Salzburg, Austria</dd>
            <dt>Contact</dt>
            <dd>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </dd>
            <dt>Purpose of this website</dt>
            <dd>Personal portfolio: information about my work, projects and professional background.</dd>
          </dl>
        </section>

        <section id="privacy" className="legal-section">
          <p className="rd-kicker">Datenschutz</p>
          <h1>Privacy</h1>
          <p>
            This website collects as little as possible. It sets no cookies, uses no advertising or tracking services and
            does not build profiles of visitors. The details:
          </p>

          <h2>Who is responsible</h2>
          <p>
            Simon Schnetzer, Salzburg, Austria, <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>

          <h2>Hosting and server logs</h2>
          <p>
            The website runs on my own server in Austria. When you open a page, your browser sends technical data such as
            the IP address, the requested address, the time, the browser and the referring page. The web server writes
            this to a log file to keep the site secure and working. The IP address is shortened before it is saved (the
            last two parts of an IPv4 address are removed), the log files are deleted after 14 days at the latest.
          </p>
          <p>Legal basis: legitimate interest in a secure and working website (Art. 6(1)(f) GDPR).</p>

          <h2>Visitor statistics</h2>
          <p>
            To know how many people visit the site and which pages they look at, I use GoatCounter, an open-source
            counter that runs on the same server. No data goes to third parties. It sets no cookies and does not store
            IP addresses. What is stored: the page, the referring website, the browser and operating system, the screen
            size and the country (derived from the IP address, which is then discarded). To count a visitor only once,
            a short-lived, anonymous fingerprint is kept for at most eight hours. The statistics cannot be linked to a
            person.
          </p>
          <p>Legal basis: legitimate interest in understanding how the site is used (Art. 6(1)(f) GDPR).</p>

          <h2>Chat</h2>
          <p>
            If you write in the chat, your messages are sent to my server and from there to{" "}
            Cloudflare Workers AI (Cloudflare, Inc., USA), which generates the answers. Cloudflare
            processes the messages on my behalf; your IP address is not passed on. Cloudflare is certified under the
            EU-U.S. Data Privacy Framework. If Cloudflare is not available, the answer is generated on my own server
            instead. I do not store the conversations; they are gone when you close the page. To prevent abuse, the
            server keeps the number of messages per IP address in memory for one hour. Please do not enter personal or
            sensitive information in the chat.
          </p>
          <p>Legal basis: your request (Art. 6(1)(b) GDPR) and legitimate interest in preventing abuse (Art. 6(1)(f) GDPR).</p>

          <h2>Report a problem or idea</h2>
          <p>
            If you use &ldquo;Report a problem&rdquo; or &ldquo;Suggest an idea&rdquo;, your message goes to my
            own server in Austria, no form service is involved. It contains what you write, your e-mail address only if
            you enter one, and – unless you untick it – technical details shown in the form before sending (page address,
            browser, language, window size and, if the chat failed, the error).
          </p>
          <p>
            The message becomes an entry in my private task list. Your e-mail address is not stored there: if you enter
            one, the server also sends me the message as an e-mail so that I can answer you, and I delete that e-mail
            when it is done. An AI assistant may help me with the task list; the text of your message (never your
            address, unless you write it in the text) can then be processed by Anthropic or Mistral AI. To prevent abuse,
            your IP address is kept in memory only and for about an hour. I use all of this only to answer you and to
            fix the problem, and delete your message on request. Legal basis: your request (Art. 6(1)(b) GDPR) and
            legitimate interest in preventing abuse (Art. 6(1)(f) GDPR).
          </p>

          <h2>Stored in your browser</h2>
          <p>
            To prevent floods of messages, the times of your last reports (at most three per hour) are kept in your
            browser&apos;s local storage; nothing else. This is not sent anywhere.
          </p>

          <h2>Curriculum Compass</h2>
          <p>
            <a href="/compass/">Curriculum Compass</a> is an unofficial overview of the FH Salzburg curricula on
            this site. The programme, major, electives and expanded courses you choose, and the absences you enter, are saved
            in your browser&apos;s local storage and never sent to the server (share links do not include absences). So that it also works offline, the app keeps its files and the
            curricula in your browser&apos;s cache. You can delete both at any time in your browser settings. The visit
            statistics described above also count which programme pages are opened, without your selections.
          </p>
          <p>
            If you ask the AI in the search (a question starting with &ldquo;/&rdquo;), your question and the data of the
            programme you have open are sent from my server to Cloudflare Workers AI (Cloudflare, Inc., USA, certified under
            the EU-U.S. Data Privacy Framework), which generates the answer. Your browser does not contact Cloudflare. I do
            not store the questions; the server only notes that a question was answered. Legal basis: your request
            (Art. 6(1)(b) GDPR).
          </p>
          <p>
            If you use &ldquo;Report a problem or idea&rdquo;, your message goes to my own server as described under
            &ldquo;Report a problem or idea&rdquo; above. The technical details shown in the form before sending are
            programme, page address, data date, language, browser and window size. Your browser&apos;s local storage
            keeps only the times of the messages you sent in the last hour.
          </p>

          <h2>Vorleser</h2>
          <p>
            The <a href="/vorleser/">Vorleser download page</a> is part of this site. The visit statistics described
            above also count clicks on its download buttons (only which system, Mac or Windows). To show the current
            version and file sizes, your browser loads a small file from GitHub Pages (GitHub, Inc., USA), which
            receives your IP address like any web server. The downloads themselves come from GitHub. GitHub is certified
            under the EU-U.S. Data Privacy Framework.
          </p>
          <p>
            The Vorleser app itself (from version 3.3) reports to the same counter at most once a week that it is in use,
            with the operating system and the app version, and once after installation that it is new. It sends no ID,
            no texts and nothing else; as above, the IP address is not stored. You can turn this off in the app under
            Settings › App › &ldquo;Anonyme Statistik&rdquo;. The app checks for updates on GitHub.
          </p>
          <p>Legal basis: legitimate interest in knowing how many people use Vorleser (Art. 6(1)(f) GDPR).</p>

          <h2>Surebet</h2>
          <p>
            <a href="/surebet/">Surebet</a> is a study project that looks for arbitrage opportunities in published
            betting odds. The odds are fetched by my server from the official interfaces of The Odds API, OddsPapi and
            API-Sports; your browser does not contact these services. The page only shows values derived from them
            (best odds per outcome, margins, arbitrage) for bookmakers with an Austrian or EU licence. It does not take
            bets, has no links to bookmakers and no advertising. The visit statistics described above also count visits
            to this page.
          </p>
          <p>
            If you use &ldquo;Fehler melden · Idee&rdquo; (report a problem or idea), your message goes to my own
            server as described under &ldquo;Report a problem or idea&rdquo; above (technical details shown before
            sending: page address, data date, browser, language and window size). To prevent accidental repeat
            messages, your browser&apos;s local storage keeps only the times of the messages you sent in the last hour.
            Legal basis: your request (Art. 6(1)(b) GDPR).
          </p>

          <h2>Playlist Transfer</h2>
          <p>
            <a href="/playlist-transfer/">Playlist Transfer</a> copies an Apple Music playlist to Spotify. If you paste a
            link, my server loads that public playlist page from Apple Music and reads title, artist, album and length of
            the songs; your browser does not contact Apple for this. If you choose a file exported from the Music app, it is
            read only in your browser and not uploaded. To find the songs on Spotify, my server sends title, artist,
            album and length to the Spotify Web API (Spotify AB, Sweden). Cover images are loaded by your browser directly
            from Apple&apos;s and Spotify&apos;s image servers, which receive your IP address like any web server. The
            playlist and the matches stay in your browser tab (session storage) and are gone when you close it.
          </p>
          <p>
            Creating the playlist requires signing in with Spotify. You allow the app to create and change playlists in
            your account; it creates one private playlist and nothing else. My server then holds the access token
            Spotify issues, your Spotify user ID, display name and country only in its working memory for your session
            (deleted after two hours without use, when you sign out, or when the server restarts) – nothing is written to
            disk. Two technically necessary cookies are used: one for the session and one that protects the sign-in for
            ten minutes. The server counts per day how many playlists were read, matched and transferred, without songs,
            names or account data. Legal basis: your request (Art. 6(1)(b) GDPR).
          </p>
          <p>
            Spotify only lets a few approved accounts use apps like this. If you request access via &ldquo;Zugang
            anfragen&rdquo; (request access), your message and the e-mail address of your Spotify account reach me through
            my own server as described under &ldquo;Report a problem or idea&rdquo; above; I enter the address in Spotify&apos;s developer dashboard
            to approve you, and remove both when you no longer need access. &ldquo;Fehler melden&rdquo; and &ldquo;Idee
            vorschlagen&rdquo; work the same way (technical details shown before sending: step, number of songs, whether
            Spotify is connected, browser, language and window size); your browser&apos;s local storage keeps only the
            times of messages you sent in the last hour. Legal basis: your request (Art. 6(1)(b) GDPR).
          </p>

          <h2>Altes Schnetzerhaus</h2>
          <p>
            The pages under /schnetzerhaus/ are drafts for the new website of a holiday house in Lech am Arlberg. They
            load everything from my server, including the calendar with free dates, and set no cookies. If you write to the
            address given there, your e-mail goes to the owners of the house. The visit statistics described above also
            count visits to these pages.
          </p>
          <p>
            If you use &ldquo;Jetzt anfragen&rdquo; (enquire now), the form is sent to my server, which forwards it by
            e-mail to the owner of the house, Harald Schnetzer, and sends you a short confirmation. No form service is
            involved. It contains the dates, your e-mail address and, if you enter them, your phone number and message,
            and nothing else. My server deletes the enquiry from the form once the e-mails are sent; the e-mails
            themselves stay in our mailboxes, and server backups may hold a copy for a while. The private booking
            system of the house also remembers your e-mail address for six months, so that the owner can see that an
            enquiry came from the website, and compares it with earlier guests, so that the owner can see whether you
            have stayed before. To prevent abuse, your IP address is counted briefly in memory but not
            stored with the enquiry. It is all used only to answer and handle your enquiry. Legal basis: your request (Art. 6(1)(b) GDPR).
          </p>

          <h2>Hausbuch demo</h2>
          <p>
            The <a href="/hausbuch/">Hausbuch demo</a> shows a booking system with invented guests. So that you can try
            it out undisturbed, my server creates your own copy, and a cookie with a random number links your browser to
            it. The cookie is technically necessary, is not used for anything else and ends when you close the browser.
            What you enter is kept only in the server&apos;s memory and is deleted after two hours without use, or
            at once if you choose &ldquo;Neu beginnen&rdquo; (start over). Please do not enter real guest data. To prevent
            abuse, your IP address is counted in memory for about an hour. The visit statistics described above also
            count visits to this page. If you choose light or dark colours in the settings, your browser&apos;s local
            storage remembers it. Legal basis: your request (Art. 6(1)(b) GDPR) and legitimate interest in
            preventing abuse (Art. 6(1)(f) GDPR).
          </p>
          <p>
            If you use &ldquo;Hausbuch anfragen&rdquo; (ask about Hausbuch) or &ldquo;Fehler melden&rdquo; (report a
            problem), your message goes to my own server as described under &ldquo;Report a problem or idea&rdquo;
            above, with your e-mail address if you enter one and, unless you untick it, the technical details shown in
            the form (page address, browser, language and window size). Your browser&apos;s local storage keeps only the times of the messages
            you sent in the last hour. I use it only to answer you or to fix the problem. Legal basis: your request
            (Art. 6(1)(b) GDPR).
          </p>

          <h2>Schnetzerin</h2>
          <p>
            The pages under /schnetzerin/ are a draft for the new website of Michaela Schnetzer (meditation, mental
            training, medicinal plants). They load everything from my server, set no cookies and have no forms. If you
            write to the address or call the number given there, you reach Michaela Schnetzer. The visit statistics
            described above also count visits to these pages.
          </p>

          <h2>Links to other websites</h2>
          <p>
            Links to LinkedIn, GitHub, FH Salzburg and other sites only open when you click them. From then on, the
            privacy policy of that site applies.
          </p>

          <h2>Your rights</h2>
          <p>
            You have the right to access, rectification, erasure, restriction of processing, data portability and to
            object (Art. 15–21 GDPR). Write to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>. You can also
            lodge a complaint with the Austrian Data Protection Authority (Datenschutzbehörde,{" "}
            <a href="https://www.dsb.gv.at" target="_blank" rel="noopener noreferrer">
              dsb.gv.at
            </a>
            ).
          </p>

          <p className="legal-updated">Last updated: {lastUpdated}</p>
        </section>
      </article>
    </Shell>
  );
}
