import { FormEvent, useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";

type Msg = { role: "assistant" | "user"; content: string };

// Single source of truth for the fallback (offline) replies below.
// Keep in sync with the system prompt in api/chat.ts and src/data/pricingData.ts.
const EMAIL = "hello@alaminrafi.com";
const WHATSAPP = "https://wa.me/8801917443161";
const SOCIALS =
  "Facebook: https://www.facebook.com/alamin.rafiofficial · YouTube: https://www.youtube.com/@alaminrafi · LinkedIn: https://www.linkedin.com/in/imalaminrafi/";
const CONTACT = `Email ${EMAIL} or message Alamin on WhatsApp (${WHATSAPP}) — he replies personally.`;

const GREETING: Msg = {
  role: "assistant",
  content:
    "Hi, I'm Alamin Rafi's assistant. Alamin is based in Dhaka, Bangladesh and helps small businesses in Europe with AI automation, websites, digital marketing and video. Ask me about services, EUR pricing, or booking a call.",
};
const QUICK = ["What services do you offer?", "How much is a website?", "Where is Alamin based?", "Book a call"];

function fallbackReply(q: string): string {
  const s = q.toLowerCase();
  if (/facebook|youtube|linkedin|social|follow/.test(s))
    return `You can follow Alamin Rafi here — ${SOCIALS}. For a project enquiry, ${CONTACT}`;
  if (/maintenance|care plan|support|updates?|hosting/.test(s))
    return `Website maintenance starts at €99/month and can cover updates, security checks, backups and small changes, so you do not have to manage the site yourself. Tell Alamin what you need and he will confirm the exact scope: ${CONTACT}`;
  if (/how much|price|cost|pricing|quote|€|eur|euro|budget/.test(s))
    return `Prices are in euros (EUR): Basic website €390+ (1–3 pages, 5–7 days), Standard €790+ (4–7 pages, 7–10 days), Premium €1,490+ (8+ pages, 10–14 days). Add-ons include e-commerce (+€400), booking system (+€250), multi-language (+€180) and AI chatbot (+€250). Maintenance starts at €99/month. See /pricing, or share your project for an exact quote: ${CONTACT}`;
  if (/how long|timeline|delivery|deadline|when.*(ready|finish|done)/.test(s))
    return "Typical website timelines: Basic 5–7 days, Standard 7–10 days, Premium 10–14 days, depending on content and feedback speed. Share your deadline and Alamin will confirm what is realistic before you commit.";
  if (/automation|chatbot|workflow|ai agent|booking system|crm|lead/.test(s))
    return "Alamin builds practical AI automation for small businesses — for example website chat assistants, booking and enquiry handling, and workflows that cut repetitive admin and help you respond to leads faster. An AI chatbot add-on starts at +€250 on a website package. What task would you like to automate?";
  if (/video|reel|short|editing|youtube content/.test(s))
    return `Alamin creates and edits video content for social media and YouTube to help businesses explain their offer and win enquiries. See examples on YouTube (https://www.youtube.com/@alaminrafi), then send your idea for a quote: ${CONTACT}`;
  if (/seo|marketing|ads|google|social media|content/.test(s))
    return "Digital marketing services include SEO foundations, Google Business Profile setup, social media and content support — aimed at more calls, bookings and enquiries, not vanity metrics. Tell Alamin your business type and city in Europe and he will suggest the most useful first step.";
  if (/website|web design|wordpress|e-?commerce|online shop|landing page|redesign/.test(s))
    return "Alamin builds fast, mobile-first websites for European small businesses: Basic €390+ (1–3 pages), Standard €790+ (4–7 pages) and Premium €1,490+ (8+ pages), with options such as e-commerce (+€400), booking (+€250), multi-language (+€180) and an AI chatbot (+€250). See /pricing or ask for a recommendation for your business.";
  if (/where|based|location|dhaka|bangladesh|europe|remote|time ?zone/.test(s))
    return "Alamin Rafi is based in Dhaka, Bangladesh and works remotely with small-business clients across Europe. Pricing is in EUR, and projects are handled online — calls, WhatsApp and email — so your location in Europe is not a problem.";
  if (/book|call|meeting|consult|appointment|talk/.test(s))
    return `You can book a call via the Book a Call button at the top of this site. Prefer to write first? ${CONTACT}`;
  if (/service|offer|do you do|help with/.test(s))
    return "Alamin Rafi helps European small businesses save time and win customers with: (1) AI automation and chat assistants, (2) fast mobile-first websites (from €390+), (3) SEO and digital marketing, (4) online business setup, and (5) video content. Which of these is closest to what you need?";
  if (/who|alamin|about|experience/.test(s))
    return `Alamin Rafi is an AI automation and digital growth consultant based in Dhaka, Bangladesh, working remotely with small businesses in Europe. He combines websites, AI automation, digital marketing and video so clients get enquiries without extra admin. More at /about-alamin-rafi, or follow him — ${SOCIALS}`;
  if (/contact|email|whatsapp|phone|reach/.test(s)) return CONTACT;
  if (/thank|thanks|great|perfect/.test(s))
    return `You're welcome! If you'd like Alamin to look at your project personally, ${CONTACT}`;
  if (/^\s*(hi|hello|hey|good (morning|afternoon|evening))\b/.test(s))
    return "Hello! How can I help — services, EUR pricing, timelines, or booking a call?";
  return `Thanks for your message. I can answer questions about services, EUR pricing, timelines, social links and booking a call. For anything specific to your project, ${CONTACT}`;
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
        <div className="mb-3 flex h-[min(70dvh,520px)] w-[min(92vw,360px)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
            <div>
              <p className="text-sm font-semibold">Alamin Rafi — Assistant</p>
              <p className="text-xs opacity-80">Typically replies instantly</p>
            </div>
            <button type="button" onClick={close} aria-label="Close chat" className="rounded-full p-1 hover:bg-white/20"><X className="h-5 w-5" /></button>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto p-3">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "ml-auto w-fit max-w-[85%] rounded-2xl bg-primary px-3 py-2 text-sm text-primary-foreground" : "mr-auto w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl bg-muted px-3 py-2 text-sm text-foreground"}>{m.content}</div>
            ))}
            {busy && <div className="mr-auto w-fit rounded-2xl bg-muted px-3 py-2 text-sm text-muted-foreground">Typing…</div>}
            <div ref={endRef} />
          </div>
          <div className="flex flex-wrap gap-1.5 px-3 pb-2">
            {QUICK.map((q) => (
              <button key={q} type="button" onClick={() => void send(q)} className="rounded-full border border-border px-2.5 py-1 text-xs hover:bg-muted">{q}</button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-border p-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about services or pricing…" aria-label="Chat message" className="min-w-0 flex-1 rounded-full border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary" />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send message" className="rounded-full bg-primary p-2.5 text-primary-foreground disabled:opacity-50"><Send className="h-4 w-4" /></button>
          </form>
        </div>
      )}
      {!open && (
        <button type="button" onClick={() => setOpen(true)} aria-label="Open chat" className="flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-xl hover:opacity-90">
          <MessageCircle className="h-5 w-5" /> Chat with us
        </button>
      )}
    </div>
  );
}
