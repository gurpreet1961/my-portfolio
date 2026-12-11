import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import SectionRail from './components/SectionRail';
import SpatialScene from './components/SpatialScene';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
    const [theme, setTheme] = useState<'dark' | 'light'>(() => {
        if (
            typeof window !== 'undefined' &&
            (localStorage.theme === 'light' ||
                (!('theme' in localStorage) &&
                    window.matchMedia('(prefers-color-scheme: light)').matches))
        ) {
            return 'light';
        }
        return 'dark';
    });

    const [activeSection, setActiveSection] = useState<string>('hero');
    const scrollProgressRef = useRef<number>(0);

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 30,
        restDelta: 0.001,
    });

    useEffect(() => {
        if (theme === 'light') {
            document.documentElement.classList.add('light');
        } else {
            document.documentElement.classList.remove('light');
        }
    }, [theme]);

    const toggleTheme = () => {
        const next = theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
        localStorage.theme = next;
    };

    // Track scroll progress for the scroll-animated backdrop
    useEffect(() => {
        const updateScroll = () => {
            const maxScroll =
                document.documentElement.scrollHeight - window.innerHeight;
            scrollProgressRef.current =
                maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        };
        updateScroll();
        window.addEventListener('scroll', updateScroll, { passive: true });
        return () => window.removeEventListener('scroll', updateScroll);
    }, []);

    // Observe active section for Navbar & Waypoint Rail
    useEffect(() => {
        const sectionIds = ['hero', 'experience', 'skills', 'projects', 'contact'];
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
        );

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="relative min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] selection:bg-[var(--color-primary)]/30 selection:text-[var(--color-text)]">
            {/* Scroll Progress Hairline */}
            <motion.div
                style={{ scaleX, transformOrigin: 'left' }}
                className="fixed top-0 inset-x-0 h-[2px] z-[60] bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]"
            />

            {/* Architectural Grid Backdrop */}
            <div className="fixed inset-0 z-0 pointer-events-none architectural-grid opacity-80" />

            {/* Scroll-Animated Kinetic Wave & Depth Canvas */}
            <SpatialScene theme={theme} scrollProgressRef={scrollProgressRef} />

            <Navbar theme={theme} toggleTheme={toggleTheme} activeSection={activeSection} />
            <SectionRail activeSection={activeSection} />

            <main className="relative z-10">
                <Hero />
                <Experience />
                <Skills />
                <Projects />
                <Contact />
            </main>
        </div>
    );
}

export default App;
