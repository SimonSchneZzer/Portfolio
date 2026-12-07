"use client";

import { useRef, useState, type FormEvent } from "react";
import { ChatShell } from "@/components/chat-shell";

/** "Ask my AI" section: the question opens the existing chat in a dialog that slides in and out. */
export function AskSection() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [question, setQuestion] = useState<{ text: string; id: number }>();
  const [draft, setDraft] = useState("");
  const [mounted, setMounted] = useState(false);

  function open(text?: string) {
    setMounted(true);
    if (text?.trim()) setQuestion({ text: text.trim(), id: Date.now() });
    const d = dialogRef.current;
    if (d && !d.open) {
      d.classList.remove("is-closing");
      d.showModal();
    }
  }

  function close() {
    const d = dialogRef.current;
    if (!d || !d.open || d.classList.contains("is-closing")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return d.close();
    d.classList.add("is-closing");
    d.addEventListener("animationend", () => { d.classList.remove("is-closing"); d.close(); }, { once: true });
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    open(draft);
    setDraft("");
  }

  return (
    <section id="ask" className="rd-ask rd-reveal">
      <div>
        <h2>Ask my AI<br />anything about me.</h2>
        <p>Projects, CV, how I work. Answers come from my own knowledge base.</p>
      </div>
      <form onSubmit={submit} className="rd-ask-form">
        <label htmlFor="rd-ask-input" className="rd-sr">Your question</label>
        <input id="rd-ask-input" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="What has Simon built?" autoComplete="off" />
        <button type="submit" className="rd-btn rd-btn-accent">Ask</button>
      </form>
      <dialog
        ref={dialogRef}
        className="rd-chat-dialog"
        aria-label="Chat with Simon's AI"
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClick={(e) => { if (e.target === dialogRef.current) close(); }}
      >
        {mounted ? <ChatShell onToggleCollapse={close} showCloseButton question={question} /> : null}
      </dialog>
    </section>
  );
}
