import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

const HomePage = () => {
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    const roles = [
        'Senior Full-Stack Software Engineer',
        'Data Engineering Specialist',
        'AI-assisted Automation Architect',
    ];

    useEffect(() => {
        const currentRole = roles[currentRoleIndex];
        const typingSpeed = isDeleting ? 40 : 100;
        const pauseTime = isDeleting ? 500 : 2200;

        if (!isDeleting && displayedText === currentRole) {
            const pause = setTimeout(() => setIsDeleting(true), pauseTime);
            return () => clearTimeout(pause);
        }

        if (isDeleting && displayedText === '') {
            setIsDeleting(false);
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
            return;
        }

        const timeout = setTimeout(() => {
            setDisplayedText(
                isDeleting
                    ? currentRole.substring(0, displayedText.length - 1)
                    : currentRole.substring(0, displayedText.length + 1)
            );
        }, typingSpeed);

        return () => clearTimeout(timeout);
    }, [displayedText, isDeleting, currentRoleIndex]);

    return (
        <div id="home" className="flex items-center justify-center pt-24 px-4" style={{ minHeight: 'calc(100vh - 70px)' }}>
            <div className="container mx-auto max-w-6xl px-4 sm:px-6">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6 relative z-10"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                                Hi, I'm{' '}
                                <span className="text-gradient-animated whitespace-nowrap">
                                    Burhan Sancaklı
                                </span>
                            </h1>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="h-12 flex items-center"
                        >
                            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-300">
                                {displayedText}
                                <motion.span
                                    className="text-blue-400"
                                    animate={{ opacity: [1, 0, 1] }}
                                    transition={{ duration: 0.8, repeat: Infinity }}
                                >
                                    |
                                </motion.span>
                            </h2>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="text-lg md:text-xl text-gray-400 italic leading-relaxed max-w-xl border-l-4 border-blue-400 pl-4"
                        >
                            Senior engineer with nearly 5 years building enterprise-grade systems, e-commerce analytics platforms, ETL pipelines, and AI-assisted automation solutions.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="flex gap-4 pt-4"
                        >
                            {[
                                { icon: Github, href: 'https://github.com/burhansancakli/', label: 'GitHub' },
                                { icon: Linkedin, href: 'https://www.linkedin.com/in/burhan-sancakli/', label: 'LinkedIn' },
                                { icon: Mail, href: 'mailto:burhan.sancakli@gmail.com', label: 'Email' },
                            ].map((social, index) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group relative overflow-hidden"
                                    aria-label={social.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.9 + index * 0.1 }}
                                    whileHover={{ scale: 1.1, y: -5 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <social.icon size={20} className="text-gray-300 relative z-10 group-hover:text-white transition-colors" />
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                        initial={{ scale: 0 }}
                                        whileHover={{ scale: 1 }}
                                    />
                                </motion.a>
                            ))}
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="flex justify-center lg:justify-end relative"
                    >
                        <div className="relative">
                            <motion.div
                                className="hidden sm:block absolute -top-10 -left-10 w-20 h-20 rounded-full bg-blue-500/20 backdrop-blur-sm border border-blue-500/30"
                                animate={{ y: [0, -20, 0], rotate: [0, 180, 360] }}
                                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                            />
                            <motion.div
                                className="hidden sm:block absolute -bottom-10 -right-10 w-16 h-16 rounded-lg bg-purple-500/20 backdrop-blur-sm border border-purple-500/30"
                                animate={{ y: [0, 20, 0], rotate: [0, -180, -360] }}
                                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                            />
                            <motion.div
                                className="hidden lg:block absolute top-1/2 -right-16 w-12 h-12 rounded-full bg-pink-500/20 backdrop-blur-sm border border-pink-500/30"
                                animate={{ x: [0, 20, 0], scale: [1, 1.2, 1] }}
                                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            />

                            <motion.div
                                className="w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-blue-500/30 shadow-2xl relative"
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                            >
                                <img
                                    src="/profile.jpg"
                                    alt="Burhan Sancaklı"
                                    className="w-full h-full object-cover"
                                />
                                <motion.div
                                    className="absolute inset-0 rounded-full"
                                    style={{
                                        boxShadow: '0 0 60px rgba(59, 130, 246, 0.4), 0 0 100px rgba(168, 85, 247, 0.3)',
                                    }}
                                    animate={{
                                        boxShadow: [
                                            '0 0 60px rgba(59, 130, 246, 0.4), 0 0 100px rgba(168, 85, 247, 0.3)',
                                            '0 0 80px rgba(59, 130, 246, 0.6), 0 0 120px rgba(168, 85, 247, 0.5)',
                                            '0 0 60px rgba(59, 130, 246, 0.4), 0 0 100px rgba(168, 85, 247, 0.3)',
                                        ],
                                    }}
                                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                                />
                            </motion.div>
                            <motion.div
                                className="absolute inset-0 rounded-full border-2 border-blue-400/20"
                                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
