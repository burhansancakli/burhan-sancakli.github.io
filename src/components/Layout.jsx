import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import AnimatedBackground from './AnimatedBackground';

const Layout = ({ children }) => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        // Scroll progress indicator
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / totalHeight) * 100;
            setScrollProgress(progress);
        };
        window.addEventListener('scroll', handleScroll);

        // Scroll-reveal: set opacity/transform via JS when scrolling into view
        const revealElements = () => {
            const wh = window.innerHeight;
            document.querySelectorAll('[data-animate]:not(.revealed)').forEach((el) => {
                const rect = el.getBoundingClientRect();
                if (rect.top < wh * 0.88) {
                    el.classList.add('revealed');
                    const anim = el.dataset.animate;
                    const delay = el.dataset.delay || '0';

                    // Apply animation via inline styles
                    el.style.transition = `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`;
                    el.style.opacity = '1';
                    el.style.transform = 'none';
                }
            });
        };

        // Initial check after DOM paint
        requestAnimationFrame(() => {
            requestAnimationFrame(revealElements);
        });

        // Check on scroll
        window.addEventListener('scroll', revealElements, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('scroll', revealElements);
        };
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 relative overflow-hidden selection:bg-blue-500/30">
            {/* Scroll Progress Indicator */}
            <div
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-[100] origin-left transition-transform duration-100"
                style={{ transform: `scaleX(${scrollProgress / 100})` }}
            />

            {/* Animated Background */}
            <AnimatedBackground />

            <Navbar />

            <main className="relative z-10">
                {children}
            </main>

            <footer className="relative z-10 py-8 text-center text-gray-400 text-sm border-t border-gray-800/50 backdrop-blur-sm">
            </footer>
        </div>
    );
};

export default Layout;
