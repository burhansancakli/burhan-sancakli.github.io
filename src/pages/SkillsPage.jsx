import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SkillsPage = () => {
    const [activeFilter, setActiveFilter] = useState('All Skills');

    const skillsData = [
        { name: 'C#', category: 'Programming & Frameworks', icon: '💠' },
        { name: '.NET', category: 'Programming & Frameworks', icon: '⚙️' },
        { name: 'Python', category: 'Programming & Frameworks', icon: '🐍' },
        { name: 'Django', category: 'Programming & Frameworks', icon: '🌿' },
        { name: 'React.js', category: 'Programming & Frameworks', icon: '⚛️' },
        { name: 'Next.js', category: 'Programming & Frameworks', icon: '⏭️' },
        { name: 'Angular', category: 'Programming & Frameworks', icon: '🅰️' },
        { name: 'PHP', category: 'Programming & Frameworks', icon: '🐘' },
        { name: 'Laravel', category: 'Programming & Frameworks', icon: '🌐' },

        { name: 'MSSQL', category: 'Database & Data', icon: '🗄️' },
        { name: 'SSMS', category: 'Database & Data', icon: '🧾' },
        { name: 'ETL', category: 'Database & Data', icon: '🔄' },
        { name: 'SSIS', category: 'Database & Data', icon: '📦' },
        { name: 'DAX', category: 'Database & Data', icon: '📈' },
        { name: 'SSAS', category: 'Database & Data', icon: '📊' },
        { name: 'Oracle APEX', category: 'Database & Data', icon: '🧩' },
        { name: 'SQL Server', category: 'Database & Data', icon: '🛢️' },
        { name: 'Entity Framework', category: 'Database & Data', icon: '🔗' },

        { name: 'Web Scraping', category: 'Analytics & Automation', icon: '🕸️' },
        { name: 'REST APIs', category: 'Analytics & Automation', icon: '🔌' },
        { name: 'JWT Authentication', category: 'Analytics & Automation', icon: '🔐' },
        { name: 'Proxy Infrastructure', category: 'Analytics & Automation', icon: '🛡️' },
        { name: 'Polly', category: 'Analytics & Automation', icon: '🛠️' },
        { name: 'Hangfire', category: 'Analytics & Automation', icon: '⏱️' },
        { name: 'Docker', category: 'Analytics & Automation', icon: '🐳' },
        { name: 'GitHub Actions', category: 'Analytics & Automation', icon: '🚀' },

        { name: 'Pandas', category: 'Tools & Practices', icon: '🐼' },
        { name: 'SQLAlchemy', category: 'Tools & Practices', icon: '🧠' },
        { name: 'pyodbc', category: 'Tools & Practices', icon: '🔧' },
        { name: 'Selenium', category: 'Tools & Practices', icon: '🤖' },
        { name: 'Playwright', category: 'Tools & Practices', icon: '🎭' },
        { name: 'OLAP Cubes', category: 'Tools & Practices', icon: '🧮' },
        { name: 'SSAS', category: 'Tools & Practices', icon: '📐' },
        { name: 'Agile / Scrum', category: 'Tools & Practices', icon: '🌀' },
        { name: 'Unit Testing', category: 'Tools & Practices', icon: '✅' },
    ];

    const categories = ['All Skills', 'Programming & Frameworks', 'Database & Data', 'Analytics & Automation', 'Tools & Practices'];

    const filteredSkills = activeFilter === 'All Skills'
        ? skillsData
        : skillsData.filter(skill => skill.category === activeFilter);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
            },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
    };

    return (
        <div id="skills" className="min-h-screen py-20 pt-32 px-4">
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
                            Skills & Technologies
                        </span>
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4" />
                    <p className="text-base sm:text-lg text-gray-400 max-w-4xl mx-auto leading-relaxed px-4">
                        Core expertise in full-stack development, data engineering, enterprise automation, and e-commerce analytics.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 px-4"
                >
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveFilter(category)}
                            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm sm:text-base font-medium transition-all ${activeFilter === category
                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                                : 'bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 hover:border-blue-500/50'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                    key={activeFilter}
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
                >
                    {filteredSkills.map((skill, index) => (
                        <motion.div
                            key={`${skill.name}-${index}`}
                            variants={item}
                            whileHover={{
                                scale: 1.08,
                                y: -8,
                                rotateY: 5,
                                rotateX: 5,
                            }}
                            className="premium-card p-6 text-center cursor-default group relative overflow-hidden"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <motion.div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{
                                    background: 'radial-gradient(circle at center, rgba(96, 165, 250, 0.1) 0%, transparent 70%)',
                                }}
                            />
                            <motion.div
                                className="text-5xl mb-3 relative z-10"
                                whileHover={{
                                    scale: 1.2,
                                    rotate: [0, -10, 10, -10, 0],
                                }}
                                transition={{ duration: 0.5 }}
                            >
                                {skill.icon}
                            </motion.div>
                            <h3 className="text-sm font-semibold text-white relative z-10 group-hover:text-blue-300 transition-colors">
                                {skill.name}
                            </h3>
                            <motion.div
                                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                                style={{
                                    boxShadow: '0 0 20px rgba(96, 165, 250, 0.3), 0 0 40px rgba(96, 165, 250, 0.1)',
                                }}
                            />
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="mt-16 text-center"
                >
                    <motion.div
                        className="premium-card p-8 max-w-3xl mx-auto relative overflow-hidden"
                        whileHover={{ scale: 1.02 }}
                    >
                        <motion.div
                            className="absolute inset-0 opacity-30"
                            style={{
                                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)',
                            }}
                            animate={{
                                backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
                            }}
                            transition={{ duration: 10, repeat: Infinity }}
                        />
                        <h3 className="text-2xl font-bold mb-4 text-gradient-animated relative z-10">Continuous Learning</h3>
                        <p className="text-gray-300 leading-relaxed relative z-10">
                            I stay current with modern frameworks, data tools, and architecture patterns to deliver dependable enterprise systems.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default SkillsPage;
