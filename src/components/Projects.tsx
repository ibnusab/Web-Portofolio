import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FolderGit2, Github, ExternalLink, Eye, ArrowUpRight, Code, Layers } from 'lucide-react';
import { Project } from '../types';
import { formatImageUrl } from '../utils/imageHelper';

interface ProjectsProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ projects, onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const publishedProjects = projects.filter((p) => p.status === 'published');
  const categories = ['All', 'Mobile', 'Web', 'Desktop', 'AI & Backend'];

  const filteredProjects = selectedCategory === 'All'
    ? publishedProjects
    : publishedProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 bg-[#0a0a0c] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold uppercase tracking-wider">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Selected Works</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Featured <span className="text-gradient">Projects.</span>
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              Koleksi karya aplikasi mobile, sistem web, dan aplikasi desktop yang telah saya kembangkan.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                id={`project-category-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all relative ${
                  selectedCategory === cat
                    ? 'bg-white text-black shadow-lg shadow-white/10'
                    : 'bg-white/5 hover:bg-white/10 text-gray-400 border border-white/10'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Responsive Grid with AnimatePresence & Layout animation */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="bg-[#0a0a0d] rounded-2xl border border-white/10 hover:border-cyan-400/50 transition-colors duration-300 group flex flex-col justify-between overflow-hidden shadow-2xl"
              >
                <div>
                  {/* Photo Grid Thumbnail Container */}
                  <div 
                    onClick={() => onSelectProject(project)}
                    className="relative aspect-video overflow-hidden bg-zinc-950 cursor-pointer"
                  >
                    <motion.img
                      src={formatImageUrl(project.thumbnail)}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="w-full h-full object-cover filter brightness-90 group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-transparent to-transparent opacity-80 pointer-events-none" />
                    
                    {/* Hover Overlay Button */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                      <div className="px-4 py-2 rounded-full bg-cyan-400 text-black font-extrabold text-xs flex items-center gap-1.5 shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        <Eye className="w-4 h-4" />
                        <span>Prinjinjau Project</span>
                      </div>
                    </div>

                    {/* Category Pill */}
                    <div className="absolute top-3 left-3 bg-[#0a0a0d]/90 backdrop-blur-md px-3 py-1 rounded-md border border-white/10 text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
                      {project.category}
                    </div>

                    {/* Featured Badge */}
                    {project.featured && (
                      <div className="absolute top-3 right-3 bg-cyan-400 text-black px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-md">
                        Featured
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-3">
                    <h3 
                      onClick={() => onSelectProject(project)}
                      className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors cursor-pointer"
                    >
                      {project.title}
                    </h3>

                    <p className="text-gray-400 text-xs line-clamp-3 leading-relaxed">
                      {project.shortDescription}
                    </p>

                    {/* Tech Badges */}
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-[11px] font-mono text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons Footer */}
                <div className="p-6 pt-0 mt-2 border-t border-white/5 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition-colors py-2"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Detail Project</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <motion.a
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="GitHub Repository"
                        className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-cyan-400/50 transition-all"
                      >
                        <Github className="w-4 h-4" />
                      </motion.a>
                    )}

                    {project.liveUrl && (
                      <motion.a
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Live Demo"
                        className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </motion.a>
                    )}
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
