import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { Experience } from '../types';

interface ExperienceProps {
  experiences: Experience[];
}

export const ExperienceSection: React.FC<ExperienceProps> = ({ experiences }) => {
  const publishedExperiences = experiences.filter((e) => e.status === 'published');

  return (
    <section id="experience" className="py-24 bg-[#050505] border-t border-white/5 relative overflow-hidden">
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
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Journey</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Work & Project <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Rekam jejak pengalaman profesional, proyek freelance, dan pengembangan sistem software.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l border-zinc-800 space-y-12">
          {publishedExperiences.map((exp, index) => (
            <motion.div 
              key={exp.id || index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              
              {/* Timeline Indicator Dot */}
              <motion.div 
                whileHover={{ scale: 1.4 }}
                className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-zinc-950 border-2 border-emerald-500 group-hover:bg-emerald-400 transition-all shadow-glow" 
              />

              <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-emerald-500/40 transition-colors duration-300 space-y-4 shadow-xl">
                
                {/* Position & Dates Header */}
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/5 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {exp.position}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-zinc-400 mt-1">
                      <span className="font-semibold text-zinc-200">{exp.company}</span>
                      <span className="text-zinc-600">•</span>
                      <span className="flex items-center gap-1 text-xs">
                        <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-xs font-mono text-emerald-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {exp.startDate} - {exp.isCurrent ? 'Present' : exp.endDate}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-zinc-300 text-sm leading-relaxed">
                  {exp.description}
                </p>

                {/* Tech Badges */}
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  {exp.technologies.map((tech, tIdx) => (
                    <motion.span
                      key={tIdx}
                      whileHover={{ scale: 1.05 }}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-zinc-900 text-zinc-300 border border-white/5 hover:border-emerald-500/30 transition-colors"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
