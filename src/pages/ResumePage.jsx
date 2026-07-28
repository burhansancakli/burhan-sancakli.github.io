import React from 'react';
import { Download, Mail, MapPin, Linkedin, Github, Briefcase, GraduationCap, Award, Code } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

const ResumePage = () => {
    const { t, lang } = useLang();

    const resumeData = {
        personal: {
            name: 'Burhan Sancaklı',
            title: lang === 'de' ? 'Senior Full-Stack Software-Entwickler' : 'Senior Full-Stack Software Engineer',
            email: 'burhan.sancakli@gmail.com',
            linkedin: 'https://linkedin.com/in/burhansancakli',
            github: 'https://github.com/burhansancakli/',
            location: 'Rostock, Germany',
        },
        experience: [
            {
                title: t.resume.exp1Title,
                company: 'Singularity Software Technologies',
                period: 'August 2021 – März 2026',
                location: 'Rostock, Germany',
                description: t.resume.exp1Desc,
                achievements: [t.resume.exp1a1, t.resume.exp1a2, t.resume.exp1a3, t.resume.exp1a4, t.resume.exp1a5],
            },
            {
                title: t.resume.exp2Title,
                company: 'Esfagrup',
                period: 'Juni 2021 – August 2021',
                location: 'Rostock, Germany',
                description: t.resume.exp2Desc,
                achievements: [t.resume.exp2a1, t.resume.exp2a2, t.resume.exp2a3],
            },
            {
                title: t.resume.exp3Title,
                company: 'Orgino Medya Tanıtım',
                period: 'Juli 2019 – September 2019',
                location: 'Istanbul, Turkey',
                description: t.resume.exp3Desc,
                achievements: [t.resume.exp3a1, t.resume.exp3a2, t.resume.exp3a3],
            },
        ],
        education: [
            {
                degree: 'M.Sc. Computer Science International',
                institution: 'Universität Rostock',
                period: 'April 2026 – heute',
                location: 'Rostock, Germany',
                details: [t.resume.edu1Details],
            },
            {
                degree: 'B.Sc. Software Engineering (Englisch)',
                institution: 'Nişantaşı Üniversitesi',
                period: '2020 – 2024',
                location: 'Istanbul, Turkey',
                details: [t.resume.edu2Details],
            },
            {
                degree: 'B.Sc. Computer Science (Doppelstudium)',
                institution: 'Nişantaşı Üniversitesi',
                period: '2021 – 2025',
                location: 'Istanbul, Turkey',
                details: [t.resume.edu3Details],
            },
            {
                degree: 'Erasmus+ Austauschprogramm',
                institution: 'Universität Maribor',
                period: 'Februar 2023 – Juli 2023',
                location: 'Maribor, Slovenia',
                details: [t.resume.edu4Details],
            },
        ],
        skills: {
            [Object.values(t.resume.skillCats)[0]]: ['C#', '.NET', 'Python', 'Django', 'PHP', 'Laravel', 'Next.js', 'React.js', 'Angular'],
            [Object.values(t.resume.skillCats)[1]]: ['MSSQL', 'SSMS', 'ETL', 'SSIS', 'DAX', 'SSAS', 'Oracle APEX', 'SQL Server', 'Entity Framework Core'],
            [Object.values(t.resume.skillCats)[2]]: ['REST APIs', 'JWT Authentication', 'Web Scraping', 'Proxy Infrastructure', 'Polly', 'Hangfire', 'Docker', 'GitHub Actions'],
            [Object.values(t.resume.skillCats)[3]]: ['pandas', 'SQLAlchemy', 'pyodbc', 'Power BI', 'Tableau', 'OLAP', 'SSAS', 'Selenium', 'Playwright'],
            [Object.values(t.resume.skillCats)[4]]: [lang === 'de' ? 'Englisch (Fortgeschritten, IELTS C1)' : 'English (Advanced, IELTS C1)', lang === 'de' ? 'Deutsch (Mittelstufe, B2)' : 'German (Intermediate, B2)', lang === 'de' ? 'Türkisch (Muttersprache)' : 'Turkish (Native)'],
        },
        certifications: [
            { name: t.resume.cert1, issuer: 'TÜBİTAK', date: '2026' },
            { name: t.resume.cert2, issuer: 'Universität Maribor', date: '2023' },
        ],
    };

    return (
        <div id="resume" className="min-h-screen py-20 pt-32 px-4">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
                <div className="text-center mb-16" data-animate="fade-up">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                            {t.resume.sectionTitle}
                        </span>
                    </h1>
                    <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full mb-4" />
                    <p className="text-lg sm:text-xl text-gray-400 px-4">{t.resume.sectionSubtitle}</p>
                </div>

                <div className="space-y-8">
                    {/* Personal Info */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 stagger-1" data-animate="fade-up">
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
                                    <span className="text-sm">{t.resume.linkedinProfile}</span>
                                </a>
                                <a href={resumeData.personal.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors">
                                    <Github size={18} />
                                    <span className="text-sm">{t.resume.githubProfile}</span>
                                </a>
                            </div>

                            <p className="text-gray-300 leading-relaxed">{t.resume.summary}</p>
                        </div>
                    </div>

                    {/* Experience */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 stagger-2" data-animate="fade-up">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                                <Briefcase size={20} className="text-blue-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">{t.resume.experience}</h3>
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
                    </div>

                    {/* Education */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 stagger-3" data-animate="fade-up">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                                <GraduationCap size={20} className="text-purple-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">{t.resume.education}</h3>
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
                    </div>

                    {/* Skills */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 stagger-4" data-animate="fade-up">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                <Code size={20} className="text-green-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">{t.resume.skills}</h3>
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
                    </div>

                    {/* Achievements */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 stagger-5" data-animate="fade-up">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
                                <Award size={20} className="text-orange-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">{t.resume.achievements}</h3>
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
                    </div>

                    {/* Download */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8" data-animate="fade-up">
                        <div className="text-center mb-6">
                            <h3 className="text-2xl font-bold text-white mb-4">{t.resume.downloadTitle}</h3>
                            <p className="text-gray-400 mb-6">{t.resume.downloadText}</p>

                            <a
                                href="/portfolio.pdf"
                                download="Burhan_Sancakli_CV.pdf"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                            >
                                <Download size={20} />
                                {t.resume.downloadBtn}
                            </a>
                        </div>

                        <div className="mt-8 border border-white/20 rounded-lg overflow-hidden">
                            <iframe
                                src="/portfolio.pdf"
                                className="w-full h-[600px]"
                                title={t.resume.preview}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumePage;
