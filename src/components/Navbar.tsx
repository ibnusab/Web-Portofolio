import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Shield, ChevronRight, Sparkles, Sun, Moon } from 'lucide-react';
import { Profile } from '../types';

interface NavbarProps {
  profile: Profile;
  onOpenAdminLogin: () => void;
  isAdminAuthenticated: boolean;
  onOpenAdminDashboard: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  onOpenAdminLogin,
  isAdminAuthenticated,
  onOpenAdminDashboard,
  theme,
  onToggleTheme
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Certificates', href: '#certificates', id: 'certificates' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Scroll Spy logic for active section detection
      const scrollPosition = window.scrollY + 200;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const section = document.getElementById(navLinks[i].id);
        if (section) {
          const sectionTop = section.offsetTop;
          if (scrollPosition >= sectionTop) {
            setActiveSection(navLinks[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050505]/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#home" 
          id="nav-logo-link" 
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center font-bold text-lg text-black tracking-tighter shadow-lg shadow-cyan-500/20 transition-transform duration-300 group-hover:scale-105">
            IB
          </div>
          <div className="flex flex-col">
            <span className="font-semibold tracking-wider text-sm uppercase text-white group-hover:text-cyan-400 transition-colors">
              {profile.name}
            </span>
            <span className="text-[10px] text-zinc-400 tracking-wider uppercase flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
              {profile.availableForWork ? 'Available for work' : 'Busy'}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className={`hidden lg:flex items-center gap-1 backdrop-blur-md px-3 py-1.5 rounded-full border shadow-xl transition-colors ${
          theme === 'dark' ? 'bg-[#08080a]/90 border-white/10' : 'bg-slate-200/90 border-slate-300'
        }`}>
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                id={`nav-link-${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors duration-200 rounded-full ${
                  isActive ? 'text-black' : (theme === 'dark' ? 'text-zinc-400 hover:text-white' : 'text-slate-700 hover:text-slate-950')
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-cyan-400 rounded-full -z-10 shadow-lg shadow-cyan-400/20"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </div>

        {/* Medium Screen Nav Links (Condensed) */}
        <div className={`hidden md:flex lg:hidden items-center gap-1 backdrop-blur-md px-2 py-1.5 rounded-full border transition-colors ${
          theme === 'dark' ? 'bg-[#08080a]/90 border-white/10' : 'bg-slate-200/90 border-slate-300'
        }`}>
          {navLinks.slice(0, 5).map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors rounded-full ${
                  isActive ? 'text-black' : (theme === 'dark' ? 'text-zinc-400 hover:text-white' : 'text-slate-700 hover:text-slate-950')
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPillMd"
                    className="absolute inset-0 bg-cyan-400 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </div>

        {/* Right CTA / Admin Access / Theme Switcher */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle Button */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            id="nav-theme-toggle-btn"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-amber-400 hover:text-amber-300 hover:border-amber-400/50 transition-all flex items-center justify-center shadow-md"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-500" />}
          </motion.button>

          {isAdminAuthenticated ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              id="nav-admin-dashboard-btn"
              onClick={onOpenAdminDashboard}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-4 py-2.5 rounded-full shadow-lg hover:brightness-110 transition-all border border-cyan-400/30"
            >
              <Shield className="w-4 h-4 text-cyan-200" />
              <span>CMS Admin</span>
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              id="nav-admin-login-btn"
              onClick={onOpenAdminLogin}
              title="Portal Admin CMS"
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:border-cyan-400/50 transition-all"
            >
              <Shield className="w-4 h-4" />
            </motion.button>
          )}

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            id="nav-contact-btn"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="px-5 py-2.5 bg-white text-black font-extrabold text-xs uppercase tracking-widest rounded-full hover:bg-cyan-400 transition-colors shadow-lg shadow-white/10"
          >
            Hire Me
          </motion.a>
        </div>

        {/* Mobile Hamburger Button & Mobile Theme Switcher */}
        <div className="md:hidden flex items-center gap-2">
          <button
            id="nav-mobile-theme-toggle"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
            className="p-2 rounded-xl bg-zinc-900 border border-white/10 text-amber-400"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-500" />}
          </button>

          {isAdminAuthenticated ? (
            <button
              id="nav-mobile-admin-btn"
              onClick={onOpenAdminDashboard}
              className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
            >
              <Shield className="w-4 h-4" />
            </button>
          ) : (
            <button
              id="nav-mobile-admin-login-btn"
              onClick={onOpenAdminLogin}
              className="p-2 rounded-xl bg-zinc-900 text-zinc-400 border border-white/10"
            >
              <Shield className="w-4 h-4" />
            </button>
          )}

          <motion.button
            whileTap={{ scale: 0.9 }}
            id="nav-mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer with AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-[#0A0A0C]/98 backdrop-blur-2xl border-b border-white/10 shadow-2xl"
          >
            <div className="px-6 py-6 flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`text-sm font-semibold py-3 border-b border-white/5 flex items-center justify-between transition-colors ${
                      isActive ? 'text-cyan-400 pl-2 border-l-2 border-l-cyan-400' : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronRight className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-zinc-600'}`} />
                  </a>
                );
              })}

              <div className="pt-4 flex flex-col gap-2">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className="w-full text-center text-xs uppercase tracking-widest font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 text-black py-3.5 rounded-xl transition-all shadow-lg shadow-cyan-500/20"
                >
                  Hire Me / Contact
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

