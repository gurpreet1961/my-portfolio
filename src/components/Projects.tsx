import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ExternalLink,
    Github,
    Star,
    Layers,
    X,
    ArrowUpRight,
} from 'lucide-react';
import { fetchGitHubProjects, type Project } from '../services/githubService';

type FilterType = 'All' | 'Systems' | 'Frontend' | 'Crio';

const FILTERS: FilterType[] = ['All', 'Frontend', 'Systems', 'Crio'];

// ─── 3D Mouse-Tilt Dossier Card ───────────────────────────────────────────────
const TiltProjectCard: React.FC<{
    project: Project;
    index: number;
    onInspect: (project: Project) => void;
}> = ({ project, index, onInspect }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        setTilt({
            rx: (0.5 - py) * 10,
            ry: (px - 0.5) * 12,
            gx: px * 100,
            gy: py * 100,
            active: true,
        });
    };

    const handleMouseLeave = () => {
        setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: Math.min(index * 0.06, 0.35) }}
            className="perspective-1000 h-full"
        >
            <div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    transition: tilt.active
                        ? 'transform 80ms ease-out'
                        : 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="relative h-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/85 backdrop-blur-md p-6 flex flex-col justify-between overflow-hidden group hover:border-[var(--color-primary)]/60"
            >
                {/* Specular 3D Light Sheen */}
                <div
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                        background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, var(--color-glow), transparent 60%)`,
                    }}
                />

                <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-primary)]">
                            {project.category}
                        </span>

                        <div className="flex items-center gap-2.5">
                            {project.stargazers_count > 0 && (
                                <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-text-muted)]">
                                    <Star size={13} className="text-amber-400" />
                                    {project.stargazers_count}
                                </span>
                            )}
                            {project.html_url && (
                                <a
                                    href={project.html_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`Source code for ${project.name}`}
                                    className="p-1.5 rounded-md text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg)]"
                                >
                                    <Github size={16} />
                                </a>
                            )}
                            {project.homepage && (
                                <a
                                    href={project.homepage}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`Live demo for ${project.name}`}
                                    className="p-1.5 rounded-md text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-bg)]"
                                >
                                    <ExternalLink size={16} />
                                </a>
                            )}
                        </div>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors mb-2">
                        {project.name}
                    </h3>

                    <p className="text-sm text-[var(--color-text-muted)] line-clamp-3 leading-relaxed mb-5">
                        {project.description}
                    </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-[var(--color-border)] flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                        {project.language && (
                            <span className="px-2 py-0.5 rounded font-mono text-[10px] bg-[var(--color-secondary)]/15 text-[var(--color-secondary)] border border-[var(--color-secondary)]/25">
                                {project.language}
                            </span>
                        )}
                        {project.topics.slice(0, 2).map((topic) => (
                            <span
                                key={topic}
                                className="px-2 py-0.5 rounded font-mono text-[10px] bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-muted)]"
                            >
                                {topic}
                            </span>
                        ))}
                    </div>

                    <button
                        onClick={() => onInspect(project)}
                        className="shrink-0 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                    >
                        Inspect
                        <ArrowUpRight size={13} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

// ─── Main Projects Section ────────────────────────────────────────────────────
const Projects: React.FC = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLive, setIsLive] = useState(true);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState<FilterType>('All');
    const [inspected, setInspected] = useState<Project | null>(null);

    useEffect(() => {
        const loadProjects = async () => {
            const res = await fetchGitHubProjects();
            setProjects(res.projects);
            setIsLive(res.isLive);
            setLoading(false);
        };
        loadProjects();
    }, []);

    const filteredProjects =
        activeFilter === 'All'
            ? projects
            : projects.filter((p) => p.category === activeFilter);

    return (
        <section id="projects" className="relative z-10 py-24 border-t border-[var(--color-border)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                {/* Header & Filters */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-3">
                            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-primary)]">
                                04 // Engineering Dossier
                            </span>
                            <span
                                className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                                    isLive
                                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                                        : 'border-amber-500/30 bg-amber-500/10 text-amber-400'
                                }`}
                            >
                                {isLive ? 'LIVE GITHUB SYNC' : 'CACHED ARCHIVE'}
                            </span>
                        </div>
                        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text)]">
                            Selected Builds &amp; Repositories
                        </h2>
                    </div>

                    {/* Category Filter Pills */}
                    <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/85 backdrop-blur-md self-start md:self-auto">
                        {FILTERS.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-3 py-1.5 rounded-md font-mono text-xs uppercase tracking-wider transition-all ${
                                    activeFilter === filter
                                        ? 'bg-[var(--color-primary)] text-black font-semibold'
                                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                                }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="py-20 flex flex-col items-center justify-center gap-3">
                        <div className="w-10 h-10 rounded-full border-2 border-[var(--color-primary)] border-t-transparent animate-spin" />
                        <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
                            Fetching GitHub repositories...
                        </span>
                    </div>
                ) : filteredProjects.length === 0 ? (
                    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/75 p-12 text-center space-y-2">
                        <Layers className="mx-auto text-[var(--color-text-muted)]" size={28} />
                        <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
                            No repositories matched the {activeFilter} filter.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProjects.map((project, index) => (
                            <TiltProjectCard
                                key={project.id}
                                project={project}
                                index={index}
                                onInspect={setInspected}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Project Inspector Modal */}
            <AnimatePresence>
                {inspected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setInspected(null)}
                        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 12 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-lg rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 sm:p-8 shadow-2xl space-y-5"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--color-primary)]">
                                        {inspected.category} // {inspected.language}
                                    </span>
                                    <h3 className="font-display text-2xl font-bold text-[var(--color-text)] mt-1">
                                        {inspected.name}
                                    </h3>
                                </div>
                                <button
                                    onClick={() => setInspected(null)}
                                    aria-label="Close inspector"
                                    className="p-2 rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                                {inspected.description}
                            </p>

                            {inspected.topics.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {inspected.topics.map((topic) => (
                                        <span
                                            key={topic}
                                            className="px-2.5 py-1 rounded-md bg-[var(--color-bg)] border border-[var(--color-border)] font-mono text-xs text-[var(--color-text-muted)]"
                                        >
                                            #{topic}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap gap-3">
                                {inspected.html_url && (
                                    <a
                                        href={inspected.html_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--color-primary)] text-black font-mono text-xs font-semibold uppercase tracking-wider"
                                    >
                                        <Github size={15} />
                                        View Repository
                                    </a>
                                )}
                                {inspected.homepage && (
                                    <a
                                        href={inspected.homepage}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)] font-mono text-xs uppercase tracking-wider"
                                    >
                                        <ExternalLink size={15} />
                                        Live Deployment
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
