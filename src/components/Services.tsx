import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, AppWindow, Globe, Bot, Sparkles, Code2, ArrowUpRight } from 'lucide-react';
import { Service } from '../types';

interface ServicesProps {
  services: Service[];
}

export const Services: React.FC<ServicesProps> = ({ services }) => {
  const activeServices = services.filter((s) => s.status === 'active');

  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'smartphone': return Smartphone;
      case 'appwindow': return AppWindow;
      case 'globe': return Globe;
      case 'bot': return Bot;
      default: return Code2;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#0a0a0c] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Beyond <span className="text-gradient">Just Coding</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Memberikan solusi perangkat lunak yang komprehensif, terstruktur, dan disesuaikan dengan kebutuhan bisnis dan pengguna.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeServices.map((service, index) => {
            const IconComp = getIcon(service.icon);
            return (
              <motion.div
                key={service.id || index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="glass-card p-8 rounded-2xl border border-white/10 hover:border-cyan-500/40 transition-colors duration-300 group flex flex-col justify-between relative overflow-hidden shadow-2xl"
              >
                {/* Subtle Accent Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-bl-full pointer-events-none group-hover:bg-cyan-500/10 transition-colors" />

                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:text-emerald-400 transition-all shadow-md">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-zinc-500 bg-zinc-900 px-3 py-1 rounded-full border border-white/5">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs font-medium text-zinc-400 group-hover:text-white transition-colors">
                  <span>Learn More</span>
                  <ArrowUpRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
