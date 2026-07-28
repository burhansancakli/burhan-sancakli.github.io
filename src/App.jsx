import React, { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';
import CertificatesPage from './pages/CertificatesPage';
import ResumePage from './pages/ResumePage';

function Portfolio() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 300);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  return (
    <>
      <HomePage />
      <ProjectsPage />
      <SkillsPage />
      <CertificatesPage />
      <ResumePage />
      <AboutPage />
      <ContactPage />
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Layout>
          <Portfolio />
        </Layout>
      </Router>
    </LanguageProvider>
  );
}

export default App;
