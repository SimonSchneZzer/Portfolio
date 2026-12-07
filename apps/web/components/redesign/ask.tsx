"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";

const suggestion = "What has Simon built?";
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
    if (!text?.trim()) setTimeout(() => d?.querySelector<HTMLTextAreaElement>(".chat-input")?.focus(), 60);
  }

  function close() {
    const d = dialogRef.current;
    if (!d || !d.open || d.classList.contains("is-closing")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return d.close();
    d.classList.add("is-closing");
    d.addEventListener("animationend", () => { d.classList.remove("is-closing"); d.close(); }, { once: true });
  }

  const askRef = useRef<HTMLButtonElement | null>(null);

  // Tab takes over the suggested question and jumps to the Ask button, so Enter sends it right away
  function onKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Tab" && !e.shiftKey && !draft.trim()) {
      e.preventDefault();
      setDraft(suggestion);
      askRef.current?.focus();
    }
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
        <input id="rd-ask-input" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={onKey} placeholder={suggestion} autoComplete="off" />
        <button ref={askRef} type="submit" className="rd-btn rd-btn-accent">Ask</button>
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
