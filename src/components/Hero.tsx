import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { CORE_PILLARS, PROFILE } from '../data/portfolioData';

const Hero: React.FC = () => {
    const heroRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });

    const headlineY = useTransform(scrollYProgress, [0, 1], [0, -70]);
    const headlineOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
    const panelY = useTransform(scrollYProgress, [0, 1], [0, -110]);
    const panelScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

    return (
        <section
            ref={heroRef}
            id="hero"
            className="relative min-h-screen pt-28 pb-16 flex flex-col justify-between overflow-hidden"
        >
            <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Left Editorial Column */}
                    <motion.div
                        style={{ y: headlineY, opacity: headlineOpacity }}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, ease: 'easeOut' }}
                        className="lg:col-span-7 space-y-6"
                    >
                        <div className="inline-flex flex-wrap items-center gap-3 px-3 py-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/80 backdrop-blur-md">
                            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--color-primary)]">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                Active @ {PROFILE.company}
                            </span>
                            <span className="text-[var(--color-border)]">|</span>
                            <span className="font-mono text-[11px] tracking-wider text-[var(--color-text-muted)]">
                                {PROFILE.location}
                            </span>
                        </div>

                        <div className="space-y-2">
                            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                                Distributed Systems &amp; Full-Stack Engineering
                            </p>
                            <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[0.98] text-[var(--color-text)]">
                                Engineering
                                <span className="block text-[var(--color-primary)]">
                                    Resilient
                                </span>
                                Systems at Scale.
                            </h1>
                        </div>

                        <p className="text-base sm:text-lg text-[var(--color-text-muted)] max-w-xl leading-relaxed">
                            I&apos;m <strong className="text-[var(--color-text)] font-semibold">Gurpreet Singh</strong> — Software Engineer at{' '}
                            <strong className="text-[var(--color-text)] font-semibold">ADP</strong>, formerly building Java Spring Boot &amp; Kafka microservices at{' '}
                            <strong className="text-[var(--color-text)] font-semibold">GlobalLogic</strong> and auditing application security at{' '}
                            <strong className="text-[var(--color-text)] font-semibold">Accenture</strong>.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <a
                                href="#projects"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[var(--color-primary)] text-black font-mono text-xs font-semibold uppercase tracking-wider hover:brightness-110 transition-all"
                            >
                                Inspect Dossier
                                <ArrowDownRight size={16} />
                            </a>
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/80 backdrop-blur-md text-[var(--color-text)] font-mono text-xs font-semibold uppercase tracking-wider hover:border-[var(--color-primary)] transition-all"
                            >
                                Open Channel
                                <ArrowUpRight size={16} />
                            </a>
                        </div>

                        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[var(--color-border)] max-w-lg">
                            <div>
                                <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                                    Current
                                </div>
                                <div className="font-display font-bold text-sm sm:text-base text-[var(--color-text)]">
                                    ADP
                                </div>
                                <div className="font-mono text-[11px] text-[var(--color-primary)]">
                                    Enterprise HCM
                                </div>
                            </div>
                            <div>
                                <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                                    2024 – 2026
                                </div>
                                <div className="font-display font-bold text-sm sm:text-base text-[var(--color-text)]">
                                    GlobalLogic
                                </div>
                                <div className="font-mono text-[11px] text-[var(--color-secondary)]">
                                    Kafka &amp; Redis
                                </div>
                            </div>
                            <div>
                                <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                                    2023
                                </div>
                                <div className="font-display font-bold text-sm sm:text-base text-[var(--color-text)]">
                                    Accenture
                                </div>
                                <div className="font-mono text-[11px] text-emerald-400">
                                    App Security
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Scroll-Parallax Engineering Pillars */}
                    <motion.div
                        style={{ y: panelY, scale: panelScale }}
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, delay: 0.1 }}
                        className="lg:col-span-5 space-y-3"
                    >
                        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/85 backdrop-blur-md p-6 space-y-5">
                            <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
                                <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--color-primary)]">
                                    Engineering Focus
                                </span>
                                <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                                    @{PROFILE.handle}
                                </span>
                            </div>

                            <div className="space-y-4">
                                {CORE_PILLARS.map((pillar) => (
                                    <div
                                        key={pillar.code}
                                        className="flex items-start gap-3.5 pb-4 last:pb-0 border-b last:border-b-0 border-[var(--color-border)]"
                                    >
                                        <span className="font-mono text-xs px-2 py-1 rounded bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-primary)] shrink-0">
                                            {pillar.code}
                                        </span>
                                        <div>
                                            <h2 className="font-display text-sm font-bold text-[var(--color-text)]">
                                                {pillar.title}
                                            </h2>
                                            <p className="text-xs text-[var(--color-text-muted)] mt-1 leading-relaxed">
                                                {pillar.detail}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Cue */}
            <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8">
                <a
                    href="#experience"
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
                >
                    <ArrowDown size={14} className="animate-bounce text-[var(--color-primary)]" />
                    Scroll to explore
                </a>
            </div>
        </section>
    );
};

export default Hero;
