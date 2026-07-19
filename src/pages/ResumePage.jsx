import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, MapPin, Linkedin, Github, Briefcase, GraduationCap, Award, Code } from 'lucide-react';

const ResumePage = () => {
    const resumeData = {
        personal: {
            name: 'Burhan Sancaklı',
            title: 'Senior Full-Stack Software Engineer',
            email: 'burhan.sancakli@gmail.com',
            linkedin: 'https://www.linkedin.com/in/burhan-sancakli/',
            github: 'https://github.com/burhansancakli/',
            location: 'Rostock, Germany',
        },
        summary: 'Senior Full-Stack Software Engineer with almost 5 years of professional experience in frontend development, backend systems, data engineering, ETL pipelines, and large-scale web scraping solutions. Experienced in building scalable systems for enterprise e-commerce analytics, AI-assisted automation, and interactive reporting applications.',
        experience: [
            {
                title: 'Software Support Specialist / Full-Stack Engineer',
                company: 'Singularity Software Technologies',
                period: 'August 2021 – March 2026',
                location: 'Rostock, Germany',
                description: 'Started as Software Support Specialist and evolved into Full-Stack Engineering, contributing to enterprise-scale projects across analytics, scraping, backend migration, and AI-assisted platforms.',
                achievements: [
                    'Developed scalable frontend and backend systems for enterprise SaaS applications.',
                    'Built advanced web scraping infrastructure and data ingestion pipelines.',
                    'Designed ETL solutions and data processing workflows for marketplace analytics.',
                    'Implemented REST APIs, business logic, authentication, and authorization.',
                    'Optimized production deployment, performance, and automated testing with xUnit.',
                ],
            },
            {
                title: 'IT Support Specialist',
                company: 'Esfagrup',
                period: 'June 2021 – August 2021',
                location: 'Rostock, Germany',
                description: 'Part-time support role handling software and hardware operations while gaining hands-on experience in system maintenance and customer communication.',
                achievements: [
                    'Provided technical support for internal systems and end-user issues.',
                    'Performed hardware maintenance and software troubleshooting.',
                    'Assisted with deployment, configuration, and operational readiness.',
                ],
            },
            {
                title: 'Junior Software Developer (High School Internship)',
                company: 'Orgino Medya Tanıtım',
                period: 'July 2019 – September 2019',
                location: 'Istanbul, Turkey',
                description: 'Developed automation tools to migrate web pages for a government ministry using Python, Selenium, and web scraping techniques.',
                achievements: [
                    'Automated web page migration workflows for local government projects.',
                    'Implemented browser automation and data extraction using Selenium.',
                    'Delivered faster migration results and reduced manual effort.',
                ],
            },
        ],
        education: [
            {
                degree: 'M.Sc. Computer Science International',
                institution: 'University of Rostock',
                period: 'April 2026 – Present',
                location: 'Rostock, Germany',
                details: [
                    'Machine Learning Algorithms',
                    'Big Data Processing',
                    'Data Warehouse Systems',
                ],
            },
            {
                degree: 'B.Sc. Software Engineering (English)',
                institution: 'Nişantaşı University',
                period: '2020 – 2024',
                location: 'Istanbul, Turkey',
                details: [
                    'GPA: 3.32',
                    'Worked full-time while continuing formal education',
                    'Developed internal university platforms for the rectorate',
                ],
            },
            {
                degree: 'B.Sc. Computer Science (Double Major)',
                institution: 'Nişantaşı University',
                period: '2021 – 2025',
                location: 'Istanbul, Turkey',
                details: ['Double major coursework in Software Engineering and Computer Science'],
            },
            {
                degree: 'Erasmus+ Exchange Program',
                institution: 'University of Maribor',
                period: 'February 2023 – July 2023',
                location: 'Maribor, Slovenia',
                details: ['Implemented GS1 Certification Manager and presented to GS1 Slovenija'],
            },
        ],
        skills: {
            'Programming & Frameworks': ['C#', '.NET', 'Python', 'Django', 'PHP', 'Laravel', 'Next.js', 'React.js', 'Angular'],
            'Database & Data Technologies': ['MSSQL', 'SSMS', 'ETL', 'SSIS', 'DAX', 'SSAS', 'Oracle APEX', 'SQL Server', 'Entity Framework Core'],
            'Engineering & Automation': ['REST APIs', 'JWT Authentication', 'Web Scraping', 'Proxy Infrastructure', 'Polly', 'Hangfire', 'Docker', 'GitHub Actions'],
            'Analytics & BI': ['pandas', 'SQLAlchemy', 'pyodbc', 'Power BI', 'Tableau', 'OLAP', 'SSAS', 'Selenium', 'Playwright'],
            'Languages': ['English (Advanced, IELTS C1)', 'German (Intermediate, B2)', 'Turkish (Native)'],
        },
        certifications: [
            {
                name: 'TÜBİTAK SME R&D Startup Support Program',
                issuer: 'TÜBİTAK',
                date: '2026',
            },
            {
                name: 'GS1 Certification Manager Selected Project',
                issuer: 'University of Maribor',
                date: '2023',
            },
            {
                name: 'INFOSEK ONLINE 2023 Attendance',
                issuer: 'INFOSEK',
                date: '2023',
            },
        ],
        projects: [
            {
                name: 'Datawarehouse Ingestion & Integration System',
                tech: 'C#, ASP.NET Core, Python, SQL Server',
                description: 'Built the ingestion layer for a data warehouse integrating multiple marketplaces and APIs.',
            },
            {
                name: 'Commersee',
                tech: 'React.js, Next.js, Django, .NET, MSSQL',
                description: 'Enterprise analytics platform for e-commerce clients with scraping, ETL, and reporting solutions.',
            },
            {
                name: 'Ranswer (Engage360)',
                tech: 'ASP.NET Core, EF Core, OpenAI, Vector Search',
                description: 'AI-driven customer engagement platform with RAG, marketplace sync, and moderation workflows.',
            },
        ],
    };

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
        <div id="resume" className="min-h-screen py-20 pt-32 px-4">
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
                            Resume
                        </span>
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4" />
                    <p className="text-lg sm:text-xl text-gray-400 px-4">Professional Experience & Qualifications</p>
                </motion.div>

                <div className="space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.6 }}
                        className="bg-white/5 border border-white/10 rounded-2xl p-8"
                    >
                        <div className="max-w-3xl mx-auto">
                            <h2 className="text-4xl font-bold text-white mb-2">{resumeData.personal.name}</h2>
                            <p className="text-xl text-blue-400 mb-6">{resumeData.personal.title}</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
                                <a href={`mailto:${resumeData.personal.email}`} className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors">
                                    <Mail size={18} />
                                    <span className="text-sm">{resumeData.personal.email}</span>
                                </a>
                                <div className="flex items-center gap-2 text-gray-300">
                                    <MapPin size={18} />
                                    <span className="text-sm">{resumeData.personal.location}</span>
                                </div>
                                <a href={resumeData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors">
                                    <Linkedin size={18} />
                                    <span className="text-sm">LinkedIn Profile</span>
                                </a>
                                <a href={resumeData.personal.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors">
                                    <Github size={18} />
                                    <span className="text-sm">GitHub Profile</span>
                                </a>
                            </div>

                            <p className="text-gray-300 leading-relaxed">{resumeData.summary}</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.6 }}
                        className="bg-white/5 border border-white/10 rounded-2xl p-8"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                                <Briefcase size={20} className="text-blue-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Experience</h3>
                        </div>

                        {resumeData.experience.map((exp, index) => (
                            <div key={index} className="mb-6 last:mb-0">
                                <div className="mb-2">
                                    <h4 className="text-xl font-semibold text-white">{exp.title}</h4>
                                    <p className="text-blue-400">{exp.company}</p>
                                    <p className="text-gray-400 text-sm">{exp.period} | {exp.location}</p>
                                </div>
                                <p className="text-gray-300 mb-3">{exp.description}</p>
                                <ul className="space-y-2">
                                    {exp.achievements.map((achievement, i) => (
                                        <li key={i} className="flex items-start text-gray-300 text-sm">
                                            <span className="text-blue-400 mr-2">•</span>
                                            {achievement}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.6 }}
                        className="bg-white/5 border border-white/10 rounded-2xl p-8"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                                <GraduationCap size={20} className="text-purple-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Education</h3>
                        </div>

                        {resumeData.education.map((edu, index) => (
                            <div key={index} className="mb-4 last:mb-0">
                                <h4 className="text-xl font-semibold text-white">{edu.degree}</h4>
                                <p className="text-purple-400">{edu.institution}</p>
                                <p className="text-gray-400 text-sm">{edu.period}</p>
                                <p className="text-gray-400 text-sm">{edu.location}</p>
                                {edu.details && (
                                    <ul className="mt-3 text-gray-300 text-sm space-y-1">
                                        {edu.details.map((detail, i) => (
                                            <li key={i} className="flex items-start">
                                                <span className="text-blue-400 mr-2">•</span>
                                                {detail}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.6 }}
                        className="bg-white/5 border border-white/10 rounded-2xl p-8"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                <Code size={20} className="text-green-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Skills</h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {Object.entries(resumeData.skills).map(([category, skills], index) => (
                                <div key={index}>
                                    <h4 className="text-lg font-semibold text-blue-400 mb-3">{category}</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {skills.map((skill, i) => (
                                            <span key={i} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 text-sm">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.6 }}
                        className="bg-white/5 border border-white/10 rounded-2xl p-8"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
                                <Award size={20} className="text-orange-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Achievements</h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {resumeData.certifications.map((cert, index) => (
                                <div key={index} className="bg-white/5 border border-white/10 rounded-lg p-4">
                                    <h4 className="font-semibold text-white mb-1">{cert.name}</h4>
                                    <p className="text-sm text-blue-400">{cert.issuer}</p>
                                    <p className="text-sm text-gray-400 mt-1">{cert.date}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.6 }}
                        className="bg-white/5 border border-white/10 rounded-2xl p-8"
                    >
                        <div className="text-center mb-6">
                            <h3 className="text-2xl font-bold text-white mb-4">Download Resume</h3>
                            <p className="text-gray-400 mb-6">View or download my complete resume in PDF format</p>

                            <a
                                href="/portfolio.pdf"
                                download="Burhan_Sancakli_CV.pdf"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                            >
                                <Download size={20} />
                                Download PDF Resume
                            </a>
                        </div>

                        <div className="mt-8 border border-white/20 rounded-lg overflow-hidden">
                            <iframe
                                src="/portfolio.pdf"
                                className="w-full h-[600px]"
                                title="Resume Preview"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ResumePage;
