import React from 'react';
import { motion } from 'motion/react';
import { Award, ExternalLink, Calendar, Maximize2 } from 'lucide-react';
import { Certificate } from '../types';
import { formatImageUrl } from '../utils/imageHelper';

interface CertificatesProps {
  certificates: Certificate[];
  onSelectCertificate: (cert: Certificate) => void;
}

export const CertificatesSection: React.FC<CertificatesProps> = ({
  certificates,
  onSelectCertificate,
}) => {
  const publishedCertificates = certificates.filter((c) => c.status === 'published');

  return (
    <section id="certificates" className="py-24 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Certificates & <span className="text-gradient">Achievements</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Bukti kualifikasi profesional, sertifikasi keahlian, dan penghargaan pemrograman yang telah diraih.
          </p>
        </motion.div>

        {/* Certificates Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publishedCertificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.01 }}
              className="glass-card rounded-2xl border border-white/10 hover:border-amber-500/40 transition-colors duration-300 group overflow-hidden flex flex-col justify-between shadow-2xl"
            >
              <div>
                {/* Certificate Image Frame */}
                <div
                  onClick={() => onSelectCertificate(cert)}
                  className="relative aspect-[4/3] bg-zinc-950 overflow-hidden cursor-pointer"
                >
                  <motion.img
                    src={formatImageUrl(cert.image)}
                    alt={cert.title}
                    referrerPolicy="no-referrer"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover filter brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d10] via-transparent to-transparent opacity-80 pointer-events-none" />
                  
                  {/* Expand Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <motion.span 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-3 rounded-full bg-amber-500 text-black shadow-lg"
                    >
                      <Maximize2 className="w-5 h-5" />
                    </motion.span>
                  </div>

                  <div className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 text-[10px] font-mono text-amber-400">
                    Sertifikat Resmi
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 
                    onClick={() => onSelectCertificate(cert)}
                    className="text-base font-bold text-white group-hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {cert.title}
                  </h3>

                  <div className="text-xs text-zinc-400 space-y-1">
                    <p className="font-medium text-zinc-300">{cert.issuer}</p>
                    <p className="flex items-center gap-1 text-[11px] font-mono text-zinc-500">
                      <Calendar className="w-3 h-3" />
                      Issued: {cert.issueDate}
                    </p>
                  </div>

                  {cert.description && (
                    <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed pt-1">
                      {cert.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Credential Action Footer */}
              <div className="p-6 pt-0 border-t border-white/5 flex items-center justify-between">
                <button
                  onClick={() => onSelectCertificate(cert)}
                  className="text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                >
                  Prinjinjau Sertifikat
                </button>

                {cert.credentialUrl && (
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white hover:border-amber-500/50 transition-all flex items-center gap-1 text-xs"
                    title="Verify Credential"
                  >
                    <span>Verify</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </motion.a>
                )}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
