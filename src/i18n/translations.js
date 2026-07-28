const translations = {
    de: {
        // Navbar
        nav: {
            home: 'Home',
            projects: 'Projekte',
            skills: 'Fähigkeiten',
            resume: 'Lebenslauf',
            about: 'Über mich',
            contact: 'Kontakt',
        },

        // HomePage
        home: {
            greeting: 'Hallo, ich bin',
            name: 'Burhan Sancaklı',
            title: 'Full-Stack Software-Entwickler',
            bio: 'Ich erstelle skalierbare Systeme für E-Commerce-Analysen, KI-gestützte Automatisierung und Enterprise-Reporting-Anwendungen.',
            viewProjects: 'Projekte ansehen',
            contactMe: 'Kontaktieren Sie mich',
        },

        // ProjectsPage
        projects: {
            sectionTitle: 'Projekte',
            sectionSubtitle: 'Ein Auszug meiner wichtigsten Arbeiten im Bereich Softwareentwicklung und Datenengineering.',
            back: 'Zurück',
            visitProject: 'Projekt besuchen',
            viewOnGithub: 'Auf GitHub ansehen',
            aboutProject: 'Über das Projekt',
            keyFeatures: 'Hauptfunktionen',
            technologiesUsed: 'Verwendete Technologien',
        },

        // SkillsPage
        skills: {
            sectionTitle: 'Fähigkeiten & Technologien',
            sectionSubtitle: 'Kernkompetenzen in Full-Stack-Entwicklung, Datenengineering, Enterprise-Automatisierung und E-Commerce-Analysen.',
            allSkills: 'Alle Fähigkeiten',
            continuousLearning: 'Kontinuierliches Lernen',
            continuousLearningText: 'Ich bleibe auf dem neuesten Stand bei modernen Frameworks, Daten-tools und Architekturmustern, um zuverlässige Enterprise-Systeme zu liefern.',
        },

        // CertificatesPage
        certificates: {
            sectionTitle: 'Veranstaltungen & Erfolge',
            sectionSubtitle: 'Höhepunkte von Konferenzen, geförderten Projekten und akademischen Anerkennungen.',
            eventsCount: 'Veranstaltungen',
            latestProject: 'Neuestes Projekt',
            academicPrograms: 'Akademische Programme',
            journey: 'Reisezeitraum',
            about: 'Über',
            skillsGained: 'Erworbene Fähigkeiten',
            verify: 'Erfolg verifizieren',
            continuousGrowth: 'Kontinuierliches berufliches Wachstum',
            growthText: 'Ich erwerbe und wende kontinuierlich neue Technologien in Enterprise-Systemen, Datenengineering und KI-gestützter Automatisierung an.',
            alwaysLearning: 'Immer am Lernen',
            alwaysLearningText: 'Kontinuierliche Erkundung neuer Technologien, Frameworks und Architekturmuster.',
            industryStandards: 'Induestriestandards',
            industryStandardsText: 'Aufrechterhaltung hoher Engineering- und Qualitätsstandards in jedem Projekt.',
            impactfulDelivery: 'Wirkungsvolle Umsetzung',
            impactfulDeliveryText: 'Lösungen, die die Leistung, Stabilität und Skalierbarkeit des Unternehmens verbessern.',
            // Event data - DE
            events: [
                { title: 'Google Cloud Day Istanbul', desc: 'Teilnahme an Sessions zu Cloud-Infrastruktur und Datenplattformen, um mit modernen Deployment-Mustern aktuell zu bleiben.', fullDesc: 'Erkundung skalierbarer Cloud-Architektur, Serverless-Engineering und Datenplattform-Optimierung für moderne Anwendungsbereitstellung.', skills: ['Cloud-Architektur', 'Serverless', 'Datenplattformen'] },
                { title: 'TÜBITAK Förderprogramm für KMU-F&E-Startups', desc: 'Unterstützung der Entwicklung einer KI-gestützten Customer-Engagement-Plattform durch nationale Startup-Förderung.', fullDesc: 'Mitwirkung an der Konzeption und Entwicklung von Enterprise-KI- und Automatisierungsworkflows im Rahmen eines TÜBITAK-geförderten Startup-Projekts.', skills: ['KI', 'Startup-Förderung', 'Enterprise-Entwicklung'] },
                { title: 'GS1 Certification Manager Projekt', desc: 'Erstellung eines ausgezeichneten Studentenprojekts, das offiziell bei GS1 Slovenija präsentiert wurde.', fullDesc: 'Entwicklung einer Zertifizierungsmanager-Anwendung in Oracle APEX als bestes Projekt der Studentengruppen.', skills: ['Oracle APEX', 'Projektleitung', 'Mehrsprachigkeit'] },
            ],
        },

        // ResumePage
        resume: {
            sectionTitle: 'Lebenslauf',
            sectionSubtitle: 'Berufserfahrung & Qualifikationen',
            experience: 'Berufserfahrung',
            education: 'Ausbildung',
            skills: 'Fähigkeiten',
            achievements: 'Erfolge',
            downloadTitle: 'Lebenslauf herunterladen',
            downloadText: 'Meinen vollständigen Lebenslauf als PDF ansehen oder herunterladen',
            downloadBtn: 'PDF herunterladen',
            preview: 'Lebenslauf-Vorschau',
        },

        // AboutPage
        about: {
            sectionTitle: 'Über mich',
            sectionSubtitle: 'Senior Engineer für skalierbare Enterprise-Lösungen.',
            yearsExp: 'Jahre Erfahrung',
            featuredProjects: 'Hervorgehobene Projekte',
            coreTech: 'Kerntechnologien',
            academicPrograms: 'Akademische Programme',
            whatIDo: 'Was ich tue',
            systemDev: 'Systementwicklung',
            systemDevText: 'Entwicklung skalierbarer Frontend- und Backend-Lösungen mit sauberer Architektur und hoher Leistung.',
            webScraping: 'Web-Scraping',
            webScrapingText: 'Entwicklung widerstandsfähiger Scraping-Infrastrukturen für E-Commerce-Marktplätze und Großserien-Datensammlung.',
            dataEng: 'Datenengineering',
            dataEngText: 'Erstellung von ETL-Pipelines, Datenaufnahmeservices und analysefertigen Data Warehouses.',
            aiAutomation: 'KI & Automatisierung',
            aiAutomationText: 'Entwicklung von KI-gestützten Customer-Engagement-Systemen, RAG-Lösungen und Automatisierungsworkflows.',
            letsConnect: 'Verbinden wir uns',
            location: 'Rostock',
            bio1: 'Senior Full-Stack Software-Entwickler mit 5 Jahren Berufserfahrung in der Frontend- und Backend-Entwicklung, im Data Engineering, in der Erstellung von ETL-Pipelines sowie in der Entwicklung großflächiger Web-Scraping-Lösungen.',
            bio2: 'Ich erstelle skalierbare Systeme für E-Commerce-Analysen, KI-gestützte Automatisierung und Enterprise-Reporting-Anwendungen mit starkem Fokus auf Performance, Wartbarkeit und Teamzusammenarbeit.',
        },

        // ResumePage
        resume: {
            sectionTitle: 'Lebenslauf',
            sectionSubtitle: 'Berufserfahrung & Qualifikationen',
            experience: 'Berufserfahrung',
            education: 'Ausbildung',
            skills: 'Fähigkeiten',
            achievements: 'Erfolge',
            downloadTitle: 'Lebenslauf herunterladen',
            downloadText: 'Meinen vollständigen Lebenslauf als PDF ansehen oder herunterladen',
            downloadBtn: 'PDF herunterladen',
            preview: 'Lebenslauf-Vorschau',
            linkedinProfile: 'LinkedIn-Profil',
            githubProfile: 'GitHub-Profil',
            summary: 'Senior Full-Stack Software-Entwickler mit 5 Jahren Berufserfahrung in der Frontend- und Backend-Entwicklung, im Data Engineering, in der Erstellung von ETL-Pipelines sowie in der Entwicklung großflächiger Web-Scraping-Lösungen. Erfahren in der Entwicklung skalierbarer Systeme für E-Commerce-Analysen, KI-gestützte Automatisierung und interaktive Reporting-Anwendungen.',
            exp1Title: 'Software Support Specialist / Full-Stack Entwickler',
            exp1Desc: 'Einstieg als Software Support Specialist, Weiterentwicklung zum Full-Stack Software Entwickler. Mitwirkung an Enterprise-Projekten im Bereich Analyse, Scraping, Backend-Migration und KI-gestützte Plattformen.',
            exp1a1: 'Entwicklung skalierbarer Frontend- und Backend-Systeme für Enterprise-SaaS-Anwendungen.',
            exp1a2: 'Aufbau fortschrittlicher Web-Scraping-Infrastrukturen und Datenaufnahme-Pipelines.',
            exp1a3: 'Design von ETL-Lösungen und Datenverarbeitungsworkflows für Marktplatz-Analysen.',
            exp1a4: 'Implementierung von REST-APIs, Geschäftslogik, Authentifizierung und Autorisierung.',
            exp1a5: 'Optimierung von Produktions-Deployment, Performance und automatisierten Tests mit xUnit.',
            exp2Title: 'IT-Support-Spezialist',
            exp2Desc: 'Teilzeitkraft für Software- und Hardware-Operations mit praktischer Erfahrung in Systemwartung und Kundenkommunikation.',
            exp2a1: 'Technischer Support für interne Systeme und Endanwender-Probleme.',
            exp2a2: 'Hardware-Wartung und Software-Fehlerbehebung.',
            exp2a3: 'Unterstützung bei Deployment, Konfiguration und operativer Bereitschaft.',
            exp3Title: 'Junior Software-Entwickler (Oberstufenpraktikum)',
            exp3Desc: 'Entwicklung von Automatisierungstools zur Migration von Webseiten für ein Regierungsministerium mittels Python, Selenium und Web-Scraping-Techniken.',
            exp3a1: 'Automatisierung von Webseiten-Migrations-Workflows für lokale Regierungsprojekte.',
            exp3a2: 'Implementierung von Browser-Automatisierung und Datenextraktion mit Selenium.',
            exp3a3: 'Schnellere Migrationsergebnisse und reduzierter manueller Aufwand.',
            edu1Details: 'Schwerpunkte: Machine-Learning-Algorithmen, großflächige Datenverarbeitung, Data-Warehouse-Systeme.',
            edu2Details: 'Kontinuierliche Vollzeitbeschäftigung. Entwicklung von zwei internen Hochschulplattformen im Auftrag des Rektorats.',
            edu3Details: 'Doppelstudium in Software Engineering und Informatik.',
            edu4Details: 'Entwicklung des GS1 Certification Manager (Oracle APEX) – ausgezeichnet als bestes Projekt und bei GS1 Slovenija präsentiert.',
            skillCats: {
                'Programmierung & Frameworks': 'Programmierung & Frameworks',
                'Datenbank & Data Technologies': 'Datenbank & Data-Technologien',
                'Engineering & Automation': 'Engineering & Automatisierung',
                'Analytics & BI': 'Analyse & BI',
                'Languages': 'Sprachen',
            },
            cert1: 'TÜBITAK Förderprogramm für KMU-F&E-Startups',
            cert2: 'GS1 Certification Manager – Ausgezeichnetes Projekt',
        },

        // ProjectsPage
        projects: {
            sectionTitle: 'Projekte',
            sectionSubtitle: 'Ein Auszug meiner wichtigsten Arbeiten im Bereich Softwareentwicklung und Datenengineering.',
            back: 'Zurück',
            visitProject: 'Projekt besuchen',
            viewOnGithub: 'Auf GitHub ansehen',
            aboutProject: 'Über das Projekt',
            keyFeatures: 'Hauptfunktionen',
            technologiesUsed: 'Verwendete Technologien',
            // Project data - DE
            data: [
                { desc: 'API-gesteuerte Aufnahmeschicht für ein Enterprise-Data-Warehouse, das mehrere Marktplatzquellen integriert.', about: 'Entwurf und Entwicklung eines widerstandsfähigen Datenintegrations-Systems für Marktplatz-APIs, ETL-Batchverarbeitung und SQL-Server-Aufnahme zur Unterstützung von Enterprise-Analyse-Arbeitslasten.' },
                { desc: 'Enterprise-E-Commerce-Analyseplattform mit interaktiven Berichten und datengetriebenen Erkenntnissen für Marken der Spitzenklasse.', about: 'Aufbau eines datenintensiven Analyseprodukts mit Scraping, ETL, Backend-Migration und moderner React/Next.js-Frontend-Architektur für Enterprise-Kunden.' },
                { desc: 'KI-gestützte Customer-Engagement-Plattform mit Marktplatz-Integration und RAG-gestützter Antwortgenerierung.', about: 'Entwicklung der Backend-Infrastruktur für eine KI-gestützte Q&A-Automatisierungsplattform mit Marktplatz-Synchronisation, Vektorsuche und Moderations-Workflows.' },
                { desc: 'Lageroperationsplattform optimiert für Auftragsannahme, Verpackung, Druck, Handgeräte-Workflows und Bestandskontrolle.', about: 'Modernisierung einer Legacy-Lagerplattform, Stabilisierung von Backend-Workflows, Verbesserung der UI-Usability und Erweiterung von Fulfillment- und Druckprozessen für den Tagesbetrieb.' },
                { desc: 'FinTech-Integrationsmodul für Smartbill zur automatischen Rechnungserstellung mit Trendyol Rumänien.', about: 'Entwicklung eines FinTech-Integrationsmoduls für Smartbill zur Zusammenarbeit mit Trendyol Rumänien. Automatische Rechnungserstellung für Bestellungen aus Trendyol Rumänien und Upload der erstellten Rechnungen zurück zu Trendyol.' },
                { desc: 'Reverse-Engineering mobiler APIs zur Datensammlung für eine große Verbraucher-Logistikplattform in der Türkei.', about: 'Aufbau eines robusten Scrapers mittels mobiler API-Analyse und Automatisierungstechniken zur Sammlung von Lagerbestands- und Logdaten von Getir-Operationen.' },
            ],
        },

        // ContactPage
        contact: {
            sectionTitle: 'Kontakt',
            sectionSubtitle: 'Lassen Sie uns an Ihrem nächsten Enterprise- oder Analytics-Projekt zusammenarbeiten.',
            sendMessage: 'Nachricht senden',
            name: 'Name',
            namePlaceholder: 'Ihr Name',
            email: 'E-Mail',
            emailPlaceholder: 'ihre@email.de',
            message: 'Nachricht',
            messagePlaceholder: 'Erzählen Sie mir von Ihrem Projekt...',
            sendBtn: 'Nachricht senden',
            messageSent: 'Nachricht gesendet!',
            messageSentText: 'Vielen Dank für Ihre Nachricht. Ich melde mich bald bei Ihnen.',
            contactInfo: 'Kontaktdaten',
            connectWithMe: 'Vernetzen Sie sich mit mir',
            letsBuild: 'Lassen Sie etwas Großartiges bauen',
            letsBuildText: 'Ich interessiere mich immer für neue Projekte und Möglichkeiten. Ob Sie eine Frage haben oder einfach Hallo sagen möchten — kontaktieren Sie mich gerne.',
        },

        // Footer
        footer: {
            rights: 'Alle Rechte vorbehalten.',
        },

        // Language
        lang: {
            de: 'DE',
            en: 'EN',
        },
    },

    en: {
        // Navbar
        nav: {
            home: 'Home',
            projects: 'Projects',
            skills: 'Skills',
            resume: 'Resume',
            about: 'About',
            contact: 'Contact',
        },

        // HomePage
        home: {
            greeting: 'Hello, I\'m',
            name: 'Burhan Sancaklı',
            title: 'Full-Stack Software Engineer',
            bio: 'I build scalable systems for e-commerce analytics, AI-assisted automation, and enterprise reporting applications.',
            viewProjects: 'View Projects',
            contactMe: 'Contact Me',
        },

        // ProjectsPage
        projects: {
            sectionTitle: 'Projects',
            sectionSubtitle: 'A selection of my key work in software development and data engineering.',
            back: 'Back',
            visitProject: 'Visit Project',
            viewOnGithub: 'View on GitHub',
            aboutProject: 'About Project',
            keyFeatures: 'Key Features',
            technologiesUsed: 'Technologies Used',
        },

        // SkillsPage
        skills: {
            sectionTitle: 'Skills & Technologies',
            sectionSubtitle: 'Core expertise in full-stack development, data engineering, enterprise automation, and e-commerce analytics.',
            allSkills: 'All Skills',
            continuousLearning: 'Continuous Learning',
            continuousLearningText: 'I stay current with modern frameworks, data tools, and architecture patterns to deliver dependable enterprise systems.',
        },

        // CertificatesPage
        certificates: {
            sectionTitle: 'Achievements & Events',
            sectionSubtitle: 'Highlights from conferences, funded projects, and academic recognition.',
            eventsCount: 'Events & Highlights',
            latestProject: 'Latest Funded Project',
            academicPrograms: 'Academic Programs',
            journey: 'Highlighted Journey',
            about: 'About',
            skillsGained: 'Skills Gained',
            verify: 'Verify Achievement',
            continuousGrowth: 'Continuous Professional Growth',
            growthText: 'I keep learning and applying emerging technologies across enterprise systems, data engineering, and AI-powered automation.',
            alwaysLearning: 'Always Learning',
            alwaysLearningText: 'Continuously exploring new technologies, frameworks, and architecture patterns.',
            industryStandards: 'Industry Standards',
            industryStandardsText: 'Maintaining high engineering and quality standards across every project.',
            impactfulDelivery: 'Impactful Delivery',
            impactfulDeliveryText: 'Delivering solutions that improve business performance, stability, and scale.',
            // Event data - EN
            events: [
                { title: 'Google Cloud Day Istanbul', desc: 'Attended cloud infrastructure and data platform sessions to stay current with modern deployment patterns.', fullDesc: 'Explored scalable cloud architecture, serverless engineering, and data platform optimization for modern application delivery.', skills: ['Cloud Architecture', 'Serverless', 'Data Platforms'] },
                { title: 'TÜBİTAK SME R&D Startup Support', desc: 'Supported the development of an AI-driven customer engagement platform through national startup funding.', fullDesc: 'Helped design and build enterprise-grade AI and automation workflows as part of a TÜBİTAK-funded startup initiative.', skills: ['AI', 'Startup Funding', 'Enterprise Development'] },
                { title: 'GS1 Certification Manager Project', desc: 'Created a top student project presented officially to GS1 Slovenija.', fullDesc: 'Developed a certification manager application in Oracle APEX and delivered it as the best project among student groups.', skills: ['Oracle APEX', 'Project Leadership', 'Multi-Language Support'] },
            ],
        },

        // ResumePage
        resume: {
            sectionTitle: 'Resume',
            sectionSubtitle: 'Professional Experience & Qualifications',
            experience: 'Experience',
            education: 'Education',
            skills: 'Skills',
            achievements: 'Achievements',
            downloadTitle: 'Download Resume',
            downloadText: 'View or download my complete resume in PDF format',
            downloadBtn: 'Download PDF Resume',
            preview: 'Resume Preview',
        },

        // AboutPage
        about: {
            sectionTitle: 'About Me',
            sectionSubtitle: 'Senior engineer delivering scalable, enterprise-grade solutions.',
            yearsExp: 'Years Experience',
            featuredProjects: 'Featured Projects',
            coreTech: 'Core Technologies',
            academicPrograms: 'Academic Programs',
            whatIDo: 'What I Do',
            systemDev: 'System Development',
            systemDevText: 'Building scalable frontend and backend solutions with clean architecture and strong performance.',
            webScraping: 'Web Scraping',
            webScrapingText: 'Designing resilient scraping infrastructure for e-commerce marketplaces and large-scale data collection.',
            dataEng: 'Data Engineering',
            dataEngText: 'Building ETL pipelines, data ingestion services, and analytics-ready data warehouses.',
            aiAutomation: 'AI & Automation',
            aiAutomationText: 'Creating AI-assisted customer engagement systems, RAG solutions, and automation workflows.',
            letsConnect: 'Let\'s Connect',
            location: 'Rostock',
            bio1: 'Senior Full-Stack Software Engineer with almost 5 years of professional experience in frontend development, backend systems, data engineering, ETL pipelines, and large-scale web scraping solutions.',
            bio2: 'I build scalable systems for e-commerce analytics, AI-assisted automation, and enterprise reporting applications with a strong focus on performance, maintainability, and team collaboration.',
        },

        // ContactPage
        contact: {
            sectionTitle: 'Get In Touch',
            sectionSubtitle: 'Let\'s work together on your next enterprise or analytics project.',
            sendMessage: 'Send Me a Message',
            name: 'Name',
            namePlaceholder: 'Your Name',
            email: 'Email',
            emailPlaceholder: 'your@email.com',
            message: 'Message',
            messagePlaceholder: 'Tell me about your project...',
            sendBtn: 'Send Message',
            messageSent: 'Message Sent!',
            messageSentText: 'Thanks for reaching out. I\'ll get back to you soon.',
            contactInfo: 'Contact Information',
            connectWithMe: 'Connect With Me',
            letsBuild: 'Let\'s Build Something Great',
            letsBuildText: 'I\'m always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out.',
        },

        // ResumePage
        resume: {
            sectionTitle: 'Resume',
            sectionSubtitle: 'Professional Experience & Qualifications',
            experience: 'Experience',
            education: 'Education',
            skills: 'Skills',
            achievements: 'Achievements',
            downloadTitle: 'Download Resume',
            downloadText: 'View or download my complete resume in PDF format',
            downloadBtn: 'Download PDF Resume',
            preview: 'Resume Preview',
            linkedinProfile: 'LinkedIn Profile',
            githubProfile: 'GitHub Profile',
            summary: 'Senior Full-Stack Software Engineer with almost 5 years of professional experience in frontend development, backend systems, data engineering, ETL pipelines, and large-scale web scraping solutions. Experienced in building scalable systems for enterprise e-commerce analytics, AI-assisted automation, and interactive reporting applications.',
            exp1Title: 'Software Support Specialist / Full-Stack Engineer',
            exp1Desc: 'Started as Software Support Specialist and evolved into Full-Stack Engineering, contributing to enterprise-scale projects across analytics, scraping, backend migration, and AI-assisted platforms.',
            exp1a1: 'Developed scalable frontend and backend systems for enterprise SaaS applications.',
            exp1a2: 'Built advanced web scraping infrastructure and data ingestion pipelines.',
            exp1a3: 'Designed ETL solutions and data processing workflows for marketplace analytics.',
            exp1a4: 'Implemented REST APIs, business logic, authentication, and authorization.',
            exp1a5: 'Optimized production deployment, performance, and automated testing with xUnit.',
            exp2Title: 'IT Support Specialist',
            exp2Desc: 'Part-time support role handling software and hardware operations while gaining hands-on experience in system maintenance and customer communication.',
            exp2a1: 'Provided technical support for internal systems and end-user issues.',
            exp2a2: 'Performed hardware maintenance and software troubleshooting.',
            exp2a3: 'Assisted with deployment, configuration, and operational readiness.',
            exp3Title: 'Junior Software Developer (High School Internship)',
            exp3Desc: 'Developed automation tools to migrate web pages for a government ministry using Python, Selenium, and web scraping techniques.',
            exp3a1: 'Automated web page migration workflows for local government projects.',
            exp3a2: 'Implemented browser automation and data extraction using Selenium.',
            exp3a3: 'Delivered faster migration results and reduced manual effort.',
            edu1Details: 'Focus: Machine Learning Algorithms, Big Data Processing, Data Warehouse Systems.',
            edu2Details: 'Worked full-time while continuing formal education. Developed two internal university platforms for the rectorate.',
            edu3Details: 'Double major coursework in Software Engineering and Computer Science.',
            edu4Details: 'Implemented GS1 Certification Manager (Oracle APEX) – awarded as best project and presented to GS1 Slovenija.',
            skillCats: {
                'Programming & Frameworks': 'Programming & Frameworks',
                'Database & Data Technologies': 'Database & Data Technologies',
                'Engineering & Automation': 'Engineering & Automation',
                'Analytics & BI': 'Analytics & BI',
                'Languages': 'Languages',
            },
            cert1: 'TÜBİTAK SME R&D Startup Support Program',
            cert2: 'GS1 Certification Manager – Selected Project',
        },

        // ProjectsPage
        projects: {
            sectionTitle: 'Projects',
            sectionSubtitle: 'A selection of my key work in software development and data engineering.',
            back: 'Back',
            visitProject: 'Visit Project',
            viewOnGithub: 'View on GitHub',
            aboutProject: 'About Project',
            keyFeatures: 'Key Features',
            technologiesUsed: 'Technologies Used',
            // Project data - EN (kept as original)
            data: [
                { desc: 'API-driven ingestion layer for an enterprise data warehouse, integrating multiple marketplace sources with scalable ETL pipelines.', about: 'Designed and built a resilient data integration system for marketplace APIs, ETL batch processing, and SQL Server ingestion to support enterprise analytics workloads.' },
                { desc: 'Enterprise e-commerce analytics platform delivering interactive reporting and data-driven insights for market-leading brands.', about: 'Built a data-intensive analytics product supporting scraping, ETL, backend migration, and modern React/Next.js frontend architecture for enterprise clients.' },
                { desc: 'AI-powered customer engagement platform with marketplace integration and RAG-enabled answer generation.', about: 'Developed backend infrastructure for an AI-driven Q&A automation platform, including marketplace sync, vector search, and moderation workflows.' },
                { desc: 'Warehouse operations platform optimized for order intake, packing, printing, handheld terminal workflows, and inventory control.', about: 'Modernized a legacy warehouse platform, stabilized backend workflows, improved UI usability, and extended fulfillment and printing processes for daily operations.' },
                { desc: 'FinTech integration module for Smartbill to automatically create invoices for orders from Trendyol Romania.', about: 'Created a FinTech integration module for Smartbill to work with Trendyol Romania. It allows Smartbill to automatically create invoices for orders coming from Trendyol Romania, then uploads the invoice created back into Trendyol Romania.' },
                { desc: 'Reverse-engineered mobile APIs to collect warehouse data for a large consumer delivery platform in Turkey.', about: 'Built a robust scraper using mobile API analysis and automation techniques to gather warehouse inventory and log data from Getir operations.' },
            ],
        },

        // Footer
        footer: {
            rights: 'All rights reserved.',
        },

        // Language
        lang: {
            de: 'DE',
            en: 'EN',
        },
    },
};

export default translations;
