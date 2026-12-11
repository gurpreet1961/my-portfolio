import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, MapPin, ChevronRight } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

const Experience: React.FC = () => {
    const [activeId, setActiveId] = useState<string>(EXPERIENCES[0].id);
    const listRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: listRef,
        offset: ['start 75%', 'end 65%'],
    });
    const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section id="experience" className="relative z-10 py-24 border-t border-[var(--color-border)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left Sticky Editorial Summary */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-4 lg:sticky lg:top-24 space-y-6"
                    >
                        <div className="space-y-2">
                            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-primary)]">
                                02 // Career Trajectory
                            </span>
                            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text)]">
                                Production Track Record
                            </h2>
                            <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                                Progression from application security auditing at Accenture, through microservices &amp; observability at GlobalLogic, to enterprise HCM engineering at ADP.
                            </p>
                        </div>

                        {/* Interactive Role Index */}
                        <div className="hidden lg:block rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/85 backdrop-blur-md p-2 space-y-1">
                            {EXPERIENCES.map((exp) => {
                                const isActive = activeId === exp.id;
                                return (
                                    <a
                                        key={exp.id}
                                        href={`#exp-${exp.id}`}
                                        onClick={() => setActiveId(exp.id)}
                                        className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs transition-all ${
                                            isActive
                                                ? 'bg-[var(--color-primary)]/15 text-[var(--color-primary)] border border-[var(--color-primary)]/40'
                                                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg)]/60 border border-transparent'
                                        }`}
                                    >
                                        <div className="min-w-0">
                                            <div className="font-mono text-[10px] opacity-75">
                                                {exp.code}
                                            </div>
                                            <div className="font-display font-semibold truncate text-[var(--color-text)]">
                                                {exp.company.replace(' (Hitachi Group)', '')} — {exp.role}
                                            </div>
                                        </div>
                                        <ChevronRight size={14} className="shrink-0 ml-2 opacity-60" />
                                    </a>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Right Scroll-Animated Dossier List */}
                    <div ref={listRef} className="lg:col-span-8 relative pl-6 sm:pl-8 space-y-5">
                        {/* Base Track */}
                        <div className="absolute left-1.5 top-2 bottom-2 w-px bg-[var(--color-border)]" />
                        {/* Scroll-Animated Fill Line */}
                        <motion.div
                            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
                            className="absolute left-1.5 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-gradient-to-b from-[var(--color-primary)] to-[var(--color-secondary)]"
                        />

                        {EXPERIENCES.map((exp, index) => {
                            const isSelected = activeId === exp.id;
                            return (
                                <motion.article
                                    id={`exp-${exp.id}`}
                                    key={exp.id}
                                    initial={{ opacity: 0, x: 24 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: '-40px' }}
                                    transition={{ duration: 0.45, delay: index * 0.05 }}
                                    onMouseEnter={() => setActiveId(exp.id)}
                                    className={`relative group rounded-xl border p-6 sm:p-7 backdrop-blur-md transition-all ${
                                        isSelected
                                            ? 'border-[var(--color-primary)]/60 bg-[var(--color-bg-secondary)]/95 shadow-lg shadow-[var(--color-glow)]'
                                            : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)]/75 hover:border-[var(--color-primary)]/40'
                                    }`}
                                >
                                    {/* Timeline Node Dot */}
                                    <span
                                        className={`absolute -left-[25px] sm:-left-[33px] top-8 w-3 h-3 rounded-full border-2 border-[var(--color-bg)] transition-colors ${
                                            isSelected
                                                ? 'bg-[var(--color-primary)] ring-4 ring-[var(--color-primary)]/20'
                                                : 'bg-[var(--color-border)] group-hover:bg-[var(--color-primary)]'
                                        }`}
                                    />

                                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                        <div className="flex items-center gap-2.5">
                                            <span className="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-primary)]">
                                                {exp.code}
                                            </span>
                                            {exp.isCurrent && (
                                                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                                    Current
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-4 font-mono text-xs text-[var(--color-text-muted)]">
                                            <span>{exp.duration}</span>
                                            <span className="inline-flex items-center gap-1">
                                                <MapPin size={12} className="text-[var(--color-secondary)]" />
                                                {exp.location}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--color-text)]">
                                            {exp.role}
                                        </h3>
                                        <div className="flex items-center gap-2 text-sm text-[var(--color-secondary)] font-medium mt-1">
                                            <Briefcase size={15} />
                                            <span>{exp.company}</span>
                                        </div>
                                    </div>

                                    <p className="text-sm text-[var(--color-text)]/90 mb-4 leading-relaxed">
                                        {exp.focus}
                                    </p>

                                    <ul className="space-y-1.5 mb-5">
                                        {exp.highlights.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--color-text-muted)]"
                                            >
                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] shrink-0" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--color-border)]">
                                        {exp.stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2.5 py-1 rounded-md bg-[var(--color-bg)] border border-[var(--color-border)] font-mono text-[11px] text-[var(--color-text-muted)] group-hover:text-[var(--color-text)]"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
