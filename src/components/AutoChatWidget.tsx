import { FormEvent, useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";

type Msg = { role: "assistant" | "user"; content: string };
const GREETING: Msg = { role: "assistant", content: "Hi, I'm Alamin Rafi's assistant. Ask me about AI automation, websites, pricing, or booking a call." };
const QUICK = ["What services do you offer?", "How much is a website?", "Book a call"];

function fallbackReply(q: string): string {
  const s = q.toLowerCase();
  if (/how much|price|cost|pricing|quote|€|euro/.test(s)) return "Website packages start at €390+ (Basic), €790+ (Standard) and €1,490+ (Premium), with a custom quote for your exact needs. See /pricing or email imalaminrafi@gmail.com.";
  if (/book|call|meeting|consult/.test(s)) return "You can book a call via the Book a Call button at the top, use WhatsApp (green button), or email imalaminrafi@gmail.com.";
  if (/service|offer|do you do|automation|website|seo|marketing|video/.test(s)) return "Alamin Rafi helps European small businesses with AI automation, fast mobile-first websites, SEO and digital marketing, online business setup, and video content.";
  if (/who|alamin|about/.test(s)) return "Alamin Rafi is an AI Business Growth Consultant helping small businesses in Europe save time and win customers with AI automation, websites and digital marketing. More at /about-alamin-rafi.";
  if (/contact|email|whatsapp|phone/.test(s)) return "Email imalaminrafi@gmail.com or tap the green WhatsApp button — Alamin replies personally.";
  if (/hi|hello|hey/.test(s)) return "Hello! How can I help — services, pricing, or booking a call?";
  return "Thanks! For a detailed answer, email imalaminrafi@gmail.com or use WhatsApp. Meanwhile, ask me about services, pricing, or booking a call.";
}

export default function AutoChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const endRef = useRef<HTMLDivElement>(null);
  const hidden = typeof window !== "undefined" && /^\/(admin|login|signup)/.test(window.location.pathname);

  useEffect(() => {
    if (hidden) return;
    let seen = false;
    try { seen = sessionStorage.getItem("auto-chat-seen") === "1"; } catch { /* ignore */ }
    if (seen) return;
    const t = window.setTimeout(() => setOpen(true), 4000);
    return () => window.clearTimeout(t);
  }, [hidden]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, open]);
  if (hidden) return null;

  const close = () => { setOpen(false); try { sessionStorage.setItem("auto-chat-seen", "1"); } catch { /* ignore */ } };

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const history = [...messages, { role: "user" as const, content: q }];
    setMessages(history); setInput(""); setBusy(true);
    let reply = "";
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history }) });
      if (!res.ok || !res.body) throw new Error("chat unavailable");
      const reader = res.body.getReader(); const decoder = new TextDecoder();
      for (;;) { const { done, value } = await reader.read(); if (done) break; reply += decoder.decode(value, { stream: true }); }
      if (!reply.trim()) throw new Error("empty reply");
    } catch { reply = fallbackReply(q); }
    setMessages([...history, { role: "assistant", content: reply.trim() }]);
    setBusy(false);
  }

  const onSubmit = (e: FormEvent) => { e.preventDefault(); void send(input); };

  return (
    <div className="fixed bottom-4 left-4 z-[70]" style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
      {open && (
        <section aria-label="Chat with Alamin Rafi" className="mb-3 flex w-[min(92vw,380px)] flex-col overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-2xl dark:bg-slate-900" style={{ height: "min(70dvh,540px)" }}>
          <header className="flex items-center justify-between bg-emerald-700 px-4 py-3 text-white">
            <div><p className="font-semibold leading-tight">Chat with Alamin Rafi</p><p className="text-xs opacity-90">Automated assistant · replies instantly</p></div>
            <button type="button" onClick={close} aria-label="Close chat" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/15"><X size={20} /></button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-emerald-700 px-3 py-2 text-sm text-white" : "mr-auto w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-emerald-50 px-3 py-2 text-sm text-slate-800 dark:bg-slate-800 dark:text-slate-100"}>{m.content}</div>
            ))}
            {busy && <p className="text-sm text-slate-500">Typing…</p>}
            <div ref={endRef} />
          </div>
          <div className="flex flex-wrap gap-2 px-3 pb-2">
            {QUICK.map((q) => <button key={q} type="button" onClick={() => void send(q)} className="min-h-11 rounded-full border border-emerald-700/30 px-3 text-sm text-emerald-800 dark:text-emerald-200">{q}</button>)}
          </div>
          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-slate-200 p-3 dark:border-slate-700">
            <label className="sr-only" htmlFor="auto-chat-input">Type your message</label>
            <input id="auto-chat-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your message…" autoComplete="off" className="min-h-11 min-w-0 flex-1 rounded-full border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none focus:border-emerald-600 dark:border-slate-600 dark:bg-slate-800 dark:text-white" />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send message" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-white disabled:opacity-50"><Send size={18} /></button>
          </form>
        </section>
      )}
      <button type="button" onClick={() => (open ? close() : setOpen(true))} aria-label={open ? "Close chat" : "Open chat with Alamin Rafi"} aria-expanded={open} className="flex h-14 items-center gap-2 rounded-full bg-emerald-700 px-4 font-semibold text-white shadow-xl hover:bg-emerald-800">
        {open ? <X size={24} /> : <MessageCircle size={24} />}<span className="hidden sm:inline">{open ? "Close" : "Chat"}</span>
      </button>
    </div>
  );
}
