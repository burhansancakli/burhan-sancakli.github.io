import React, { useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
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
    // Scroll to hash section on initial page load if present
    const hash = window.location.hash;
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        // Small delay to ensure the DOM is fully constructed and styles are applied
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
    <Router>
      <Layout>
        <Portfolio />
      </Layout>
    </Router>
  );
}

export default App;

