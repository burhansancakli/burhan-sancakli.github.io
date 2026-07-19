import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';

const ProjectsPage = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    const displayProjects = [
        {
            title: 'Datawarehouse Ingestion & Integration System',
            description: 'API-driven ingestion layer for an enterprise data warehouse, integrating multiple marketplace sources with scalable ETL pipelines.',
            about: 'Designed and built a resilient data integration system for marketplace APIs, ETL batch processing, and SQL Server ingestion to support enterprise analytics workloads.',
            keyFeatures: [
                'Marketplace integrations for Trendyol, Hepsiburada, Pazarama, Entegra',
                'Recurring background jobs with Hangfire and ASP.NET Core',
                'Retry policies and fault tolerance using Polly',
                'High-throughput Python ETL pipelines with pandas and SQLAlchemy',
                'Optimized SQL Server ingestion with bulk extensions and natural composite keys',
            ],
            technologies: ['C#', '.NET', 'Python', 'SQL Server', 'Hangfire', 'Polly'],
            tags: ['Data Engineering', 'ETL', 'ASP.NET Core'],
            image: '/profile.jpg',
            link: '#',
            github: '#',
        },
        {
            title: 'Commersee',
            description: 'Enterprise e-commerce analytics platform delivering interactive reporting and data-driven insights for market-leading brands.',
            about: 'Built a data-intensive analytics product supporting scraping, ETL, backend migration, and modern React/Next.js frontend architecture for enterprise clients.',
            keyFeatures: [
                'Marketplace scraping infrastructure for Amazon, Trendyol, Hepsiburada, Getir, and more',
                'Django and .NET backend migration with scalable API services',
                'Redux Toolkit state management and responsive frontend design',
                'Integration of OLAP, SSAS, and SSIS analytics workflows',
                'Automated testing with xUnit, Unittest, and Selenium',
            ],
            technologies: ['Django', '.NET', 'React', 'Redux', 'SSAS', 'Selenium'],
            tags: ['Analytics', 'Web Scraping', 'Enterprise'],
            image: '/profile.jpg',
            link: 'https://commersee.com/',
            github: '#',
        },
        {
            title: 'Ranswer (Engage360)',
            description: 'AI-powered customer engagement platform with marketplace integration and RAG-enabled answer generation.',
            about: 'Developed backend infrastructure for an AI-driven Q&A automation platform, including marketplace sync, vector search, and moderation workflows.',
            keyFeatures: [
                'Marketplace API integrations for Trendyol, Hepsiburada, Pazarama',
                'Retrieval-augmented generation for contextual AI responses',
                'Hybrid cloud/local LLM support with GPT-4o-mini and Phi-4',
                'Human-in-the-loop approval workflow for customer agents',
                'Large-scale batch embedding synchronization with EFCore.BulkExtensions',
            ],
            technologies: ['C#', '.NET 8', 'Entity Framework Core', 'OpenAI', 'Vector Search'],
            tags: ['AI', 'RAG', 'Customer Support'],
            image: '/profile.jpg',
            link: '#',
            github: '#',
        },
        {
            title: 'IRIS — Warehouse & E-Commerce Operations',
            description: 'Warehouse operations platform optimized for order intake, packing, printing, handheld terminal workflows, and inventory control.',
            about: 'Modernized a legacy warehouse platform, stabilized backend workflows, improved UI usability, and extended fulfillment and printing processes for daily operations.',
            keyFeatures: [
                'Order intake and task assignment for handheld terminals',
                'Invoice, batch handling, and printing workflow automation',
                'Barcode and waybill consistency fixes across SQL Server APIs',
                'Angular frontend improvements for filtering and status visibility',
                'Android WebView app for warehouse tablet deployment',
            ],
            technologies: ['Angular', 'SQL Server', 'PHP', 'Java', 'Android'],
            tags: ['Logistics', 'Warehouse', 'Operations'],
            image: '/profile.jpg',
            link: '#',
            github: '#',
        },
        {
            title: 'GS1 Certification Manager',
            description: 'Award-winning Oracle APEX certification management system developed during Erasmus+ studies.',
            about: 'Created a multi-role certified application with multi-language support and relational architecture, selected as the top student project and presented to GS1 Slovenija.',
            keyFeatures: [
                'Relational database design with multi-role authorization',
                'English, Turkish, and Slovenian multi-language support',
                'Top project selected for GS1 Slovenija presentation',
                'Oracle APEX implementation for enterprise certification workflows',
            ],
            technologies: ['Oracle APEX', 'Oracle Database'],
            tags: ['Academic', 'Database', 'Enterprise'],
            image: '/profile.jpg',
            link: 'https://github.com/burhansancakli/GS1CertificationManager',
            github: 'https://github.com/burhansancakli/GS1CertificationManager',
        },
        {
            title: 'Getir Warehouse Scraper',
            description: 'Reverse-engineered mobile APIs to collect warehouse data for a large consumer delivery platform in Turkey.',
            about: 'Built a robust scraper using mobile API analysis and automation techniques to gather warehouse inventory and log data from Getir operations.',
            keyFeatures: [
                'Mobile API reverse engineering for Getir',
                'Warehouse data collection at scale',
                'Automation for performance and reliability',
                'Support for Turkish marketplace analytics',
            ],
            technologies: ['Python', 'API Reverse Engineering', 'Web Scraping'],
            tags: ['Scraping', 'Automation', 'Marketplace'],
            image: '/profile.jpg',
            link: 'https://github.com/burhansancakli/getir-warehouse-scraper.git',
            github: 'https://github.com/burhansancakli/getir-warehouse-scraper.git',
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
        <div id="projects" className="min-h-screen py-20 pt-32 px-4">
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
                            Featured Projects
                        </span>
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4" />
                    <p className="text-lg sm:text-xl text-gray-400">Enterprise-grade systems, analytics platforms, and research-driven engineering work.</p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
                >
                    {displayProjects.map((project, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            whileHover={{
                                y: -12,
                                rotateY: 3,
                                rotateX: 3,
                            }}
                            onPointerDown={() => setSelectedProject(project)}
                            onClick={() => setSelectedProject(project)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    setSelectedProject(project);
                                }
                            }}
                            role="button"
                            tabIndex={0}
                            className="premium-card overflow-hidden group cursor-pointer relative focus:outline-none"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <div className="w-full h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 overflow-hidden relative flex items-center justify-center text-white text-lg font-semibold">
                                <img
                                    src={project.image || '/profile.jpg'}
                                    alt={project.title}
                                    className="w-full h-full object-cover absolute inset-0 opacity-30"
                                />
                                <span className="relative z-10">{project.title}</span>
                            </div>

                            <div className="p-6 relative z-10">
                                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-gradient-animated transition-all duration-300">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 mb-4 text-sm leading-relaxed line-clamp-2">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag, i) => (
                                        <motion.span
                                            key={i}
                                            className="text-xs px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20"
                                            whileHover={{
                                                scale: 1.1,
                                                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                                                borderColor: 'rgba(59, 130, 246, 0.4)',
                                            }}
                                        >
                                            {tag}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>
                            <motion.div
                                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                                style={{
                                    boxShadow: '0 0 30px rgba(96, 165, 250, 0.3), 0 0 60px rgba(168, 85, 247, 0.2)',
                                }}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[10000] flex items-center justify-center p-4 sm:p-6"
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-gradient-to-br from-gray-900 to-slate-900 border border-white/20 rounded-2xl max-w-3xl w-full max-h-[80vh] sm:max-h-[75vh] overflow-y-auto"
                        >
                            <div className="relative h-56 overflow-hidden rounded-t-2xl">
                                <img
                                    src={selectedProject.image || '/profile.jpg'}
                                    alt={selectedProject.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-4 sm:p-6">
                                <h2 className="text-3xl font-bold mb-4 text-white">{selectedProject.title}</h2>
                                <div className="mb-5">
                                    <h3 className="text-lg font-semibold text-blue-400 mb-2">About Project</h3>
                                    <p className="text-gray-300 leading-relaxed text-sm">{selectedProject.about}</p>
                                </div>
                                <div className="mb-5">
                                    <h3 className="text-lg font-semibold text-blue-400 mb-2">Key Features</h3>
                                    <ul className="space-y-1.5">
                                        {selectedProject.keyFeatures.map((feature, index) => (
                                            <li key={index} className="flex items-start text-gray-300 text-sm">
                                                <span className="text-blue-400 mr-2">•</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="mb-5">
                                    <h3 className="text-lg font-semibold text-blue-400 mb-2">Technologies Used</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.technologies.map((tech, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-300 border border-blue-500/30 text-xs font-medium"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex gap-3 pt-4 border-t border-white/10">
                                    <a
                                        href={selectedProject.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors text-sm"
                                    >
                                        <ExternalLink size={16} />
                                        Live Demo
                                    </a>
                                    <a
                                        href={selectedProject.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 px-5 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors text-sm"
                                    >
                                        <Github size={16} />
                                        View Code
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProjectsPage;
