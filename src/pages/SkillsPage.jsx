import React, { useState } from 'react';
import {
    Code, Settings, Leaf, Atom, SkipForward,
    Database, FileText, RefreshCw, Package, TrendingUp, BarChart3,
    Puzzle, HardDrive, Link, Globe, Plug, Shield, ShieldCheck,
    Wrench, Timer, Container, Rocket,
    Bot, Theater, Calculator, Ruler, Zap, CheckCircle,
} from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

const skillsData = [
    { name: 'C#', category: 'Programming & Frameworks', icon: Code },
    { name: '.NET', category: 'Programming & Frameworks', icon: Settings },
    { name: 'Python', category: 'Programming & Frameworks', icon: Code },
    { name: 'Django', category: 'Programming & Frameworks', icon: Leaf },
    { name: 'React.js', category: 'Programming & Frameworks', icon: Atom },
    { name: 'Next.js', category: 'Programming & Frameworks', icon: SkipForward },
    { name: 'Angular', category: 'Programming & Frameworks', icon: Code },
    { name: 'PHP', category: 'Programming & Frameworks', icon: Code },
    { name: 'Laravel', category: 'Programming & Frameworks', icon: Globe },

    { name: 'MSSQL', category: 'Database & Data', icon: Database },
    { name: 'SSMS', category: 'Database & Data', icon: FileText },
    { name: 'ETL', category: 'Database & Data', icon: RefreshCw },
    { name: 'SSIS', category: 'Database & Data', icon: Package },
    { name: 'DAX', category: 'Database & Data', icon: TrendingUp },
    { name: 'SSAS', category: 'Database & Data', icon: BarChart3 },
    { name: 'Oracle APEX', category: 'Database & Data', icon: Puzzle },
    { name: 'SQL Server', category: 'Database & Data', icon: HardDrive },
    { name: 'Entity Framework', category: 'Database & Data', icon: Link },

    { name: 'Web Scraping', category: 'Analytics & Automation', icon: Globe },
    { name: 'REST APIs', category: 'Analytics & Automation', icon: Plug },
    { name: 'JWT Authentication', category: 'Analytics & Automation', icon: Shield },
    { name: 'Proxy Infrastructure', category: 'Analytics & Automation', icon: ShieldCheck },
    { name: 'Polly', category: 'Analytics & Automation', icon: Wrench },
    { name: 'Hangfire', category: 'Analytics & Automation', icon: Timer },
    { name: 'Docker', category: 'Analytics & Automation', icon: Container },
    { name: 'GitHub Actions', category: 'Analytics & Automation', icon: Rocket },

    { name: 'Pandas', category: 'Tools & Practices', icon: BarChart3 },
    { name: 'SQLAlchemy', category: 'Tools & Practices', icon: Database },
    { name: 'pyodbc', category: 'Tools & Practices', icon: Plug },
    { name: 'Selenium', category: 'Tools & Practices', icon: Bot },
    { name: 'Playwright', category: 'Tools & Practices', icon: Theater },
    { name: 'OLAP Cubes', category: 'Tools & Practices', icon: Calculator },
    { name: 'SSAS', category: 'Tools & Practices', icon: Ruler },
    { name: 'Agile / Scrum', category: 'Tools & Practices', icon: Zap },
    { name: 'Unit Testing', category: 'Tools & Practices', icon: CheckCircle },
];

const categoryKeys = ['All Skills', 'Programming & Frameworks', 'Database & Data', 'Analytics & Automation', 'Tools & Practices'];

const SkillsPage = () => {
    const { t } = useLang();
    const [activeFilter, setActiveFilter] = useState('All Skills');

    const categoryLabels = {
        'All Skills': t.skills.allSkills,
        'Programming & Frameworks': 'Programming & Frameworks',
        'Database & Data': 'Database & Data',
        'Analytics & Automation': 'Analytics & Automation',
        'Tools & Practices': 'Tools & Practices',
    };

    const filteredSkills = activeFilter === 'All Skills'
        ? skillsData
        : skillsData.filter(skill => skill.category === activeFilter);

    return (
        <div id="skills" className="min-h-screen py-20 pt-32 px-4">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                {/* Header */}
                <div className="text-center mb-16" data-animate="fade-up">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                            {t.skills.sectionTitle}
                        </span>
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4" />
                    <p className="text-base sm:text-lg text-gray-400 max-w-4xl mx-auto leading-relaxed px-4">
                        {t.skills.sectionSubtitle}
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 px-4">
                    {categoryKeys.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveFilter(category)}
                            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm sm:text-base font-medium transition-all duration-200 ${
                                activeFilter === category
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                                    : 'bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 hover:border-blue-500/50'
                            }`}
                        >
                            {categoryLabels[category]}
                        </button>
                    ))}
                </div>

                {/* Skills Grid — pure CSS, no framer-motion */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {filteredSkills.map((skill) => {
                        const Icon = skill.icon;
                        return (
                            <div
                                key={skill.name}
                                className="skill-card group"
                            >
                                <div className="skill-card-icon">
                                    <Icon size={36} />
                                </div>
                                <h3 className="text-sm font-semibold text-white relative z-10 group-hover:text-blue-300 transition-colors duration-200">
                                    {skill.name}
                                </h3>
                                <div className="skill-card-glow" />
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 text-center" data-animate="fade-up" style={{ animationDelay: '0.2s' }}>
                    <div className="cta-card p-8 max-w-3xl mx-auto relative overflow-hidden">
                        <div className="cta-card-bg" />
                        <h3 className="text-2xl font-bold mb-4 text-gradient-animated relative z-10">{t.skills.continuousLearning}</h3>
                        <p className="text-gray-300 leading-relaxed relative z-10">
                            {t.skills.continuousLearningText}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SkillsPage;
