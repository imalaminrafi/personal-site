import { CheckCircle2 } from "lucide-react";

const highlights = [
    "AI automation for everyday small-business tasks",
    "Modern websites that explain your offer clearly",
    "Digital marketing and video content for your audience",
    "Clear communication, transparent pricing and ongoing support",
];

export default function ProfessionalAbout() {
    return (
        <section id="about" className="bg-white dark:bg-[#0F172A] py-12 sm:py-24 border-t border-zinc-100 dark:border-zinc-800">
            <div className="max-w-6xl mx-auto px-5 sm:px-6">
                {/* Section Label */}
                <p className="text-sm font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400 mb-3">About</p>

                {/* ─── Mobile layout: photo, name, short bio, CTA ─── */}
                <div className="sm:hidden flex flex-col items-center text-center">
                    <img
                        src="/about-green.jpg"
                        alt="Alamin Rafi - AI Business Growth Consultant"
                        loading="lazy"
                        decoding="async"
                        className="h-28 w-28 rounded-full object-cover object-[62%_55%] border-4 border-white/[0.08] shadow-xl shadow-black/30"
                    />
                    <h3 className="mt-5 text-xl font-bold text-zinc-900 dark:text-white">
                        Alamin Rafi - AI Business Growth Consultant
                    </h3>
                    <p className="mt-3 text-zinc-600 dark:text-zinc-300 text-[15px] leading-[1.6] max-w-xs">
                        I help small businesses in Europe with AI automation, websites, digital marketing and video — practical tools, clear communication and no inflated promises.
                    </p>
                    <a
                        href="/about-alamin-rafi"
                        className="mt-5 inline-flex items-center gap-1 text-[#C9A84C] font-semibold text-[15px]"
                    >
                        Learn More About Me <span aria-hidden="true">→</span>
                    </a>
                </div>

                {/* ─── Desktop layout ─── */}
                <div className="hidden sm:block">
                <h2 className="text-2xl sm:text-4xl font-semibold text-zinc-900 dark:text-white mb-8 sm:mb-14 max-w-2xl leading-snug">
                    Helping small businesses in Europe grow with{" "}
                    <span className="text-violet-600 dark:text-violet-400">AI automation, websites and digital marketing</span>{" "}
                    that work.
                </h2>

                <div className="mb-12 flex justify-center"><img src="/about-green.jpg" alt="Alamin Rafi - AI Business Growth Consultant" loading="lazy" decoding="async" className="h-72 w-72 lg:h-80 lg:w-80 rounded-[2rem] object-cover shadow-2xl shadow-black/20" /></div><div className="grid lg:grid-cols-2 gap-8 sm:gap-16 items-start">
                    {/* Bio */}
                    <div className="space-y-4 text-zinc-600 dark:text-zinc-300 leading-relaxed text-[16px] sm:text-[17px]">
                        {/* Desktop: fuller paragraphs */}
                        <p className="hidden sm:block">
                            I'm <span className="font-semibold text-zinc-900 dark:text-white">Alamin Rafi</span>, an AI Business Growth Consultant. I help small businesses in Europe use AI automation, modern websites, digital marketing and video in practical ways — to save time, respond to customers faster and present their offer clearly online.
                        </p>
                        <p className="hidden sm:block">
                            My approach is straightforward: understand how your business works, choose tools that genuinely fit, and build simple systems you can actually use. No inflated promises — just clear communication, transparent pricing and support after launch.
                        </p>
                    </div>

                    {/* Highlights */}
                    <div>
                        <h3 className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-white mb-3 sm:mb-5">What I deliver:</h3>
                        <ul className="space-y-2.5 sm:space-y-4">
                            {highlights.map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-violet-600 dark:text-violet-400 shrink-0 mt-0.5" />
                                    <span className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                </div>
            </div>
        </section>
    );
}
