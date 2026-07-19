import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, Award, TrendingUp, Code, Calendar, Target, Zap, BookOpen } from 'lucide-react';

const CertificatesPage = () => {
    const [selectedCert, setSelectedCert] = useState(null);

    const certificates = [
        {
            title: 'INFOSEK ONLINE 2023',
            issuer: 'INFOSEK',
            date: '2023',
            description: 'Attended one of Slovenia’s largest cybersecurity conferences during the Erasmus+ exchange program.',
            fullDescription: 'Participated in cybersecurity sessions, workshops, and networking events to strengthen security awareness and engineering best practices.',
            skills: ['Cybersecurity', 'Threat Intelligence', 'Security Awareness'],
            image: '/profile.jpg',
            credentialUrl: '#',
        },
        {
            title: 'Fortinet Security Day Istanbul',
            issuer: 'Fortinet',
            date: 'October 2025',
            description: 'Joined industry sessions on security architecture and modern endpoint protection.',
            fullDescription: 'Learned about enterprise network security, threat detection, and best practices for secure system design in cloud-connected applications.',
            skills: ['Network Security', 'Endpoint Protection', 'Risk Management'],
            image: '/profile.jpg',
            credentialUrl: '#',
        },
        {
            title: 'Google Cloud Day Istanbul',
            issuer: 'Google Cloud',
            date: 'November 2025',
            description: 'Attended cloud infrastructure and data platform sessions to stay current with modern deployment patterns.',
            fullDescription: 'Explored scalable cloud architecture, serverless engineering, and data platform optimization for modern application delivery.',
            skills: ['Cloud Architecture', 'Serverless', 'Data Platforms'],
            image: '/profile.jpg',
            credentialUrl: '#',
        },
        {
            title: 'Amazon Community Day Turkey',
            issuer: 'Amazon',
            date: 'May 2024',
            description: 'Participated in developer community events focused on cloud, automation, and e-commerce technologies.',
            fullDescription: 'Built knowledge in AWS services, e-commerce ecosystems, and automation tooling for modern web platforms.',
            skills: ['Cloud Services', 'E-Commerce', 'Automation'],
            image: '/profile.jpg',
            credentialUrl: '#',
        },
        {
            title: 'TÜBİTAK SME R&D Startup Support',
            issuer: 'TÜBİTAK',
            date: '2026',
            description: 'Supported the development of an AI-driven customer engagement platform through national startup funding.',
            fullDescription: 'Helped design and build enterprise-grade AI and automation workflows as part of a TÜBİTAK-funded startup initiative.',
            skills: ['AI', 'Startup Funding', 'Enterprise Development'],
            image: '/profile.jpg',
            credentialUrl: '#',
        },
        {
            title: 'GS1 Certification Manager Project',
            issuer: 'University of Maribor',
            date: '2023',
            description: 'Created a top student project presented officially to GS1 Slovenija.',
            fullDescription: 'Developed a certification manager application in Oracle APEX and delivered it as the best project among student groups.',
            skills: ['Oracle APEX', 'Project Leadership', 'Multi-Language Support'],
            image: '/profile.jpg',
            credentialUrl: 'https://github.com/burhansancakli/GS1CertificationManager',
        },
    ];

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
        <div id="certificates" className="min-h-screen py-20 pt-32 px-4">
            <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                            Achievements & Events
                        </span>
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4" />
                    <p className="text-lg sm:text-xl text-gray-400 px-4">Highlights from conferences, funded projects, and academic recognition.</p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
                >
                    {certificates.map((cert, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            onClick={() => setSelectedCert(cert)}
                            className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 group flex flex-col transform hover:-translate-y-2 cursor-pointer"
                        >
                            <div className="relative h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 overflow-hidden">
                                <img
                                    src={cert.image}
                                    alt={cert.title}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors duration-300">
                                    {cert.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-grow line-clamp-3">
                                    {cert.description}
                                </p>
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="text-blue-400 font-medium">{cert.issuer}</span>
                                    <span className="text-gray-500">•</span>
                                    <span className="text-gray-400">{cert.date}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-16"
                >
                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                                <Award size={24} className="text-blue-400" />
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-white">6</div>
                                <div className="text-sm text-gray-400">Events & Highlights</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center">
                                <TrendingUp size={24} className="text-purple-400" />
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-white">2026</div>
                                <div className="text-sm text-gray-400">Latest Funded Project</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-green-500/50 transition-all duration-300">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
                                <Code size={24} className="text-green-400" />
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-white">3</div>
                                <div className="text-sm text-gray-400">Academic Programs</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-orange-500/50 transition-all duration-300">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                                <Calendar size={24} className="text-orange-400" />
                            </div>
                            <div>
                                <div className="text-lg font-bold text-white">2023–2026</div>
                                <div className="text-sm text-gray-400">Highlighted Journey</div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <AnimatePresence>
                    {selectedCert && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 sm:p-6 pt-20 sm:pt-24"
                            onClick={() => setSelectedCert(null)}
                        >
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                onClick={(e) => e.stopPropagation()}
                                className="bg-gradient-to-br from-gray-900 to-slate-900 border border-white/20 rounded-2xl max-w-3xl w-full max-h-[80vh] sm:max-h-[75vh] overflow-y-auto"
                            >
                                <div className="relative h-64 overflow-hidden rounded-t-2xl">
                                    <img
                                        src={selectedCert.image}
                                        alt={selectedCert.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
                                    <button
                                        onClick={() => setSelectedCert(null)}
                                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="p-4 sm:p-6">
                                    <h2 className="text-3xl font-bold mb-2 text-white">{selectedCert.title}</h2>
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="text-blue-400 font-medium text-lg">{selectedCert.issuer}</span>
                                        <span className="text-gray-500">•</span>
                                        <span className="text-gray-400">{selectedCert.date}</span>
                                    </div>
                                    <div className="mb-5">
                                        <h3 className="text-lg font-semibold text-blue-400 mb-2">About</h3>
                                        <p className="text-gray-300 leading-relaxed text-sm">{selectedCert.fullDescription}</p>
                                    </div>
                                    <div className="mb-5">
                                        <h3 className="text-lg font-semibold text-blue-400 mb-2">Skills Gained</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedCert.skills.map((skill, index) => (
                                                <span
                                                    key={index}
                                                    className="px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/30 text-xs font-medium"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-white/10">
                                        <a
                                            href={selectedCert.credentialUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors text-sm"
                                        >
                                            <ExternalLink size={16} />
                                            Verify Achievement
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="mt-16"
                >
                    <div className="relative bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 border border-white/20 rounded-2xl p-8 overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
                        <div className="relative z-10">
                            <div className="text-center mb-8">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mb-4">
                                    <Target size={32} className="text-white" />
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-3">Continuous Professional Growth</h3>
                                <p className="text-gray-300 leading-relaxed max-w-2xl mx-auto">
                                    I keep learning and applying emerging technologies across enterprise systems, data engineering, and AI-powered automation.
                                </p>
                            </div>
                            <div className="grid md:grid-cols-3 gap-6 mt-8">
                                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                                    <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-4">
                                        <BookOpen size={24} className="text-blue-400" />
                                    </div>
                                    <h4 className="text-lg font-semibold text-white mb-2">Always Learning</h4>
                                    <p className="text-gray-400 text-sm">Continuously exploring new technologies, frameworks, and architecture patterns.</p>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                                    <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
                                        <Award size={24} className="text-purple-400" />
                                    </div>
                                    <h4 className="text-lg font-semibold text-white mb-2">Industry Standards</h4>
                                    <p className="text-gray-400 text-sm">Maintaining high engineering and quality standards across every project.</p>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                                    <div className="w-12 h-12 rounded-full bg-pink-500/20 flex items-center justify-center mb-4">
                                        <Zap size={24} className="text-pink-400" />
                                    </div>
                                    <h4 className="text-lg font-semibold text-white mb-2">Impactful Delivery</h4>
                                    <p className="text-gray-400 text-sm">Delivering solutions that improve business performance, stability, and scale.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default CertificatesPage;
