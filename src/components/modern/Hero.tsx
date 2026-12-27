import { Github, Linkedin, Twitter, Sparkles } from "lucide-react";

/* ─── Social Link ───────────────────────────────────────────────────── */
interface SocialLinkProps {
  href: string;
  label: string;
  icon: React.ReactNode;
}

function SocialLink({ href, label, icon }: SocialLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="w-10 h-10 rounded-full bg-white/70 dark:bg-white/[0.06] backdrop-blur-md border border-[#E3D9C2] dark:border-white/10
        flex items-center justify-center text-[#17352A] dark:text-white hover:text-[#177245] hover:border-[#177245]/40
        transition-colors"
    >
      {icon}
    </a>
  );
}

/* ─── Floating particles (subtle, deterministic) ────────────────────── */
const particles = [
  { left: "6%",  size: 3, duration: "12s", delay: "0s",    drift: "14px" },
  { left: "14%", size: 4, duration: "15s", delay: "1.6s",  drift: "-16px" },
  { left: "23%", size: 3, duration: "11s", delay: "3.1s",  drift: "10px" },
  { left: "31%", size: 2, duration: "14s", delay: "0.9s",  drift: "-12px" },
  { left: "40%", size: 3, duration: "13s", delay: "4.4s",  drift: "18px" },
  { left: "48%", size: 4, duration: "16s", delay: "2.2s",  drift: "-10px" },
  { left: "56%", size: 2, duration: "12s", delay: "5.5s",  drift: "12px" },
  { left: "64%", size: 3, duration: "15s", delay: "1.1s",  drift: "-18px" },
  { left: "72%", size: 4, duration: "13s", delay: "3.8s",  drift: "10px" },
  { left: "79%", size: 3, duration: "14s", delay: "0.4s",  drift: "-14px" },
  { left: "86%", size: 2, duration: "12s", delay: "2.9s",  drift: "16px" },
  { left: "93%", size: 3, duration: "16s", delay: "4.9s",  drift: "-8px" },
];

/* ─── Main Hero ─────────────────────────────────────────────────────── */
export default function ModernHeroVisual() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-[#FFF8EC] dark:bg-[#0C1F18]">

      {/* ─── Subdued background image (kept as subtle texture) ─── */}
      <div className="absolute inset-0 z-0 opacity-[0.14]">
        <picture>
          <source type="image/avif" srcSet="/5.avif" sizes="100vw" />
          <source type="image/webp" srcSet="/5-800.webp 800w, /5.webp 1536w" sizes="100vw" />
          <img
            src="/5.png"
            alt="Alamin Rafi - AI & Digital Strategy"
            className="w-full h-full object-cover object-center"
            loading="eager"
            fetchPriority="high"
            width={1536}
            height={1024}
          />
        </picture>
      </div>

      {/* Navy overlay + subtle grid */}
      <div className="absolute inset-0 z-0 bg-[#FFF8EC] dark:bg-[#0C1F18]/70" />
      <div className="absolute inset-0 z-0 hero-grid-texture opacity-50" />

      {/* Static subtle gradient (mobile) — replaces animated effects */}
      <div className="absolute inset-0 z-0 sm:hidden bg-gradient-to-b from-[#FFF8EC]/95 via-[#FFF8EC]/85 to-[#FFF8EC] dark:from-[#0C1F18]/95 dark:via-[#0C1F18]/90 dark:to-[#0C1F18]" />

      {/* Soft gold glow orbs */}
      <div className="hero-glow-orb w-[28rem] h-[28rem] -top-32 left-1/2 -translate-x-1/2" />
      <div className="hero-glow-orb w-80 h-80 bottom-0 right-8" style={{ animationDelay: "2.2s" }} />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <span
          key={i}
          className="hero-particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            "--duration": p.duration,
            "--delay": p.delay,
            "--drift": p.drift,
          } as React.CSSProperties}
        />
      ))}

      {/* ─── Centered Content ─── */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-20 text-center">

        <div className="gold-eyebrow mb-6 sm:mb-8">
          <Sparkles className="w-3.5 h-3.5" />
          For European Small Businesses
        </div>

        <h1 className="text-[32px] leading-[1.15] sm:text-6xl lg:text-7xl sm:leading-[1.08] font-black text-[#17352A] dark:text-white tracking-tight mb-5 sm:mb-6 drop-shadow-xl">
          AI automation, websites and video for{" "}
          <span className="bg-gradient-to-r from-[#177245] to-[#4FA876] bg-clip-text text-transparent">
            European small businesses
          </span>{" "}
          <span className="hidden sm:inline"></span>
        </h1>

        {/* Mobile subheadline (max 3 lines) */}
        <p className="sm:hidden text-[#42564A] dark:text-zinc-200 text-base leading-[1.6] max-w-xs mx-auto mb-8 font-medium">
          AI automation, websites, digital marketing and video — practical growth support for European small businesses.
        </p>

        {/* Desktop subheadline */}
        <p className="hidden sm:block text-[#42564A] dark:text-zinc-200 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-12 drop-shadow-sm font-medium">
          I help European small businesses save time and win customers with AI automation, fast websites, digital marketing and video content — without agency overhead.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
          <a href="#contact" className="btn-gold w-full sm:w-auto px-10 py-4 text-base rounded-lg">
            Work With Me
          </a>
          <a href="#services" className="btn-gold-outline w-full sm:w-auto px-10 py-4 text-base rounded-lg">
            See My Services
          </a>
        </div>

        {/* Mobile trust stats */}
        <div className="sm:hidden mt-10 grid grid-cols-3 max-w-sm mx-auto">
          <div className="text-center">
            <p className="text-[22px] font-bold text-white leading-none">AI</p>
            <p className="text-[#94A3B8] text-xs mt-1.5">Automation</p>
          </div>
          <div className="text-center border-x border-[#3A4658]">
            <p className="text-[22px] font-bold text-white leading-none">Web</p>
            <p className="text-[#94A3B8] text-xs mt-1.5">Websites</p>
          </div>
          <div className="text-center">
            <p className="text-[22px] font-bold text-white leading-none">Video</p>
            <p className="text-[#94A3B8] text-xs mt-1.5">& Marketing</p>
          </div>
        </div>

        {/* Socials (desktop) */}
        <div className="hidden sm:flex mt-16 items-center justify-center gap-4">
          <SocialLink href="https://github.com/imalaminrafi" label="GitHub" icon={<Github className="w-5 h-5" />} />
          <SocialLink href="https://www.linkedin.com/in/imalaminrafi/" label="LinkedIn" icon={<Linkedin className="w-5 h-5" />} />
          <SocialLink href="https://x.com/imalaminrafi" label="Twitter" icon={<Twitter className="w-5 h-5" />} />
        </div>
      </div>
    <div className="hero-dog" aria-hidden="true"><svg viewBox="0 0 120 72" role="presentation"><g className="dog-bob"><path className="dog-tail" d="M24 34 Q8 28 9 14" fill="none" stroke="#8a4f2a" strokeWidth="6" strokeLinecap="round"/><g className="dog-leg dog-leg-b"><rect x="34" y="46" width="7" height="17" rx="3.5" fill="#8a4f2a"/><ellipse cx="39" cy="63" rx="6" ry="3" fill="#8a4f2a"/></g><g className="dog-leg"><rect x="72" y="46" width="7" height="17" rx="3.5" fill="#8a4f2a"/><ellipse cx="77" cy="63" rx="6" ry="3" fill="#8a4f2a"/></g><rect x="20" y="27" width="64" height="25" rx="12.5" fill="#b06a3b"/><ellipse cx="52" cy="46" rx="24" ry="7" fill="#d99a63" opacity=".75"/><ellipse cx="40" cy="35" rx="11" ry="6" fill="#8a4f2a" opacity=".45"/><g className="dog-leg"><rect x="27" y="46" width="7" height="17" rx="3.5" fill="#b06a3b"/><ellipse cx="32" cy="63" rx="6" ry="3" fill="#b06a3b"/></g><g className="dog-leg dog-leg-b"><rect x="79" y="46" width="7" height="17" rx="3.5" fill="#b06a3b"/><ellipse cx="84" cy="63" rx="6" ry="3" fill="#b06a3b"/></g><circle cx="88" cy="26" r="16" fill="#b06a3b"/><ellipse cx="103" cy="32" rx="12" ry="8" fill="#d99a63"/><path className="dog-tongue" d="M100 39 q1 10 6 10 q5 0 3-10 z" fill="#f28ba8"/><ellipse className="dog-ear" cx="79" cy="31" rx="7" ry="15" fill="#7c4525" transform="rotate(12 79 31)"/><path d="M76 38 q7 6 15 3" fill="none" stroke="#177245" strokeWidth="5" strokeLinecap="round"/><circle cx="91" cy="22" r="2.6" fill="#241611"/><circle cx="92" cy="21" r=".9" fill="#fff"/><circle cx="113" cy="30" r="3.4" fill="#241611"/><path d="M104 36 q4 3 8 1" fill="none" stroke="#7c4525" strokeWidth="1.8" strokeLinecap="round"/><circle cx="98" cy="29" r="3" fill="#f2b8a0" opacity=".8"/></g></svg></div></section>
  );
}
