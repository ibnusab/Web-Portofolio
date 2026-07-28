import React from 'react';
import { motion } from 'motion/react';
import { User, MapPin, Target, Award, Code, CheckCircle, Flame, Layers } from 'lucide-react';
import { Profile } from '../types';

interface AboutProps {
  profile: Profile;
}

export const About: React.FC<AboutProps> = ({ profile }) => {
  const principles = [
    { title: 'Modern Architecture', desc: 'Memanfaatkan clean code, modular, dan best practices terbaru.' },
    { title: 'Scalable Systems', desc: 'Perancangan basis data dan REST API yang siap bertumbuh.' },
    { title: 'Responsive Design', desc: 'Tampilan sempurna di layar smartphone, tablet, hingga desktop.' },
    { title: 'User Centric', desc: 'Pengalaman pengguna yang intuitif, cepat, dan minim hambatan.' },
    { title: 'Maintainable Code', desc: 'Struktur kode terorganisir yang mudah dikembangkan di masa depan.' },
  ];

  const stats = [
    { label: 'Projects Completed', value: `${profile.completedProjectsCount}+`, icon: Code, color: 'text-emerald-400' },
    { label: 'Technologies Stack', value: `${profile.technologiesCount}+`, icon: Layers, color: 'text-cyan-400' },
    { label: 'Years Learning', value: `${profile.yearsLearning}+ Yrs`, icon: Flame, color: 'text-purple-400' },
    { label: 'Certificates', value: `${profile.certificatesCount}+`, icon: Award, color: 'text-amber-400' },
  ];

  return (
    <section id="about" className="py-24 bg-[#0a0a0c] border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider">
            <User className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Membangun Solusi Digital dengan <span className="text-gradient">Presisi Kode</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Mengenal lebih dalam perjalanan pengembangan software, fokus keahlian, dan nilai utama yang saya bawa dalam setiap proyek.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Story & Metadata Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-6 border border-white/10">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span>Profil & Visi Pengembang</span>
              </h3>
              <p className="text-zinc-300 leading-relaxed text-sm sm:text-base">
                {profile.bio}
              </p>

              {/* Quick Metadata Table */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs sm:text-sm">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/60 border border-white/5">
                  <User className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase">Name</span>
                    <span className="font-semibold text-white">{profile.name}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/60 border border-white/5">
                  <Target className="w-4 h-4 text-cyan-400 shrink-0" />
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase">Role</span>
                    <span className="font-semibold text-white">Android & Full Stack</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/60 border border-white/5">
                  <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase">Location</span>
                    <span className="font-semibold text-white">{profile.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-900/60 border border-white/5">
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <div>
                    <span className="text-zinc-500 block text-[10px] uppercase">Focus</span>
                    <span className="font-semibold text-white">Mobile, Web & AI</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Principles Cards */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">
                Prinsip Pengembangan
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {principles.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                    className="p-3.5 rounded-xl bg-zinc-900/40 border border-white/5 flex items-start gap-3 transition-colors"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <h5 className="text-xs font-bold text-white">{item.title}</h5>
                      <p className="text-[11px] text-zinc-400 mt-0.5">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Stats Grid Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {stats.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col justify-between hover:border-cyan-400/50 transition-all group shadow-xl"
                >
                  <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <IconComp className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-zinc-400 font-medium">{stat.label}</div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
};
