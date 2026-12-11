import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Check,
    Copy,
    FileText,
    Github,
    Linkedin,
    Mail,
    Code2,
    ArrowUpRight,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const Contact: React.FC = () => {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2200);
        } catch {
            // Fallback to mailto if clipboard permission is unavailable
            window.location.href = `mailto:${PROFILE.email}`;
        }
    };

    const channels = [
        {
            name: 'GitHub',
            handle: `@${PROFILE.handle}`,
            href: PROFILE.github,
            icon: <Github size={18} />,
        },
        {
            name: 'LinkedIn',
            handle: 'gurpreet-singh-50790a1ab',
            href: PROFILE.linkedin,
            icon: <Linkedin size={18} />,
        },
        {
            name: 'LeetCode',
            handle: `@${PROFILE.handle}`,
            href: PROFILE.leetcode,
            icon: <Code2 size={18} />,
        },
        {
            name: 'Resume',
            handle: 'Google Drive PDF',
            href: PROFILE.resume,
            icon: <FileText size={18} />,
        },
    ];

    return (
        <section id="contact" className="relative z-10 pt-24 pb-12 border-t border-[var(--color-border)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/90 backdrop-blur-md p-8 sm:p-12"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                        <div className="lg:col-span-7 space-y-5">
                            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-primary)]">
                                05 // Direct Signal
                            </span>
                            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-text)]">
                                Let&apos;s Architect Something Enduring.
                            </h2>
                            <p className="text-sm sm:text-base text-[var(--color-text-muted)] max-w-xl leading-relaxed">
                                Open to conversations around distributed systems engineering, backend architecture, full-stack product craft, and technical collaborations.
                            </p>

                            <div className="flex flex-wrap items-center gap-3 pt-2">
                                <a
                                    href={`mailto:${PROFILE.email}`}
                                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[var(--color-primary)] text-black font-mono text-xs font-semibold uppercase tracking-wider hover:brightness-110"
                                >
                                    <Mail size={16} />
                                    Send Email
                                </a>

                                <button
                                    onClick={handleCopyEmail}
                                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-primary)] font-mono text-xs"
                                >
                                    {copied ? (
                                        <>
                                            <Check size={15} className="text-emerald-400" />
                                            Copied {PROFILE.email}
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={15} className="text-[var(--color-text-muted)]" />
                                            {PROFILE.email}
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>

                        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                            {channels.map((ch) => (
                                <a
                                    key={ch.name}
                                    href={ch.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group flex items-center justify-between p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]/80 hover:border-[var(--color-primary)]/60 transition-all"
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <span className="p-2 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-primary)]">
                                            {ch.icon}
                                        </span>
                                        <div className="min-w-0">
                                            <div className="font-display font-bold text-sm text-[var(--color-text)]">
                                                {ch.name}
                                            </div>
                                            <div className="font-mono text-[11px] text-[var(--color-text-muted)] truncate">
                                                {ch.handle}
                                            </div>
                                        </div>
                                    </div>
                                    <ArrowUpRight
                                        size={16}
                                        className="text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] shrink-0"
                                    />
                                </a>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <footer className="mt-10 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[var(--color-text-muted)]">
                    <span>
                        © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.location}
                    </span>
                    <span>Built with React &amp; TypeScript</span>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
