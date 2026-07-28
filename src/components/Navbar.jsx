import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Globe } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('home');
    const { lang, toggleLang, t } = useLang();

    const navItems = [
        { name: t.nav.home, id: 'home', icon: 'fa-sparkles' },
        { name: t.nav.projects, id: 'projects', icon: 'fa-code' },
        { name: t.nav.skills, id: 'skills', icon: 'fa-wrench' },
        { name: t.nav.certificates, id: 'certificates', icon: 'fa-certificate' },
        { name: t.nav.resume, id: 'resume', icon: 'fa-file-alt' },
        { name: t.nav.about, id: 'about', icon: 'fa-user' },
        { name: t.nav.contact, id: 'contact', icon: 'fa-envelope' },
    ];

    const socialIcons = [
        { icon: Linkedin, href: 'https://www.linkedin.com/in/burhan-sancakli/', label: 'LinkedIn' },
        { icon: Github, href: 'https://github.com/burhansancakli/', label: 'GitHub' },
        { icon: Mail, href: 'mailto:burhan.sancakli@gmail.com', label: 'Email' },
    ];

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-30% 0px -40% 0px',
            threshold: 0.1,
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        navItems.forEach((item) => {
            const element = document.getElementById(item.id);
            if (element) {
                observer.observe(element);
            }
        });

        return () => observer.disconnect();
    }, [lang]);

    const handleNavClick = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setActiveSection(id);
            window.history.pushState(null, '', `#${id}`);
        }
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="nav-items">
                    {navItems.map((item) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            onClick={(e) => handleNavClick(e, item.id)}
                            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                        >
                            <span>{item.name}</span>
                        </a>
                    ))}
                </div>
                <div className="social-icons">
                    {socialIcons.map((social, index) => {
                        const Icon = social.icon;
                        return (
                            <a
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-icon"
                                aria-label={social.label}
                            >
                                <Icon size={18} />
                            </a>
                        );
                    })}

                    {/* Language Toggle Button */}
                    <button
                        onClick={toggleLang}
                        className="social-icon lang-toggle"
                        aria-label="Toggle language"
                        title={lang === 'de' ? 'Switch to English' : 'Zu Deutsch wechseln'}
                    >
                        <Globe size={18} />
                        <span className="lang-label">{lang === 'de' ? t.lang.en : t.lang.de}</span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
