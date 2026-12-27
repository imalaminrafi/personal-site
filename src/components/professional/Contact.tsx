import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

const EMAIL = "imalaminrafi@gmail.com";

export default function ProfessionalContact() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); } catch {
      const ta = document.createElement("textarea"); ta.value = EMAIL; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    setCopied(true); setTimeout(() => setCopied(false), 2500);
  };
  return (
    <section id="contact" className="bg-zinc-50 dark:bg-[#0F172A] py-16 sm:py-28 border-t border-zinc-100 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400 mb-4">Contact</p>
        <h2 className="text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white mb-5">Let&apos;s build your website</h2>
        <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg mb-10">Tell me about your business and what you need. I&apos;ll reply by email.</p>
        <a href={`mailto:${EMAIL}`} className="block break-all text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white hover:text-violet-600 dark:hover:text-violet-400 transition-colors mb-8">{EMAIL}</a>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button type="button" onClick={copyEmail} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors" aria-live="polite">
            {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />} {copied ? "Copied!" : "Copy email"}
          </button>
          <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 font-semibold text-zinc-900 dark:text-white hover:border-violet-500 transition-colors"><Mail className="h-5 w-5" /> Send email</a>
        </div>
      </div>
    </section>
  );
}
