import { Github, Linkedin, Twitter, Sparkles } from "lucide-react";

interface SocialLinkProps { href: string; label: string; icon: React.ReactNode; }
function SocialLink({ href, label, icon }: SocialLinkProps) {
  return <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E3D9C2] bg-white/70 text-[#17352A] backdrop-blur-md transition-colors hover:border-[#177245]/40 hover:text-[#177245] dark:border-white/10 dark:bg-white/[0.06] dark:text-white">{icon}</a>;
}
const particles = [
  { left: "6%", size: 3, duration: "12s", delay: "0s", drift: "14px" },
  { left: "14%", size: 4, duration: "15s", delay: "1.6s", drift: "-16px" },
  { left: "23%", size: 3, duration: "11s", delay: "3.1s", drift: "10px" },
  { left: "31%", size: 2, duration: "14s", delay: "0.9s", drift: "-12px" },
  { left: "40%", size: 3, duration: "13s", delay: "4.4s", drift: "18px" },
  { left: "48%", size: 4, duration: "16s", delay: "2.2s", drift: "-10px" },
  { left: "56%", size: 2, duration: "12s", delay: "5.5s", drift: "12px" },
  { left: "64%", size: 3, duration: "15s", delay: "0.4s", drift: "-14px" },
  { left: "72%", size: 4, duration: "11s", delay: "3.8s", drift: "16px" },
  { left: "80%", size: 2, duration: "14s", delay: "1.9s", drift: "-18px" },
  { left: "87%", size: 3, duration: "13s", delay: "2.7s", drift: "10px" },
  { left: "94%", size: 4, duration: "16s", delay: "4.9s", drift: "-12px" },
];
export default function ModernHeroVisual() {
  return (
    <section className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-x-clip bg-[#FFF8EC] px-4 pb-24 pt-32 text-center dark:bg-[#0C1F18] sm:px-6">
      <img src="/alamin-rafi-ai-digital-strategy.webp" alt="Alamin Rafi - AI & Digital Strategy" width={160} height={160} fetchPriority="high" decoding="async" className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 select-none rounded-full object-cover opacity-[0.07]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] max-w-[150vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#177245]/[0.06] blur-[120px] dark:bg-[#2ECC71]/[0.05]" />
        <div className="absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full bg-[#E8B54D]/[0.12] blur-[100px] dark:bg-[#E8B54D]/[0.04]" />
        <div className="absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#177245]/[0.10] blur-[100px]" />
        {particles.map((p, i) => <span key={i} className="hero-particle" style={{ left: p.left, width: p.size, height: p.size, animationDuration: p.duration, animationDelay: p.delay, ["--drift" as string]: p.drift }} />)}
      </div>
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="hero-fade-up mb-8 inline-flex max-w-full items-center gap-2 rounded-full border border-[#177245]/25 bg-[#177245]/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#145A36] dark:border-[#2ECC71]/30 dark:bg-[#2ECC71]/10 dark:text-[#7DE6AC] sm:text-xs" style={{ animationDelay: "0.05s" }}>
          <Sparkles size={14} className="shrink-0" /> Alamin Rafi · For European Small Businesses
        </div>
        <h1 className="hero-fade-up mx-auto max-w-4xl text-[2.35rem] font-semibold leading-[1.08] tracking-tight text-[#10261C] dark:text-white sm:text-6xl lg:text-7xl" style={{ animationDelay: "0.15s", textShadow: "0 2px 24px rgba(16,38,28,0.10)" }}>
          AI automation, websites and video for <span className="bg-gradient-to-r from-[#145A36] via-[#1E9E57] to-[#57B87E] bg-clip-text text-transparent dark:from-[#4ADE80] dark:via-[#2ECC71] dark:to-[#A7F3C5]">European small businesses</span>
        </h1>
        <p className="hero-fade-up mx-auto mt-7 max-w-2xl text-base leading-relaxed text-[#40534A] dark:text-white/70 sm:text-xl" style={{ animationDelay: "0.3s" }}>
          I help European small businesses save time and win customers with AI automation, fast websites, digital marketing and video content — without agency overhead.
        </p>
        <div className="hero-fade-up mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4" style={{ animationDelay: "0.45s" }}>
          <a href="/contact" className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#145A36] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#145A36]/20 transition hover:bg-[#0F4A2C] sm:w-auto">Work With Me</a>
          <a href="#services" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#177245]/40 bg-white/60 px-8 py-3.5 text-base font-semibold text-[#145A36] backdrop-blur transition hover:border-[#177245] hover:bg-white dark:border-white/25 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 sm:w-auto">See My Services</a>
        </div>
        <div className="hero-fade-up mt-10 flex items-center justify-center gap-3" style={{ animationDelay: "0.6s" }}>
          <SocialLink href="https://github.com/imalaminrafi" label="GitHub" icon={<Github size={18} />} />
          <SocialLink href="https://www.linkedin.com/in/imalaminrafi" label="LinkedIn" icon={<Linkedin size={18} />} />
          <SocialLink href="https://x.com/imalaminrafi" label="Twitter" icon={<Twitter size={18} />} />
        </div>
      </div>
      <div aria-hidden="true" className="hero-scroll-cue absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-[#145A36]/35 p-1.5 dark:border-white/30"><div className="hero-scroll-dot h-2 w-1 rounded-full bg-[#145A36]/60 dark:bg-white/60" /></div>
      </div>
    </section>
  );
}
