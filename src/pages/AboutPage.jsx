import React from 'react';
import { Mail, MapPin, Linkedin, Github, Code, Award, Briefcase, GraduationCap, Lightbulb } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

const AboutPage = () => {
    const { t, lang } = useLang();
    return (
        <div id="about" className="min-h-screen py-20 pt-32 px-4">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                <div className="text-center mb-16" data-animate="fade-up">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                            {t.about.sectionTitle}
                        </span>
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4" />
                    <p className="text-lg sm:text-xl text-gray-400">{t.about.sectionSubtitle}</p>
                </div>

                <div className="space-y-8">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        <div className="flex items-center justify-center" data-animate="fade-left">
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
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col justify-center" data-animate="fade-right">
                            <h2 className="text-3xl font-bold text-white mb-2">Burhan Sancaklı</h2>
                            <p className="text-xl text-blue-400 mb-4">Senior Full-Stack Software Engineer</p>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                Senior Full-Stack Software Engineer with almost 5 years of professional experience in frontend development, backend systems, data engineering, ETL pipelines, and large-scale web scraping solutions.
                            </p>
                            <p className="text-gray-300 leading-relaxed">
                                I build scalable systems for e-commerce analytics, AI-assisted automation, and enterprise reporting applications with a strong focus on performance, maintainability, and team collaboration.
                            </p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6 stagger-2" data-animate="fade-up">
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-3">
                                <Briefcase size={24} className="text-blue-400" />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1">5+</div>
                            <div className="text-sm text-gray-400">{t.about.yearsExp}</div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                                <Award size={24} className="text-purple-400" />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1">10+</div>
                            <div className="text-sm text-gray-400">{t.about.featuredProjects}</div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-3">
                                <Code size={24} className="text-green-400" />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1">8</div>
                            <div className="text-sm text-gray-400">{t.about.coreTech}</div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-3">
                                <GraduationCap size={24} className="text-orange-400" />
                            </div>
                            <div className="text-3xl font-bold text-white mb-1">3</div>
                            <div className="text-sm text-gray-400">{t.about.academicPrograms}</div>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 stagger-3" data-animate="fade-up">
                        <h3 className="text-2xl font-bold text-white mb-6">{t.about.whatIDo}</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                                        <Code size={20} className="text-blue-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-white mb-1">{t.about.systemDev}</h4>
                                        <p className="text-gray-400 text-sm">
                                            {t.about.systemDevText}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                                        <Award size={20} className="text-purple-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-white mb-1">{t.about.webScraping}</h4>
                                        <p className="text-gray-400 text-sm">
                                            {t.about.webScrapingText}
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
                                        <h4 className="text-lg font-semibold text-white mb-1">{t.about.dataEng}</h4>
                                        <p className="text-gray-400 text-sm">
                                            {t.about.dataEngText}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                                        <Briefcase size={20} className="text-orange-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-white mb-1">{t.about.aiAutomation}</h4>
                                        <p className="text-gray-400 text-sm">
                                            {t.about.aiAutomationText}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 stagger-4" data-animate="fade-up">
                        <h3 className="text-2xl font-bold text-white mb-6">{t.about.letsConnect}</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Mail size={20} className="text-blue-400" />
                                    <div>
                                        <p className="text-xs text-gray-400">{lang === "de" ? "E-Mail" : "Email"}</p>
                                        <a href="mailto:burhan.sancakli@gmail.com" className="text-white hover:text-blue-400 transition-colors">
                                            burhan.sancakli@gmail.com
                                        </a>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <MapPin size={20} className="text-purple-400" />
                                    <div>
                                        <p className="text-xs text-gray-400">{lang === "de" ? "Standort" : "Location"}</p>
                                        <p className="text-white">Rostock</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Linkedin size={20} className="text-blue-400" />
                                    <div>
                                        <p className="text-xs text-gray-400">LinkedIn</p>
                                        <a href="https://linkedin.com/in/burhansancakli" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400 transition-colors">
                                            linkedin.com/in/burhansancakli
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
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
