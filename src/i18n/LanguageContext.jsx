import React, { createContext, useContext, useState, useCallback } from 'react';
import translations from './translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(() => {
        // Check localStorage, fallback to browser language, then 'en'
        const saved = localStorage.getItem('portfolio-lang');
        if (saved) return saved;
        const browserLang = navigator.language.startsWith('de') ? 'de' : 'en';
        return browserLang;
    });

    const toggleLang = useCallback(() => {
        setLang((prev) => {
            const next = prev === 'de' ? 'en' : 'de';
            localStorage.setItem('portfolio-lang', next);
            return next;
        });
    }, []);

    const t = translations[lang];

    return (
        <LanguageContext.Provider value={{ lang, toggleLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLang = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error('useLang must be used within LanguageProvider');
    return context;
};
