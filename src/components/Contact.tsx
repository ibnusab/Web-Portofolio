import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, CheckCircle2, AlertCircle, Github, Linkedin, Instagram, MessageSquare } from 'lucide-react';
import { SocialLink, Profile } from '../types';

interface ContactProps {
  profile: Profile;
  socialLinks: SocialLink[];
  onSendMessage: (formData: { name: string; email: string; subject: string; message: string }) => Promise<{ success: boolean; message: string }>;
}

export const Contact: React.FC<ContactProps> = ({ profile, socialLinks, onSendMessage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFeedback({ type: 'error', text: 'Mohon isi nama, email, dan pesan kamu.' });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await onSendMessage(formData);
      if (res.success) {
        setFeedback({ type: 'success', text: res.message || 'Pesan kamu berhasil dikirim!' });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setFeedback({ type: 'error', text: res.message || 'Gagal mengirim pesan.' });
      }
    } catch (err: any) {
      setFeedback({ type: 'error', text: 'Terjadi kesalahan sistem.' });
    } finally {
      setSubmitting(false);
    }
  };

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
    <section id="contact" className="py-24 bg-[#0a0a0c] border-t border-white/5 relative overflow-hidden">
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
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let's Build Something <span className="text-gradient">Amazing.</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Punya ide proyek, tawaran pekerjaan, atau ingin berkonsultasi? Kirimkan pesan langsung melalui formulir di bawah.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column Contact Cards & Social Links */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-card p-8 rounded-2xl border border-white/10 space-y-6 shadow-xl">
              <h3 className="text-xl font-bold text-white">Hubungi Langsung</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Saya selalu terbuka untuk mendiskusikan proyek baru, ide kreatif, atau peluang pengembangan aplikasi mobile dan web.
              </p>

              <div className="space-y-4 pt-2">
                <motion.a
                  whileHover={{ x: 4, scale: 1.01 }}
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/80 border border-white/5 hover:border-emerald-500/40 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono block">Email Direct</span>
                    <span className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">
                      {profile.email}
                    </span>
                  </div>
                </motion.a>
              </div>

              {/* Social Media Links */}
              <div className="pt-6 border-t border-white/10 space-y-3">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Social Channels
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeSocials.map((social) => {
                    const IconComp = getSocialIcon(social.icon);
                    return (
                      <motion.a
                        key={social.id}
                        whileHover={{ scale: 1.06, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white hover:border-emerald-500/50 transition-colors flex items-center gap-2 text-xs font-medium"
                      >
                        <IconComp className="w-4 h-4 text-emerald-400" />
                        <span>{social.platform}</span>
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column Interactive Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-8 rounded-2xl border border-white/10 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-xl border text-xs flex items-center gap-3 ${
                      feedback.type === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-red-500/10 border-red-500/30 text-red-300'
                    }`}
                  >
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />
                    )}
                    <span>{feedback.text}</span>
                  </motion.div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-zinc-300 block">
                      Nama Lengkap <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-form-name"
                      required
                      placeholder="Nama kamu..."
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors text-sm"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-zinc-300 block">
                      Alamat Email <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-form-email"
                      required
                      placeholder="email@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors text-sm"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-zinc-300 block">
                    Subjek Pesan
                  </label>
                  <input
                    type="text"
                    id="contact-form-subject"
                    placeholder="Contoh: Diskusi Aplikasi Android / Web"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors text-sm"
                  />
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-zinc-300 block">
                    Pesan Detail <span className="text-emerald-400">*</span>
                  </label>
                  <textarea
                    rows={5}
                    id="contact-form-message"
                    required
                    placeholder="Tuliskan ide, pertanyaan, atau detail proyek kamu di sini..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-white/10 text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors text-sm resize-none"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  id="contact-form-submit-btn"
                  disabled={submitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-cyan-500 to-purple-600 text-black font-extrabold text-sm hover:brightness-110 transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Mengirim Pesan...' : 'Send Message'}</span>
                </motion.button>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
