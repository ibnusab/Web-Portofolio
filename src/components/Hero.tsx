import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Download, Sparkles, FolderGit2, Code2, Smartphone, Terminal, CheckCircle2, Shield } from 'lucide-react';
import { Profile } from '../types';
import { formatImageUrl } from '../utils/imageHelper';

interface HeroProps {
  profile: Profile;
  onOpenCVModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, onOpenCVModal }) => {
  // Fallback to 3 photos if profile.avatarUrls is empty
  const defaultPhotos = [
    profile.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"
  ];

  const photos = (profile.avatarUrls && profile.avatarUrls.length > 0)
    ? profile.avatarUrls
    : defaultPhotos;

  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  // Auto-slide every 3.5 seconds
  useEffect(() => {
    if (photos.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % photos.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [photos.length]);

  const photoBadges = [
    { top: 'Mobile Specialist', topIcon: Smartphone, bottom: 'Full Stack', role: 'LEAD DEVELOPER', headline: 'Crafting seamless digital futures.' },
    { top: 'Android & Kotlin', topIcon: Code2, bottom: 'UI/UX Specialist', role: 'MOBILE ARCHITECT', headline: 'Building high-performance native apps.' },
    { top: 'AI Integrations', topIcon: Sparkles, bottom: 'Cloud Systems', role: 'FULL STACK DEV', headline: 'Powering modern intelligent systems.' }
  ];

  const currentBadge = photoBadges[currentPhotoIndex % photoBadges.length];
  const TopIcon = currentBadge.topIcon;

  return (
    <section id="home" className="relative min-h-screen pt-20 lg:pt-24 pb-10 flex items-center bg-[#050505] bg-grid-pattern overflow-hidden">
      {/* Visual Ambient Glows */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-10 w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" 
      />
      <div className="absolute bottom-10 left-1/3 w-[350px] h-[350px] bg-purple-600/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left space-y-6"
          >
            
            {/* Availability Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-cyan-500/5"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span>Available for new projects</span>
            </motion.div>

            {/* Main Title Heading */}
            <div className="space-y-3">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl sm:text-7xl lg:text-8xl font-black leading-[0.85] tracking-tighter text-white"
              >
                IBNU<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                  SABRIAN.
                </span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-xl font-normal pt-2"
              >
                <span className="text-white font-semibold">{profile.role}</span> based in Indonesia. Specialized in building premium mobile experiences and scalable digital systems.
              </motion.p>
            </div>

            {/* Main Bio Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-sm sm:text-base text-gray-400 max-w-2xl leading-relaxed"
            >
              {profile.bio}
            </motion.p>

            {/* Call to Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="pt-2 flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                id="hero-projects-btn"
                className="px-8 py-4 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-xl flex items-center gap-2 hover:bg-cyan-400 hover:text-black transition-colors shadow-lg shadow-white/5"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                id="hero-contact-btn"
                className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-white/10 transition-colors flex items-center gap-2"
              >
                <span>Hire Me</span>
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                id="hero-cv-btn"
                onClick={onOpenCVModal}
                className="px-6 py-4 bg-transparent border border-white/10 text-gray-400 hover:text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:border-cyan-400/40 transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download CV</span>
              </motion.button>
            </motion.div>

            {/* Quick Specs / Pill Features */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="pt-6 border-t border-white/10 w-full grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-gray-400 font-mono"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Android & Mobile</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>Full Stack Systems</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <span>AI Integrations</span>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Column Visual Profile Card Frame (Hanging ID Card Lanyard) */}
          <div className="lg:col-span-5 flex flex-col justify-center items-center relative pt-2 lg:pt-0">
            <div className="absolute w-[300px] sm:w-[360px] h-[300px] sm:h-[360px] bg-blue-600/20 rounded-full blur-[100px] -z-10"></div>
            
            {/* Lanyard Strap / Rope hanging from above */}
            <div className="relative flex flex-col items-center z-20">
              {/* Lanyard Fabric Strap */}
              <div className="w-9 sm:w-10 h-8 sm:h-10 bg-gradient-to-b from-zinc-950 via-[#0a192f] to-zinc-900 border-x border-cyan-500/30 flex items-center justify-center shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(6,182,212,0.15)_50%,transparent_75%)] bg-[length:6px_6px]" />
                <span className="text-[6px] font-mono tracking-widest text-cyan-400 font-bold uppercase rotate-90 whitespace-nowrap select-none opacity-80">
                  ID CARD
                </span>
              </div>

              {/* Metallic Clip Holder */}
              <div className="w-8 h-3.5 bg-gradient-to-r from-zinc-400 via-zinc-100 to-zinc-500 rounded-sm border border-white/60 shadow-md flex items-center justify-center z-30 relative -mt-0.5">
                <div className="w-3.5 h-1.5 bg-zinc-800 rounded-full border border-zinc-600" />
              </div>
            </div>

            {/* Swinging Hanging ID Card */}
            <motion.div 
              animate={{ 
                rotate: [-1.5, 1.5, -1.5],
                y: [-3, 3, -3]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              style={{ transformOrigin: 'top center' }}
              whileHover={{ rotate: 0, scale: 1.02, y: 0 }}
              className="relative p-1 bg-gradient-to-br from-cyan-500/30 via-white/10 to-purple-600/20 rounded-[30px] sm:rounded-[36px] shadow-2xl w-full max-w-[290px] xs:max-w-[320px] sm:max-w-[340px] lg:max-w-[320px] xl:max-w-[340px] -mt-0.5 z-10"
            >
              <div className="bg-[#0A0A0C] rounded-[28px] sm:rounded-[34px] p-4 sm:p-5 flex flex-col justify-end relative overflow-hidden border border-white/10 shadow-2xl">
                
                {/* ID Card Slot Punch Hole */}
                <div className="w-8 sm:w-10 h-2 rounded-full bg-zinc-950 border border-white/20 mx-auto mb-2.5 sm:mb-3 shadow-inner flex items-center justify-center">
                  <div className="w-5 h-1 rounded-full bg-black/80" />
                </div>

                {/* ID Card Header Bar */}
                <div className="flex items-center justify-between pb-2 mb-2 sm:mb-3 border-b border-white/10 text-[10px] font-mono text-zinc-400">
                  <div className="flex items-center gap-1.5 text-cyan-400 font-bold tracking-wider">
                    <Shield className="w-3.5 h-3.5 text-cyan-400" />
                    <span>DEV-PASS #003</span>
                  </div>
                  <div className="flex items-center gap-1 bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20 text-[9px] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    VERIFIED
                  </div>
                </div>

                {/* Photo Carousel Container with True Smooth Crossfade */}
                <div className="relative w-full aspect-[4/4.2] rounded-[20px] sm:rounded-[24px] overflow-hidden mb-3 bg-zinc-950 border border-white/10 group shadow-inner">
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={currentPhotoIndex}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1.0] }}
                      src={formatImageUrl(photos[currentPhotoIndex])}
                      alt={`${profile.name} Photo ${currentPhotoIndex + 1}`}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = defaultPhotos[currentPhotoIndex % defaultPhotos.length];
                      }}
                      className="absolute inset-0 w-full h-full object-cover object-center filter grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                  </AnimatePresence>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-transparent opacity-80 pointer-events-none z-[5]" />
                  
                  {/* Dynamic Floating Badges based on active photo */}
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={`top-badge-${currentPhotoIndex}`}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4 }}
                      className="absolute top-2.5 left-2.5 bg-[#0A0A0C]/90 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-lg text-[9px] sm:text-[10px] font-mono text-cyan-400 flex items-center gap-1.5 shadow-lg z-10"
                    >
                      <TopIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span>{currentBadge.top}</span>
                    </motion.div>
                  </AnimatePresence>

                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={`bottom-badge-${currentPhotoIndex}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.4 }}
                      className="absolute bottom-2.5 right-2.5 bg-[#0A0A0C]/90 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-lg text-[9px] sm:text-[10px] font-mono text-purple-400 flex items-center gap-1.5 shadow-lg z-10"
                    >
                      <Code2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span>{currentBadge.bottom}</span>
                    </motion.div>
                  </AnimatePresence>

                  {/* Photo Counter Badge */}
                  <div className="absolute top-2.5 right-2.5 bg-black/70 backdrop-blur-md text-white font-mono text-[9px] px-2 py-0.5 rounded-full border border-white/10 z-10">
                    {currentPhotoIndex + 1} / {photos.length}
                  </div>
                </div>

                {/* ID Card Footer Text & Indicator */}
                <div className="relative z-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`text-content-${currentPhotoIndex}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.4 }}
                    >
                      <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-cyan-400 font-extrabold mb-0.5">
                        {currentBadge.role}
                      </div>
                      <div className="text-base sm:text-lg font-bold mb-2 leading-tight text-white min-h-[1.5rem]">
                        {currentBadge.headline}
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* The Lines / Dashes Indicator (Clickable Pagination for Photos) */}
                  <div className="flex items-center gap-2 pt-0.5">
                    {photos.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentPhotoIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          currentPhotoIndex === idx
                            ? 'w-7 sm:w-8 bg-cyan-400 shadow-md shadow-cyan-400/50'
                            : 'w-2 sm:w-2.5 bg-white/20 hover:bg-white/50'
                        }`}
                        title={`Lihat Foto ${idx + 1}`}
                      />
                    ))}
                    <span className="text-[9px] font-mono text-zinc-500 ml-auto uppercase">Auto-Slide</span>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
