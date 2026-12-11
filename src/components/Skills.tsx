import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_DOMAINS } from '../data/portfolioData';
import LeetCodeStats from './LeetCodeStats';

const Skills: React.FC = () => {
    const [activeDomainId, setActiveDomainId] = useState<string>(SKILL_DOMAINS[0].id);

    const activeDomain =
        SKILL_DOMAINS.find((d) => d.id === activeDomainId) ?? SKILL_DOMAINS[0];

    return (
        <section id="skills" className="relative z-10 py-24 border-t border-[var(--color-border)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-4"
                >
                    <div className="space-y-2 max-w-2xl">
                        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                            03 // Capability Matrix
                        </span>
                        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text)]">
                            Technical Stack &amp; Telemetry
                        </h2>
                    </div>
                    <p className="text-sm text-[var(--color-text-muted)] max-w-md">
                        Select a domain to explore core technologies and how they apply in production.
                    </p>
                </motion.div>

                {/* Interactive Matrix + LeetCode Bento */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Left Domain Selector + Spec Grid */}
                    <div className="lg:col-span-7 space-y-4">
                        {/* Domain Tabs */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {SKILL_DOMAINS.map((domain) => {
                                const active = domain.id === activeDomain.id;
                                return (
                                    <button
                                        key={domain.id}
                                        onClick={() => setActiveDomainId(domain.id)}
                                        className={`text-left p-3 rounded-xl border transition-all backdrop-blur-md ${
                                            active
                                                ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/15'
                                                : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)]/75 hover:border-[var(--color-primary)]/40'
                                        }`}
                                    >
                                        <span className="font-mono text-[10px] tracking-widest text-[var(--color-text-muted)] block">
                                            {domain.code}
                                        </span>
                                        <span
                                            className={`font-display text-xs sm:text-sm font-bold block mt-1 ${
                                                active
                                                    ? 'text-[var(--color-primary)]'
                                                    : 'text-[var(--color-text)]'
                                            }`}
                                        >
                                            {domain.title.split(' & ')[0]}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Active Domain Spec Sheet */}
                        <motion.div
                            key={activeDomain.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25 }}
                            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/90 backdrop-blur-md p-6 sm:p-7 space-y-6"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[var(--color-border)]">
                                <div>
                                    <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--color-secondary)]">
                                        {activeDomain.subtitle}
                                    </span>
                                    <h3 className="font-display text-2xl font-bold text-[var(--color-text)] mt-0.5">
                                        {activeDomain.title}
                                    </h3>
                                </div>
                                <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-muted)] self-start">
                                    {activeDomain.items.length} Modules
                                </span>
                            </div>

                            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                                {activeDomain.description}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {activeDomain.items.map((item) => (
                                    <div
                                        key={item.name}
                                        className="p-3.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)]/75 hover:border-[var(--color-primary)]/50 transition-all"
                                    >
                                        <div className="font-display font-semibold text-sm text-[var(--color-text)]">
                                            {item.name}
                                        </div>
                                        <div className="font-mono text-[11px] text-[var(--color-text-muted)] mt-0.5">
                                            {item.context}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Algorithmic Telemetry */}
                    <div className="lg:col-span-5">
                        <LeetCodeStats />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
