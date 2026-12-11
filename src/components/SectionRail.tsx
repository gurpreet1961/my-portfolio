import React from 'react';

interface SectionRailProps {
    activeSection: string;
}

const WAYPOINTS = [
    { id: 'hero', code: '01', label: 'CORE' },
    { id: 'experience', code: '02', label: 'JOURNEY' },
    { id: 'skills', code: '03', label: 'MATRIX' },
    { id: 'projects', code: '04', label: 'DOSSIER' },
    { id: 'contact', code: '05', label: 'SIGNAL' },
];

const SectionRail: React.FC<SectionRailProps> = ({ activeSection }) => {
    return (
        <aside
            aria-label="Section waypoints"
            className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
        >
            {WAYPOINTS.map((wp) => {
                const isActive = activeSection === wp.id;
                return (
                    <a
                        key={wp.id}
                        href={`#${wp.id}`}
                        className="group flex items-center gap-2.5 py-1"
                    >
                        <span
                            className={`font-mono text-[10px] tracking-widest transition-all ${
                                isActive
                                    ? 'text-[var(--color-primary)] opacity-100'
                                    : 'text-[var(--color-text-muted)] opacity-0 group-hover:opacity-100'
                            }`}
                        >
                            {wp.code} / {wp.label}
                        </span>
                        <span
                            className={`block h-[2px] transition-all duration-300 ${
                                isActive
                                    ? 'w-7 bg-[var(--color-primary)]'
                                    : 'w-3 bg-[var(--color-border)] group-hover:w-5 group-hover:bg-[var(--color-text-muted)]'
                            }`}
                        />
                    </a>
                );
            })}
        </aside>
    );
};

export default SectionRail;
