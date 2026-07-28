/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { initialCMSData } from './data/initialData';
import { CMSData, Project, Certificate, AdminUser } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { TechStack } from './components/TechStack';
import { Services } from './components/Services';
import { ExperienceSection } from './components/Experience';
import { Projects } from './components/Projects';
import { CertificatesSection } from './components/Certificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { CertificateModal } from './components/CertificateModal';
import { CVModal } from './components/CVModal';
import { AdminLoginModal } from './admin/AdminLoginModal';
import { AdminDashboard } from './admin/AdminDashboard';

export default function App() {
  const [cmsData, setCmsData] = useState<CMSData>(initialCMSData);
  const [loading, setLoading] = useState(true);

  // Theme Switcher State (Dark / Light)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('app-theme');
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
    localStorage.setItem('app-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Modals & Overlays State
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  // Admin Auth State
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);

  // Fetch initial & real-time portfolio data from API endpoint
  const fetchCMSData = async () => {
    try {
      const res = await fetch('/api/portfolio');
      const json = await res.json();
      if (json.success && json.data) {
        setCmsData(json.data);
      }
    } catch (err) {
      console.warn('Backend API warming up, using cached client initial data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Real-time synchronization loop
  useEffect(() => {
    fetchCMSData();

    // Poll server database every 3 seconds for live changes
    const interval = setInterval(() => {
      fetchCMSData();
    }, 3000);

    const handleFocus = () => {
      fetchCMSData();
    };

    window.addEventListener('focus', handleFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);

  // API Call: Save/update entire CMS data
  const handleUpdateCMSData = async (newData: CMSData): Promise<boolean> => {
    try {
      setCmsData(newData);
      const res = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newData)
      });
      const json = await res.json();
      return json.success;
    } catch (err) {
      console.error('Failed saving CMS data to server:', err);
      return false;
    }
  };

  // API Call: Reset to initial seed
  const handleResetCMSData = async (): Promise<boolean> => {
    try {
      const res = await fetch('/api/portfolio/reset', { method: 'POST' });
      const json = await res.json();
      if (json.success && json.data) {
        setCmsData(json.data);
        return true;
      }
      return false;
    } catch (err) {
      console.error('Failed resetting database:', err);
      return false;
    }
  };

  // API Call: Send Contact Message
  const handleSendMessage = async (formData: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<{ success: boolean; message: string }> => {
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const json = await res.json();
      if (json.success) {
        // Refresh local state to reflect new unread message count if admin is open
        fetchCMSData();
      }
      return json;
    } catch (err) {
      return { success: false, message: 'Gagal mengirim pesan, jaringan terputus.' };
    }
  };

  const handleAdminLoginSuccess = (user: AdminUser) => {
    setAdminUser(user);
    setAdminDashboardOpen(true);
  };

  const handleAdminLogout = () => {
    setAdminUser(null);
    setAdminDashboardOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 selection:bg-emerald-500 selection:text-black">
      
      {/* Navigation Bar */}
      <Navbar
        profile={cmsData.profile}
        onOpenAdminLogin={() => setAdminLoginOpen(true)}
        isAdminAuthenticated={!!adminUser?.isAuthenticated}
        onOpenAdminDashboard={() => setAdminDashboardOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          profile={cmsData.profile}
          onOpenCVModal={() => setCvModalOpen(true)}
        />

        <About
          profile={cmsData.profile}
        />

        <TechStack
          skills={cmsData.skills}
        />

        <Services
          services={cmsData.services}
        />

        <ExperienceSection
          experiences={cmsData.experiences}
        />

        <Projects
          projects={cmsData.projects}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <CertificatesSection
          certificates={cmsData.certificates}
          onSelectCertificate={(cert) => setSelectedCertificate(cert)}
        />

        <Contact
          profile={cmsData.profile}
          socialLinks={cmsData.socialLinks}
          onSendMessage={handleSendMessage}
        />
      </main>

      {/* Footer */}
      <Footer
        profile={cmsData.profile}
        socialLinks={cmsData.socialLinks}
        onOpenAdminLogin={() => setAdminLoginOpen(true)}
        isAdminAuthenticated={!!adminUser?.isAuthenticated}
        onOpenAdminDashboard={() => setAdminDashboardOpen(true)}
      />

      {/* Modals & Overlays */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

      {cvModalOpen && (
        <CVModal
          cmsData={cmsData}
          onClose={() => setCvModalOpen(false)}
        />
      )}

      {adminLoginOpen && (
        <AdminLoginModal
          onClose={() => setAdminLoginOpen(false)}
          onLoginSuccess={handleAdminLoginSuccess}
        />
      )}

      {adminDashboardOpen && (
        <AdminDashboard
          cmsData={cmsData}
          onUpdateCMSData={handleUpdateCMSData}
          onResetCMSData={handleResetCMSData}
          onLogout={handleAdminLogout}
          onClose={() => setAdminDashboardOpen(false)}
        />
      )}

    </div>
  );
}
