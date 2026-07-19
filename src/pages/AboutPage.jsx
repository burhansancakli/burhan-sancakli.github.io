import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Linkedin, Github, Code, Award, Briefcase, GraduationCap, Lightbulb } from 'lucide-react';

const AboutPage = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
    };

    return (
        <div id="about" className="min-h-screen py-20 pt-32 px-4">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                            About Me
                        </span>
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4" />
                    <p className="text-lg sm:text-xl text-gray-400">Senior engineer delivering scalable, enterprise-grade solutions.</p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.15 }}
                    className="space-y-8"
                >
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        <motion.div variants={item} className="flex items-center justify-center">
                            <div className="relative group">
                                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-2xl opacity-60 group-hover:opacity-90 transition duration-500"></div>
                                <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-88 lg:h-88 rounded-full overflow-hidden">
                                    <img
                                        src="/profile.jpg"
                                        alt="Burhan Sancaklı"
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="hidden sm:block absolute -inset-8 border-2 border-blue-500/20 rounded-full animate-pulse"></div>
                                <div className="hidden md:block absolute -inset-14 border border-purple-500/10 rounded-full"></div>
                            </div>
                        </motion.div>

                        <motion.div variants={item} className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col justify-center">
                            <h2 className="text-3xl font-bold text-white mb-2">Burhan Sancaklı</h2>
                            <p className="text-xl text-blue-400 mb-4">Senior Full-Stack Software Engineer</p>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                Senior Full-Stack Software Engineer with almost 5 years of professional experience in frontend development, backend systems, data engineering, ETL pipelines, and large-scale web scraping solutions.
                            </p>
                            <p className="text-gray-300 leading-relaxed">
                                I build scalable systems for e-commerce analytics, AI-assisted automation, and enterprise reporting applications with a strong focus on performance, maintainability, and team collaboration.
                            </p>
                        </motion.div>
                    </div>

                    <motion.div variants={item} className="grid md:grid-cols-4 gap-6">
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-3">
                                <Briefcase size={24} className="text-blue-400" />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1">5+</div>
                            <div className="text-sm text-gray-400">Years Experience</div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                                <Award size={24} className="text-purple-400" />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1">10+</div>
                            <div className="text-sm text-gray-400">Featured Projects</div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-3">
                                <Code size={24} className="text-green-400" />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1">8</div>
                            <div className="text-sm text-gray-400">Core Technologies</div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-3">
                                <GraduationCap size={24} className="text-orange-400" />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1">3</div>
                            <div className="text-sm text-gray-400">Academic Programs</div>
                        </div>
                    </motion.div>

                    <motion.div variants={item} className="bg-white/5 border border-white/10 rounded-2xl p-8">
                        <h3 className="text-2xl font-bold text-white mb-6">What I Do</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                                        <Code size={20} className="text-blue-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-white mb-1">System Development</h4>
                                        <p className="text-gray-400 text-sm">
                                            Building scalable frontend and backend solutions with clean architecture and strong performance.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                                        <Award size={20} className="text-purple-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-white mb-1">Web Scraping</h4>
                                        <p className="text-gray-400 text-sm">
                                            Designing resilient scraping infrastructure for e-commerce marketplaces and large-scale data collection.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
                                        <Lightbulb size={20} className="text-green-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-white mb-1">Data Engineering</h4>
                                        <p className="text-gray-400 text-sm">
                                            Building ETL pipelines, data ingestion services, and analytics-ready data warehouses.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                                        <Briefcase size={20} className="text-orange-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-white mb-1">AI & Automation</h4>
                                        <p className="text-gray-400 text-sm">
                                            Creating AI-assisted customer engagement systems, RAG solutions, and automation workflows.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div variants={item} className="bg-white/5 border border-white/10 rounded-2xl p-8">
                        <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Mail size={20} className="text-blue-400" />
                                    <div>
                                        <p className="text-xs text-gray-400">Email</p>
                                        <a href="mailto:burhan.sancakli@gmail.com" className="text-white hover:text-blue-400 transition-colors">
                                            burhan.sancakli@gmail.com
                                        </a>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <MapPin size={20} className="text-purple-400" />
                                    <div>
                                        <p className="text-xs text-gray-400">Location</p>
                                        <p className="text-white">Rostock, Germany</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Linkedin size={20} className="text-blue-400" />
                                    <div>
                                        <p className="text-xs text-gray-400">LinkedIn</p>
                                        <a href="https://www.linkedin.com/in/burhan-sancakli/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-colors">
                                            linkedin.com/in/burhan-sancakli
                                        </a>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Github size={20} className="text-gray-300" />
                                    <div>
                                        <p className="text-xs text-gray-400">GitHub</p>
                                        <a href="https://github.com/burhansancakli/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-colors">
                                            github.com/burhansancakli
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default AboutPage;
