import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Award, Calendar } from 'lucide-react';
import { Certificate } from '../types';
import { formatImageUrl } from '../utils/imageHelper';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl bg-[#0d0d10] border border-white/10 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-zinc-950">
              <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
                <Award className="w-4 h-4" />
                <span>Prinjinjau Sertifikat</span>
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-xl bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto space-y-6">
              <div className="relative rounded-xl overflow-hidden bg-zinc-950 border border-white/10 flex justify-center">
                <img
                  src={formatImageUrl(certificate.image)}
                  alt={certificate.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] object-contain w-auto"
                />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-white">{certificate.title}</h2>
                <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                  <span className="font-semibold text-zinc-200">Issuer: {certificate.issuer}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 font-mono text-amber-400">
                    <Calendar className="w-3.5 h-3.5" />
                    {certificate.issueDate}
                  </span>
                </div>
                {certificate.description && (
                  <p className="text-zinc-300 text-xs leading-relaxed pt-2">
                    {certificate.description}
                  </p>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-white/10 bg-zinc-950 flex items-center justify-between">
              {certificate.credentialUrl ? (
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-amber-500 text-black font-bold text-xs flex items-center gap-1.5 hover:bg-amber-400"
                >
                  <span>Verifikasi Kredensial URL</span>
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              ) : (
                <div />
              )}

              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-zinc-900 text-zinc-400 text-xs hover:text-white"
              >
                Tutup
              </button>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
