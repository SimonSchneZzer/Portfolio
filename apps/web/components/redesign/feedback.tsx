"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

// "Report a problem / Suggest an idea" – sends straight to Web3Forms, like the Vorleser app.
// Form data instead of JSON: a simple CORS request without preflight (Web3Forms blocks preflights).
// The access key may live in the code: it only delivers to Simon's stored address, which appears nowhere.
const KEY = "b8bf57d6-9254-472a-8d37-72aac7141ccd";
const ENDPOINT = "https://api.web3forms.com/submit";
const LIMIT = 3;
const WINDOW = 3600e3;
const STORE = "rd-feedback";

type Kind = "bug" | "idea";
type State = "idle" | "sending" | "sent" | "error" | "offline" | "limit";

const TEXT: Record<Kind, { title: string; word: string; placeholder: string }> = {
  bug: { title: "Report a problem", word: "Fehler", placeholder: "What went wrong? A few words are enough." },
  idea: { title: "Suggest an idea", word: "Idee", placeholder: "What would make this site more useful for you?" }
};

function recent(): number[] {
  try {
    return (JSON.parse(localStorage.getItem(STORE) || "[]") as number[]).filter((t) => Date.now() - t < WINDOW);
  } catch {
    return [];
  }
}

function techInfo(context: string) {
  return [
    "Project: Portfolio",
    `Page: ${location.origin}${location.pathname}`,
    context ? `Context: ${context}` : "",
    `Browser: ${navigator.userAgent}`,
    `Language: ${navigator.language}`,
    `Window: ${innerWidth}×${innerHeight}`
  ].filter(Boolean).join("\n");
}

/** Mounted once in the shell; opened by `openFeedback()` from anywhere (chat, footer). */
export function FeedbackDialog() {
  const ref = useRef<HTMLDialogElement | null>(null);
  const msgRef = useRef<HTMLTextAreaElement | null>(null);
  const [kind, setKind] = useState<Kind>("bug");
  const [context, setContext] = useState("");
  const [message, setMessage] = useState("");
  const [mail, setMail] = useState("");
  const [withTech, setWithTech] = useState(true);
  const [state, setState] = useState<State>("idle");
  const [hint, setHint] = useState("");
  const [info, setInfo] = useState("");
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ kind?: Kind; context?: string }>).detail ?? {};
      setKind(detail.kind ?? "bug");
      setContext(detail.context ?? "");
      setInfo(techInfo(detail.context ?? ""));
      setShowInfo(false);
      setState(recent().length >= LIMIT ? "limit" : "idle");
      setHint("");
      const d = ref.current;
      if (d && !d.open) {
        d.classList.remove("is-closing");
        d.showModal();
      }
      setTimeout(() => msgRef.current?.focus(), 60);
    };
    window.addEventListener("rd-feedback", onOpen);
    return () => window.removeEventListener("rd-feedback", onOpen);
  }, []);

  function close() {
    const d = ref.current;
    if (!d || !d.open || d.classList.contains("is-closing")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return d.close();
    d.classList.add("is-closing");
    d.addEventListener("animationend", () => { d.classList.remove("is-closing"); d.close(); }, { once: true });
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (message.trim().length < 5) { setHint("Please write a few words."); msgRef.current?.focus(); return; }
    if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { setHint("That email address doesn't look right."); return; }
    if (recent().length >= LIMIT) { setState("limit"); return; }
    const form = new FormData(e.currentTarget);
    const fields: Record<string, string> = {
      access_key: KEY,
      botcheck: form.get("botcheck") ? "true" : "",
      subject: `Portfolio: ${TEXT[kind].word}`,
      from_name: "Portfolio",
      message: message.trim(),
      Art: TEXT[kind].word,
      "Antwort an": mail || "(keine Angabe)",
      "Technische Infos": withTech ? techInfo(context) : "(nicht mitgeschickt)",
      ...(mail ? { email: mail, replyto: mail } : {})
    };
    const body = new FormData();
    for (const [k, v] of Object.entries(fields)) body.append(k, v);
    setHint("");
    setState("sending");
    try {
      const r = await fetch(ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body });
      const res = (await r.json().catch(() => ({}))) as { success?: boolean };
      if (!r.ok || !res.success) throw new Error(String(r.status));
      try { localStorage.setItem(STORE, JSON.stringify([...recent(), Date.now()])); } catch { /* private mode */ }
      setMessage("");
      setState("sent");
      setTimeout(() => { if (ref.current?.open) close(); }, 2200);
    } catch {
      setState(navigator.onLine ? "error" : "offline");
    }
  }

  const t = TEXT[kind];
  const banner =
    state === "error" ? "Sending didn't work – please try again in a moment. Your text is still here." :
    state === "offline" ? "You're offline – please try again once you're connected." :
    state === "limit" ? "You've already sent 3 messages in the last hour. Please try again later – your text stays here." : "";

  return (
    <dialog
      ref={ref}
      className={`rd-fb${state === "sent" ? " is-sent" : ""}`}
      aria-labelledby="rd-fb-title"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => { if (e.target === ref.current) close(); }}
    >
      <form onSubmit={submit} className="rd-fb-body" noValidate>
        <div className="rd-fb-head">
          <h2 id="rd-fb-title">{t.title}</h2>
          <button type="button" className="rd-fb-x" onClick={close} aria-label="Close">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>

        <div className="rd-seg" role="radiogroup" aria-label="Type">
          {(["bug", "idea"] as Kind[]).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={kind === k} className={kind === k ? "is-on" : ""} onClick={() => setKind(k)}>
              {k === "bug" ? "Problem" : "Idea"}
            </button>
          ))}
          <span className="rd-seg-thumb" style={{ transform: kind === "idea" ? "translateX(100%)" : "none" }} aria-hidden="true" />
        </div>

        <label className="rd-sr" htmlFor="rd-fb-msg">Message</label>
        <textarea id="rd-fb-msg" ref={msgRef} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t.placeholder} rows={5} maxLength={4000} />

        <label className="rd-sr" htmlFor="rd-fb-mail">Email (optional)</label>
        <input id="rd-fb-mail" type="email" value={mail} onChange={(e) => setMail(e.target.value)} placeholder="Email (optional, for a reply)" autoComplete="email" />

        <input type="checkbox" name="botcheck" className="rd-sr" tabIndex={-1} aria-hidden="true" />

        <div className="rd-fb-tech">
          <div className="rd-fb-tech-row">
            <label>
              <input type="checkbox" checked={withTech} onChange={(e) => setWithTech(e.target.checked)} /> Include technical info
            </label>
            <button type="button" className="rd-linkbtn" aria-expanded={showInfo} onClick={() => setShowInfo((v) => !v)}>
              {showInfo ? "Hide details" : "What is sent?"}
            </button>
          </div>
          <div className={`rd-fold${showInfo ? " is-on" : ""}`}><div><pre>{info}</pre></div></div>
        </div>

        <div className={`rd-fb-banner${banner ? " is-on" : ""}`} role="status" aria-live="polite">
          <div><p>{banner}</p></div>
        </div>
        {hint ? <p className="rd-fb-hint" role="alert">{hint}</p> : null}

        <button type="submit" className="rd-btn rd-btn-accent rd-fb-send" disabled={state === "sending" || state === "limit"}>
          {state === "sending" ? "Sending …" : "Send"}
        </button>
      </form>

      <div className="rd-fb-done" aria-hidden={state !== "sent"}>
        <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26" fill="none" stroke="var(--accent)" strokeWidth="2.5" /><path d="M17 29l7 7 15-16" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <p>Thanks – it&rsquo;s on its way.</p>
      </div>
    </dialog>
  );
}

/** Small text button that opens the dialog (for server components like the footer). */
export function FeedbackLink({ kind = "bug", children }: { kind?: Kind; children: React.ReactNode }) {
  return (
    <button type="button" className="rd-linkbtn" onClick={() => window.dispatchEvent(new CustomEvent("rd-feedback", { detail: { kind } }))}>
      {children}
    </button>
  );
}
