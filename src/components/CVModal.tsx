import React from 'react';
import { X, Printer, Download, Mail, MapPin, Globe, CheckCircle } from 'lucide-react';
import { CMSData } from '../types';

interface CVModalProps {
  cmsData: CMSData;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ cmsData, onClose }) => {
  const { profile, skills, experiences, projects, certificates } = cmsData;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-[#0d0d10] border border-white/10 rounded-2xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col">
        
        {/* Header Control */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-zinc-950">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white text-sm">Curriculum Vitae (CV)</span>
            <span className="text-xs text-emerald-400 font-mono">Ibnu Sabrian</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-500 text-black font-bold text-xs flex items-center gap-1.5 hover:bg-emerald-400 transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Container */}
        <div className="p-8 overflow-y-auto space-y-8 bg-zinc-950 text-zinc-200 text-sm">
          
          {/* Header Section */}
          <div className="border-b border-zinc-800 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">{profile.name}</h1>
              <p className="text-emerald-400 font-mono font-semibold text-sm mt-1">{profile.role}</p>
              <p className="text-zinc-400 text-xs mt-2 max-w-xl">{profile.bio}</p>
            </div>

            <div className="text-xs space-y-1.5 text-zinc-400 font-mono bg-zinc-900 p-4 rounded-xl border border-white/5">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span>{profile.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-purple-400" />
                <span>github.com/ibnusab</span>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 border-b border-zinc-800 pb-1">
              Technical Core Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.filter(s => s.status === 'active').map(s => (
                <span key={s.id} className="px-2.5 py-1 rounded bg-zinc-900 border border-white/10 text-xs font-mono text-zinc-300">
                  {s.name} ({s.level}%)
                </span>
              ))}
            </div>
          </div>

          {/* Work Experience */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 border-b border-zinc-800 pb-1">
              Work & Development Experience
            </h3>
            <div className="space-y-4">
              {experiences.filter(e => e.status === 'published').map(exp => (
                <div key={exp.id} className="space-y-1 bg-zinc-900/50 p-4 rounded-xl border border-white/5">
                  <div className="flex justify-between items-start font-bold text-white text-sm">
                    <span>{exp.position} — <span className="text-emerald-400">{exp.company}</span></span>
                    <span className="text-xs font-mono text-zinc-400">{exp.startDate} - {exp.isCurrent ? 'Present' : exp.endDate}</span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">{exp.description}</p>
                  <div className="pt-2 flex flex-wrap gap-1">
                    {exp.technologies.map((t, idx) => (
                      <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950 text-zinc-400 border border-white/5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Projects */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 border-b border-zinc-800 pb-1">
              Featured Software Projects
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {projects.filter(p => p.status === 'published').map(p => (
                <div key={p.id} className="p-3 bg-zinc-900/40 rounded-xl border border-white/5 space-y-1">
                  <div className="font-bold text-white text-xs flex justify-between">
                    <span>{p.title}</span>
                    <span className="text-[10px] font-mono text-cyan-400">{p.category}</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 line-clamp-2">{p.shortDescription}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 border-b border-zinc-800 pb-1">
              Certifications & Credentials
            </h3>
            <div className="space-y-2 text-xs">
              {certificates.filter(c => c.status === 'published').map(c => (
                <div key={c.id} className="flex justify-between text-zinc-300 bg-zinc-900/30 p-2.5 rounded-lg border border-white/5">
                  <span className="font-semibold">{c.title} ({c.issuer})</span>
                  <span className="font-mono text-amber-400">{c.issueDate}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
