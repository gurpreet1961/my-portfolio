import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Code2, Moon, Sun, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
    theme: 'dark' | 'light';
    toggleTheme: () => void;
    activeSection: string;
}

const NAV_LINKS = [
    { id: 'hero', code: '01', name: 'Core', href: '#hero' },
    { id: 'experience', code: '02', name: 'Journey', href: '#experience' },
    { id: 'skills', code: '03', name: 'Matrix', href: '#skills' },
    { id: 'projects', code: '04', name: 'Dossier', href: '#projects' },
    { id: 'contact', code: '05', name: 'Signal', href: '#contact' },
];

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme, activeSection }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-[var(--color-bg)]/80 border-b border-[var(--color-border)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Architectural Wordmark */}
                    <a href="#hero" className="flex items-center gap-3 group">
                        <span className="w-8 h-8 rounded-md border border-[var(--color-primary)]/50 bg-[var(--color-primary)]/10 flex items-center justify-center font-mono text-xs font-semibold text-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-black transition-colors">
                            GS
                        </span>
                        <div className="flex flex-col leading-none">
                            <span className="font-display text-sm font-bold tracking-wide text-[var(--color-text)]">
                                GURPREET SINGH
                            </span>
                            <span className="font-mono text-[10px] tracking-widest uppercase text-[var(--color-text-muted)]">
                                SWE @ {PROFILE.company}
                            </span>
                        </div>
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-1 border border-[var(--color-border)] rounded-lg px-1.5 py-1 bg-[var(--color-bg-secondary)]/70">
                        {NAV_LINKS.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <a
                                    key={link.id}
                                    href={link.href}
                                    className={`px-3 py-1.5 rounded-md text-xs font-mono tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                                        isActive
                                            ? 'bg-[var(--color-primary)] text-black font-semibold'
                                            : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                                    }`}
                                >
                                    <span className={isActive ? 'opacity-70' : 'opacity-45'}>
                                        {link.code}
                                    </span>
                                    <span>{link.name}</span>
                                </a>
                            );
                        })}
                    </nav>

                    {/* Right Utility Cluster */}
                    <div className="hidden md:flex items-center gap-2">
                        <a
                            href={PROFILE.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            className="p-2 rounded-md border border-transparent hover:border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                        >
                            <Github size={17} />
                        </a>
                        <a
                            href={PROFILE.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className="p-2 rounded-md border border-transparent hover:border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                        >
                            <Linkedin size={17} />
                        </a>
                        <a
                            href={PROFILE.leetcode}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LeetCode"
                            className="p-2 rounded-md border border-transparent hover:border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                        >
                            <Code2 size={17} />
                        </a>

                        <div className="h-4 w-px bg-[var(--color-border)] mx-1" />

                        <button
                            onClick={toggleTheme}
                            aria-label="Toggle color theme"
                            className="p-2 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
                        >
                            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                        </button>

                        <a
                            href={PROFILE.resume}
                            target="_blank"
                            rel="noreferrer"
                            className="ml-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--color-primary)]/40 bg-[var(--color-primary)]/10 text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-black font-mono text-xs font-semibold tracking-wider uppercase"
                        >
                            Resume
                            <ArrowUpRight size={14} />
                        </a>
                    </div>

                    {/* Mobile Controls */}
                    <div className="md:hidden flex items-center gap-2">
                        <button
                            onClick={toggleTheme}
                            aria-label="Toggle color theme"
                            className="p-2 rounded-md border border-[var(--color-border)] text-[var(--color-text)]"
                        >
                            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle menu"
                            className="p-2 rounded-md border border-[var(--color-border)] text-[var(--color-text)]"
                        >
                            {isOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-b border-[var(--color-border)] bg-[var(--color-bg)]"
                    >
                        <div className="px-4 py-4 space-y-1">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.id}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center justify-between px-3 py-2.5 rounded-md font-mono text-xs uppercase tracking-wider text-[var(--color-text)] hover:bg-[var(--color-bg-secondary)]"
                                >
                                    <span>
                                        <span className="text-[var(--color-primary)] mr-2">
                                            {link.code}
                                        </span>
                                        {link.name}
                                    </span>
                                    <ArrowUpRight size={14} className="opacity-50" />
                                </a>
                            ))}
                            <div className="pt-3 mt-2 border-t border-[var(--color-border)] flex items-center justify-between px-3">
                                <div className="flex gap-4">
                                    <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                                        <Github size={18} />
                                    </a>
                                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                                        <Linkedin size={18} />
                                    </a>
                                    <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">
                                        <Code2 size={18} />
                                    </a>
                                </div>
                                <a
                                    href={PROFILE.resume}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-mono text-xs text-[var(--color-primary)] underline"
                                >
                                    Resume PDF
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
