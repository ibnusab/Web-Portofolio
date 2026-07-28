import React from 'react';
import { Github, Linkedin, Instagram, Mail, Shield, Heart } from 'lucide-react';
import { SocialLink, Profile } from '../types';

interface FooterProps {
  profile: Profile;
  socialLinks: SocialLink[];
  onOpenAdminLogin: () => void;
  isAdminAuthenticated: boolean;
  onOpenAdminDashboard: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  profile,
  socialLinks,
  onOpenAdminLogin,
  isAdminAuthenticated,
  onOpenAdminDashboard
}) => {
  const activeSocials = socialLinks.filter((s) => s.status === 'active');

  const getSocialIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'github': return Github;
      case 'linkedin': return Linkedin;
      case 'instagram': return Instagram;
      default: return Mail;
    }
  };

  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center font-bold text-white tracking-tighter text-sm">
                IB
              </div>
              <span className="text-xl font-black text-white tracking-widest">
                {profile.name.toUpperCase()}
              </span>
            </div>

            <p className="text-xs text-cyan-400 font-mono tracking-wider font-bold uppercase">
              {profile.role}
            </p>

            <p className="text-gray-400 text-xs max-w-md leading-relaxed">
              "Building digital experiences with code." Specializing in high-performance Android mobile apps and full-stack web architectures.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#home" className="hover:text-cyan-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">About Me</a></li>
              <li><a href="#skills" className="hover:text-cyan-400 transition-colors">Technological Stack</a></li>
              <li><a href="#projects" className="hover:text-cyan-400 transition-colors">Featured Projects</a></li>
              <li><a href="#certificates" className="hover:text-cyan-400 transition-colors">Certificates</a></li>
              <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Social Links & CMS Admin Trigger */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Connect</h4>
            <div className="flex items-center gap-2">
              {activeSocials.map((social) => {
                const IconComp = getSocialIcon(social.icon);
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-cyan-400/50 transition-all"
                    title={social.platform}
                  >
                    <IconComp className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            <div className="pt-2">
              {isAdminAuthenticated ? (
                <button
                  onClick={onOpenAdminDashboard}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-mono hover:bg-cyan-500/20 transition-all"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Dashboard Admin CMS</span>
                </button>
              ) : (
                <button
                  onClick={onOpenAdminLogin}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-gray-400 border border-white/10 text-xs font-mono hover:text-white hover:border-cyan-400/40 transition-all"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Admin Login</span>
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500" />
            <span>for Mobile & Web Solutions</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
