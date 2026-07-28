import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Smartphone, Database, Server, Terminal, Flame, Layers, Layout, Code2, GitBranch, AppWindow, Bot } from 'lucide-react';
import { Skill } from '../types';

interface TechStackProps {
  skills: Skill[];
}

export const TechStack: React.FC<TechStackProps> = ({ skills }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const activeSkills = skills.filter((s) => s.status === 'active');
  const categories = ['All', 'Mobile', 'Backend', 'Database', 'Frontend', 'AI & Tools'];

  const filteredSkills = selectedCategory === 'All'
    ? activeSkills
    : activeSkills.filter((s) => s.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'smartphone': return Smartphone;
      case 'flame': return Flame;
      case 'database': return Database;
      case 'server': return Server;
      case 'terminal': return Terminal;
      case 'cpu': return Cpu;
      case 'layout': return Layout;
      case 'gitbranch': return GitBranch;
      case 'code2': return Code2;
      case 'layers': return Layers;
      case 'appwindow': return AppWindow;
      default: return Bot;
    }
  };

  return (
    <section id="skills" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-12 space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technologies</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Technological <span className="text-gradient">Foundation</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Teknologi, bahasa pemrograman, dan framework yang saya kuasai untuk merealisasikan sistem digital yang handal.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              id={`skill-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setSelectedCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                selectedCategory === cat
                  ? 'bg-white text-black shadow-lg shadow-white/10'
                  : 'bg-white/5 hover:bg-white/10 text-gray-400 border border-white/10'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const IconComponent = getIcon(skill.icon);
              return (
                <motion.div
                  layout
                  key={skill.id}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="bg-[#0a0a0d] p-5 rounded-2xl border border-white/10 hover:border-cyan-400/50 transition-colors duration-300 group flex flex-col justify-between shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500/10 transition-all">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded-md bg-white/5 text-gray-400 border border-white/10">
                        {skill.category}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Level Bar Indicator */}
                  <div className="mt-4 pt-3 border-t border-white/5 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-gray-400">
                      <span>Proficiency</span>
                      <span className="font-mono font-bold text-cyan-400">{skill.level}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
                      <motion.div
                        initial={{ width: '0%' }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
