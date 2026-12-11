import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { ArrowUpRight, RefreshCw, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface LeetCodeData {
    solvedProblem: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
    ranking: number;
    cachedAt?: number;
}

const CACHE_KEY = `lc_stats_${PROFILE.handle}`;

const readCache = (): LeetCodeData | null => {
    try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as LeetCodeData;
        if (typeof parsed.solvedProblem === 'number') return parsed;
        return null;
    } catch {
        return null;
    }
};

const writeCache = (stats: LeetCodeData) => {
    try {
        localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ ...stats, cachedAt: Date.now() })
        );
    } catch {
        // Ignore storage quota errors
    }
};

const fetchFromVercelPied = async (): Promise<LeetCodeData> => {
    const res = await axios.get<{
        ranking?: number;
        submitStats?: {
            acSubmissionNum?: { difficulty: string; count: number }[];
        };
    }>(`https://leetcode-api-pied.vercel.app/user/${PROFILE.handle}`, {
        timeout: 9000,
    });

    const ac = res.data.submitStats?.acSubmissionNum;
    if (!ac || ac.length === 0) throw new Error('Invalid pied payload');

    const byDiff = (diff: string) =>
        ac.find((item) => item.difficulty === diff)?.count ?? 0;

    return {
        solvedProblem: byDiff('All'),
        easySolved: byDiff('Easy'),
        mediumSolved: byDiff('Medium'),
        hardSolved: byDiff('Hard'),
        ranking: res.data.ranking ?? 0,
    };
};

const fetchFromStatsHeroku = async (): Promise<LeetCodeData> => {
    const res = await axios.get<{
        status?: string;
        totalSolved?: number;
        easySolved?: number;
        mediumSolved?: number;
        hardSolved?: number;
        ranking?: number;
    }>(`https://leetcode-stats-api.herokuapp.com/${PROFILE.handle}`, {
        timeout: 10000,
    });

    if (res.data.status !== 'success' || typeof res.data.totalSolved !== 'number') {
        throw new Error('Invalid heroku stats payload');
    }

    return {
        solvedProblem: res.data.totalSolved,
        easySolved: res.data.easySolved ?? 0,
        mediumSolved: res.data.mediumSolved ?? 0,
        hardSolved: res.data.hardSolved ?? 0,
        ranking: res.data.ranking ?? 0,
    };
};

const fetchFromAlfaRender = async (): Promise<LeetCodeData> => {
    const [solvedRes, profileRes] = await Promise.all([
        axios.get<{
            solvedProblem: number;
            easySolved: number;
            mediumSolved: number;
            hardSolved: number;
        }>(`https://alfa-leetcode-api.onrender.com/${PROFILE.handle}/solved`, {
            timeout: 18000,
        }),
        axios.get<{ ranking: number }>(
            `https://alfa-leetcode-api.onrender.com/${PROFILE.handle}`,
            { timeout: 18000 }
        ),
    ]);

    if (typeof solvedRes.data.solvedProblem !== 'number') {
        throw new Error('Invalid alfa payload');
    }

    return {
        solvedProblem: solvedRes.data.solvedProblem,
        easySolved: solvedRes.data.easySolved ?? 0,
        mediumSolved: solvedRes.data.mediumSolved ?? 0,
        hardSolved: solvedRes.data.hardSolved ?? 0,
        ranking: profileRes.data.ranking ?? 0,
    };
};

const DSA_TOPICS = [
    'Arrays & Hashing',
    'Trees & Graphs',
    'Dynamic Programming',
    'Binary Search & Two Pointers',
];

const LeetCodeStats: React.FC = () => {
    const [data, setData] = useState<LeetCodeData | null>(() => readCache());
    const [loading, setLoading] = useState<boolean>(() => !readCache());
    const [syncFailed, setSyncFailed] = useState(false);

    const fetchLeetCodeData = useCallback(async () => {
        setSyncFailed(false);
        if (!readCache()) {
            setLoading(true);
        }

        try {
            // Race all public LeetCode wrappers and resolve with the fastest valid response
            const liveData = await Promise.any([
                fetchFromVercelPied(),
                fetchFromStatsHeroku(),
                fetchFromAlfaRender(),
            ]);
            setData(liveData);
            writeCache(liveData);
            setSyncFailed(false);
        } catch {
            if (!readCache()) {
                setSyncFailed(true);
            }
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLeetCodeData();
    }, [fetchLeetCodeData]);

    const total = data?.solvedProblem || 0;
    const easy = data?.easySolved || 0;
    const medium = data?.mediumSolved || 0;
    const hard = data?.hardSolved || 0;

    const easyPct = total > 0 ? (easy / total) * 100 : 0;
    const mediumPct = total > 0 ? (medium / total) * 100 : 0;
    const hardPct = total > 0 ? (hard / total) * 100 : 0;

    return (
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/85 backdrop-blur-md p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[var(--color-border)]">
                <div className="flex items-center gap-2.5">
                    <span className="p-2 rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)] border border-[var(--color-primary)]/30">
                        <Terminal size={16} />
                    </span>
                    <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-muted)] block">
                            Algorithmic Practice
                        </span>
                        <h3 className="font-display text-lg font-bold text-[var(--color-text)]">
                            LeetCode // @{PROFILE.handle}
                        </h3>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={fetchLeetCodeData}
                        aria-label="Refresh LeetCode stats"
                        title="Refresh LeetCode stats"
                        className="p-1.5 rounded-md border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]"
                    >
                        <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
                    </button>
                    <a
                        href={PROFILE.leetcode}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-primary)] hover:underline"
                    >
                        Profile
                        <ArrowUpRight size={14} />
                    </a>
                </div>
            </div>

            {loading ? (
                <div className="py-10 flex flex-col items-center justify-center gap-3 text-[var(--color-text-muted)]">
                    <div className="w-8 h-8 rounded-full border-2 border-[var(--color-primary)] border-t-transparent animate-spin" />
                    <span className="font-mono text-xs uppercase tracking-wider">
                        Fetching LeetCode stats...
                    </span>
                </div>
            ) : syncFailed || !data ? (
                <div className="space-y-5">
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                        Consistent problem-solving across core data structures and algorithmic patterns on LeetCode.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {DSA_TOPICS.map((topic) => (
                            <div
                                key={topic}
                                className="px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)]/75 font-mono text-xs text-[var(--color-text)]"
                            >
                                {topic}
                            </div>
                        ))}
                    </div>

                    <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-[11px] text-[var(--color-text-muted)]">
                            Live third-party proxy temporarily rate-limited
                        </span>
                        <a
                            href={PROFILE.leetcode}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[var(--color-primary)] text-black font-mono text-xs font-semibold hover:brightness-110"
                        >
                            View on LeetCode
                            <ArrowUpRight size={14} />
                        </a>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {/* Multi-Segment Radial Gauge */}
                    <div className="md:col-span-5 flex justify-center">
                        <div className="relative w-36 h-36">
                            <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="15.9155"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.8"
                                    className="text-[var(--color-border)]"
                                />
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="15.9155"
                                    fill="none"
                                    stroke="#10b981"
                                    strokeWidth="2.8"
                                    strokeDasharray={`${easyPct} ${100 - easyPct}`}
                                    strokeDashoffset="0"
                                />
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="15.9155"
                                    fill="none"
                                    stroke="#f59e0b"
                                    strokeWidth="2.8"
                                    strokeDasharray={`${mediumPct} ${100 - mediumPct}`}
                                    strokeDashoffset={`-${easyPct}`}
                                />
                                <circle
                                    cx="18"
                                    cy="18"
                                    r="15.9155"
                                    fill="none"
                                    stroke="#f43f5e"
                                    strokeWidth="2.8"
                                    strokeDasharray={`${hardPct} ${100 - hardPct}`}
                                    strokeDashoffset={`-${easyPct + mediumPct}`}
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="font-display text-3xl font-bold text-[var(--color-text)]">
                                    {total}
                                </span>
                                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                                    Solved
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Breakdown Bars */}
                    <div className="md:col-span-7 space-y-3.5">
                        {[
                            { label: 'Easy', count: easy, pct: easyPct, barColor: 'bg-emerald-500', textColor: 'text-emerald-400' },
                            { label: 'Medium', count: medium, pct: mediumPct, barColor: 'bg-amber-500', textColor: 'text-amber-400' },
                            { label: 'Hard', count: hard, pct: hardPct, barColor: 'bg-rose-500', textColor: 'text-rose-400' },
                        ].map((row) => (
                            <div key={row.label} className="space-y-1">
                                <div className="flex justify-between items-center font-mono text-xs">
                                    <span className="text-[var(--color-text-muted)]">{row.label}</span>
                                    <span className={`font-semibold ${row.textColor}`}>{row.count}</span>
                                </div>
                                <div className="h-1.5 w-full rounded-full bg-[var(--color-bg)] overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${row.pct}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.7 }}
                                        className={`h-full ${row.barColor}`}
                                    />
                                </div>
                            </div>
                        ))}

                        {data.ranking > 0 && (
                            <div className="pt-3 mt-1 border-t border-[var(--color-border)] flex items-center justify-between font-mono text-xs">
                                <span className="text-[var(--color-text-muted)]">Global Ranking</span>
                                <span className="text-[var(--color-primary)] font-semibold">
                                    #{data.ranking.toLocaleString()}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default LeetCodeStats;
