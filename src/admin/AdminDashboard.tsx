import React, { useState } from 'react';
import {
  X, Shield, LayoutDashboard, User, Cpu, Sparkles, Briefcase, FolderGit2,
  Award, MessageSquare, Share2, Plus, Trash2, Edit2, Check, RefreshCw, Save,
  Eye, CheckCircle2, AlertCircle, LogOut, Download, Upload, ExternalLink, Image as ImageIcon
} from 'lucide-react';
import { CMSData, Profile, Skill, Service, Experience, Project, Certificate, ContactMessage, SocialLink } from '../types';
import { formatImageUrl, compressImage } from '../utils/imageHelper';

interface AdminDashboardProps {
  cmsData: CMSData;
  onUpdateCMSData: (newData: CMSData) => Promise<boolean>;
  onResetCMSData: () => Promise<boolean>;
  onLogout: () => void;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  cmsData,
  onUpdateCMSData,
  onResetCMSData,
  onLogout,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'profile' | 'skills' | 'services' | 'experiences' | 'projects' | 'certificates' | 'messages' | 'socials'>('dashboard');
  const [data, setData] = useState<CMSData>(cmsData);
  const [localProfile, setLocalProfile] = useState<Profile>(cmsData.profile);
  const [saving, setSaving] = useState(false);
  const [messageNotice, setMessageNotice] = useState<string | null>(null);

  const isProfileEditedRef = React.useRef(false);

  React.useEffect(() => {
    setData(cmsData);
    // Only update localProfile if the user hasn't edited profile locally
    if (!isProfileEditedRef.current) {
      setLocalProfile(cmsData.profile);
    }
  }, [cmsData]);

  const saveChanges = async (updated: CMSData) => {
    setData(updated);
    setSaving(true);
    const success = await onUpdateCMSData(updated);
    setSaving(false);
    if (success) {
      setMessageNotice('Perubahan berhasil disimpan ke database!');
      setTimeout(() => setMessageNotice(null), 3000);
    }
  };

  const handleReset = async () => {
    if (window.confirm('Apakah Anda yakin ingin mengembalikan seluruh data ke Seed Awal Ibnu Sabrian?')) {
      const ok = await onResetCMSData();
      if (ok) {
        isProfileEditedRef.current = false;
        setMessageNotice('Database berhasil direset ke versi seed!');
        setTimeout(() => setMessageNotice(null), 3000);
      }
    }
  };

  const unreadMessagesCount = data.contacts.filter((m) => m.status === 'unread').length;

  // --- Profile Handler (Local State + Manual Save Button) ---
  const handleLocalProfileChange = (field: keyof Profile, value: any) => {
    isProfileEditedRef.current = true;
    setLocalProfile((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'avatarUrls' && Array.isArray(value) && value[0]) {
        updated.avatarUrl = value[0];
      }
      return updated;
    });
  };

  const handleSaveProfile = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    await saveChanges({ ...data, profile: localProfile });
    isProfileEditedRef.current = false;
  };

  // --- Skill Handlers ---
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const handleSaveSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill) return;
    let newSkills = [...data.skills];
    const index = newSkills.findIndex((s) => s.id === editingSkill.id);
    if (index >= 0) {
      newSkills[index] = editingSkill;
    } else {
      newSkills.push(editingSkill);
    }
    saveChanges({ ...data, skills: newSkills });
    setEditingSkill(null);
  };
  const handleDeleteSkill = (id: string) => {
    if (window.confirm('Hapus skill ini?')) {
      saveChanges({ ...data, skills: data.skills.filter((s) => s.id !== id) });
    }
  };

  // --- Service Handlers ---
  const [editingService, setEditingService] = useState<Service | null>(null);
  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    let newServices = [...data.services];
    const index = newServices.findIndex((s) => s.id === editingService.id);
    if (index >= 0) {
      newServices[index] = editingService;
    } else {
      newServices.push(editingService);
    }
    saveChanges({ ...data, services: newServices });
    setEditingService(null);
  };
  const handleDeleteService = (id: string) => {
    if (window.confirm('Hapus service ini?')) {
      saveChanges({ ...data, services: data.services.filter((s) => s.id !== id) });
    }
  };

  // --- Experience Handlers ---
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
  const handleSaveExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExperience) return;
    let newExps = [...data.experiences];
    const index = newExps.findIndex((eItem) => eItem.id === editingExperience.id);
    if (index >= 0) {
      newExps[index] = editingExperience;
    } else {
      newExps.push(editingExperience);
    }
    saveChanges({ ...data, experiences: newExps });
    setEditingExperience(null);
  };
  const handleDeleteExperience = (id: string) => {
    if (window.confirm('Hapus pengalaman ini?')) {
      saveChanges({ ...data, experiences: data.experiences.filter((eItem) => eItem.id !== id) });
    }
  };

  // --- Project Handlers ---
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    let newProjects = [...data.projects];
    const index = newProjects.findIndex((p) => p.id === editingProject.id);
    if (index >= 0) {
      newProjects[index] = editingProject;
    } else {
      newProjects.push(editingProject);
    }
    saveChanges({ ...data, projects: newProjects });
    setEditingProject(null);
  };
  const handleDeleteProject = (id: string) => {
    if (window.confirm('Hapus project ini?')) {
      saveChanges({ ...data, projects: data.projects.filter((p) => p.id !== id) });
    }
  };

  // --- Certificate Handlers ---
  const [editingCertificate, setEditingCertificate] = useState<Certificate | null>(null);
  const handleSaveCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCertificate) return;
    let newCerts = [...data.certificates];
    const index = newCerts.findIndex((c) => c.id === editingCertificate.id);
    if (index >= 0) {
      newCerts[index] = editingCertificate;
    } else {
      newCerts.push(editingCertificate);
    }
    saveChanges({ ...data, certificates: newCerts });
    setEditingCertificate(null);
  };
  const handleDeleteCertificate = (id: string) => {
    if (window.confirm('Hapus sertifikat ini?')) {
      saveChanges({ ...data, certificates: data.certificates.filter((c) => c.id !== id) });
    }
  };

  // --- Messages Handlers ---
  const handleMarkMessageRead = (id: string) => {
    const updated = data.contacts.map((m) =>
      m.id === id ? { ...m, status: 'read' as const } : m
    );
    saveChanges({ ...data, contacts: updated });
  };
  const handleDeleteMessage = (id: string) => {
    if (window.confirm('Hapus pesan kontak ini?')) {
      saveChanges({ ...data, contacts: data.contacts.filter((m) => m.id !== id) });
    }
  };

  // --- Social Links Handlers ---
  const [editingSocial, setEditingSocial] = useState<SocialLink | null>(null);
  const handleSaveSocial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSocial) return;
    let newSocials = [...data.socialLinks];
    const index = newSocials.findIndex((s) => s.id === editingSocial.id);
    if (index >= 0) {
      newSocials[index] = editingSocial;
    } else {
      newSocials.push(editingSocial);
    }
    saveChanges({ ...data, socialLinks: newSocials });
    setEditingSocial(null);
  };
  const handleDeleteSocial = (id: string) => {
    if (window.confirm('Hapus link sosial ini?')) {
      saveChanges({ ...data, socialLinks: data.socialLinks.filter((s) => s.id !== id) });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex bg-[#050505] text-white animate-fadeIn">
      {/* Sidebar Navigation */}
      <div className="w-64 bg-[#0a0a0d] border-r border-white/10 flex flex-col justify-between p-4 hidden md:flex">
        <div className="space-y-6">
          <div className="flex items-center gap-3 px-2 py-3 border-b border-white/10">
            <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-black font-extrabold font-mono text-sm">
              CMS
            </div>
            <div>
              <h2 className="font-bold text-sm text-white">{data.profile.name}</h2>
              <p className="text-[10px] text-emerald-400 font-mono">Portfolio Control Panel</p>
            </div>
          </div>

          <nav className="space-y-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'profile', label: 'Profile Info', icon: User },
              { id: 'skills', label: 'Skills & Tech', icon: Cpu },
              { id: 'services', label: 'Services', icon: Sparkles },
              { id: 'experiences', label: 'Experiences', icon: Briefcase },
              { id: 'projects', label: 'Projects', icon: FolderGit2 },
              { id: 'certificates', label: 'Certificates', icon: Award },
              { id: 'messages', label: 'Messages', icon: MessageSquare, badge: unreadMessagesCount },
              { id: 'socials', label: 'Social Links', icon: Share2 },
            ].map((nav) => {
              const IconComp = nav.icon;
              return (
                <button
                  key={nav.id}
                  onClick={() => setActiveTab(nav.id as any)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    activeTab === nav.id
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <IconComp className="w-4 h-4" />
                    <span>{nav.label}</span>
                  </div>
                  {nav.badge ? (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-black text-[10px] font-bold">
                      {nav.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-white/10 space-y-2">
          <button
            onClick={handleReset}
            className="w-full py-2 px-3 rounded-xl bg-zinc-900 hover:bg-red-500/10 hover:text-red-400 text-zinc-400 text-xs border border-white/5 flex items-center gap-2 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Database Seed</span>
          </button>

          <button
            onClick={onLogout}
            className="w-full py-2 px-3 rounded-xl bg-red-500/20 text-red-300 hover:bg-red-500/30 text-xs font-semibold flex items-center gap-2 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout CMS</span>
          </button>
        </div>
      </div>

      {/* Main Admin Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top bar */}
        <div className="h-16 border-b border-white/10 px-6 flex items-center justify-between bg-[#0a0a0d]">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono uppercase text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
              {activeTab}
            </span>
            <span className="text-xs text-zinc-400 hidden sm:inline">Kelola isi website tanpa edit kode</span>
          </div>

          <div className="flex items-center gap-3">
            {saving && (
              <span className="text-xs text-cyan-400 animate-pulse font-mono flex items-center gap-1">
                <RefreshCw className="w-3 h-3 animate-spin" /> Menyimpan...
              </span>
            )}

            {messageNotice && (
              <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/30 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> {messageNotice}
              </span>
            )}

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-white text-black font-bold text-xs hover:bg-zinc-200 transition-all"
            >
              Prinjinjau Website
            </button>
          </div>
        </div>

        {/* Scrollable CMS Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-[#050505]">

          {/* TAB 1: DASHBOARD OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="glass-card p-5 rounded-2xl border border-white/10">
                  <div className="text-zinc-400 text-xs">Total Projects</div>
                  <div className="text-3xl font-extrabold text-white mt-2">{data.projects.length}</div>
                </div>
                <div className="glass-card p-5 rounded-2xl border border-white/10">
                  <div className="text-zinc-400 text-xs">Total Skills</div>
                  <div className="text-3xl font-extrabold text-white mt-2">{data.skills.length}</div>
                </div>
                <div className="glass-card p-5 rounded-2xl border border-white/10">
                  <div className="text-zinc-400 text-xs">Certificates</div>
                  <div className="text-3xl font-extrabold text-white mt-2">{data.certificates.length}</div>
                </div>
                <div className="glass-card p-5 rounded-2xl border border-white/10">
                  <div className="text-zinc-400 text-xs">Messages (Unread)</div>
                  <div className="text-3xl font-extrabold text-emerald-400 mt-2">{unreadMessagesCount}</div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
                <h3 className="font-bold text-white text-sm">Quick Actions</h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => { setActiveTab('projects'); setEditingProject({ id: 'proj-' + Date.now(), title: '', slug: '', category: 'Mobile', shortDescription: '', fullDescription: '', thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c', technologies: ['Kotlin'], featured: false, status: 'published', createdAt: new Date().toISOString().split('T')[0] }); }}
                    className="px-4 py-2.5 rounded-xl bg-emerald-500 text-black font-bold text-xs flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Tambah Project Baru
                  </button>

                  <button
                    onClick={() => { setActiveTab('skills'); setEditingSkill({ id: 'sk-' + Date.now(), name: '', category: 'Mobile', icon: 'Smartphone', level: 85, status: 'active', sortOrder: data.skills.length + 1 }); }}
                    className="px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-white font-semibold text-xs flex items-center gap-2 hover:border-emerald-500/50 transition-all"
                  >
                    <Plus className="w-4 h-4" /> Tambah Skill
                  </button>

                  <button
                    onClick={() => { setActiveTab('services'); setEditingService({ id: 'srv-' + Date.now(), title: '', description: '', icon: 'Smartphone', category: 'Development', status: 'active' }); }}
                    className="px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-white font-semibold text-xs flex items-center gap-2 hover:border-emerald-500/50 transition-all"
                  >
                    <Plus className="w-4 h-4" /> Tambah Service
                  </button>

                  <button
                    onClick={() => { setActiveTab('experiences'); setEditingExperience({ id: 'exp-' + Date.now(), position: '', company: '', location: 'Indonesia', startDate: '2023', endDate: 'Present', isCurrent: true, description: '', technologies: ['Android', 'Kotlin'], status: 'published' }); }}
                    className="px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-white font-semibold text-xs flex items-center gap-2 hover:border-emerald-500/50 transition-all"
                  >
                    <Plus className="w-4 h-4" /> Tambah Experience
                  </button>

                  <button
                    onClick={() => { setActiveTab('certificates'); setEditingCertificate({ id: 'cert-' + Date.now(), title: '', issuer: 'Dicoding Indonesia', issueDate: new Date().getFullYear().toString(), image: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754', credentialUrl: '', description: '', status: 'published' }); }}
                    className="px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-white font-semibold text-xs flex items-center gap-2 hover:border-emerald-500/50 transition-all"
                  >
                    <Plus className="w-4 h-4" /> Tambah Certificate
                  </button>

                  <button
                    onClick={() => { setActiveTab('socials'); setEditingSocial({ id: 'soc-' + Date.now(), platform: '', url: 'https://', icon: 'Globe', status: 'active' }); }}
                    className="px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-white font-semibold text-xs flex items-center gap-2 hover:border-emerald-500/50 transition-all"
                  >
                    <Plus className="w-4 h-4" /> Tambah Social Link
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROFILE */}
          {activeTab === 'profile' && (() => {
            const currentPhotos = (localProfile.avatarUrls && localProfile.avatarUrls.length > 0)
              ? localProfile.avatarUrls
              : [
                  localProfile.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"
                ];

            return (
              <form onSubmit={handleSaveProfile} className="glass-card p-6 rounded-2xl border border-white/10 space-y-6 max-w-4xl">
                {/* Header with Title and Save Button */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                  <div>
                    <h3 className="font-bold text-white text-base">Kelola Profil Ibnu Sabrian</h3>
                    <p className="text-xs text-zinc-400">Edit informasi profil dan foto ID Card. Klik tombol Simpan untuk menerapkan perubahan ke website.</p>
                  </div>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Save className="w-4 h-4" />
                    <span>{saving ? 'Menyimpan...' : 'Simpan Perubahan Profile'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Nama Lengkap</label>
                    <input
                      type="text"
                      value={localProfile.name}
                      onChange={(e) => handleLocalProfileChange('name', e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Role Utama</label>
                    <input
                      type="text"
                      value={localProfile.role}
                      onChange={(e) => handleLocalProfileChange('role', e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Lokasi</label>
                    <input
                      type="text"
                      value={localProfile.location}
                      onChange={(e) => handleLocalProfileChange('location', e.target.value)}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Avatar Utama</label>
                    <div className="flex items-center gap-3">
                      {localProfile.avatarUrl && (
                        <img
                          src={formatImageUrl(localProfile.avatarUrl)}
                          alt="Avatar Preview"
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-xl object-cover border border-white/10 bg-zinc-900"
                        />
                      )}
                      <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-all shadow-sm">
                        <Upload className="w-4 h-4 text-cyan-400" />
                        <span>Upload Avatar dari HP / PC</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              try {
                                const base64 = await compressImage(file, 1000, 0.85);
                                handleLocalProfileChange('avatarUrl', base64);
                              } catch (err) {
                                console.error("Gagal mengupload avatar:", err);
                              }
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-zinc-400 block mb-1">Short Description (Hero)</label>
                  <input
                    type="text"
                    value={localProfile.shortDescription}
                    onChange={(e) => handleLocalProfileChange('shortDescription', e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs text-zinc-400 block mb-1">Biography / About Text</label>
                  <textarea
                    rows={4}
                    value={localProfile.bio}
                    onChange={(e) => handleLocalProfileChange('bio', e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* CRUD SECTION FOR 3 ID CARD HERO PHOTOS */}
                <div className="pt-6 border-t border-white/10 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-white text-sm flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-cyan-400" />
                        <span>Kelola Foto ID Card Hero (CRUD & Auto-Slideshow)</span>
                      </h4>
                      <p className="text-xs text-zinc-400">
                        Foto-foto ini akan tampil bergantian secara otomatis pada ID Card gantung. Silakan upload file foto dari HP atau PC Anda!
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const newArray = [...currentPhotos, "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"];
                        handleLocalProfileChange('avatarUrls', newArray);
                        if (newArray[0]) handleLocalProfileChange('avatarUrl', newArray[0]);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-bold flex items-center gap-1.5 hover:bg-cyan-500/30 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" /> Tambah Foto ID Card
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    {currentPhotos.map((url, index) => (
                      <div key={index} className="p-3 bg-zinc-950 rounded-2xl border border-white/10 space-y-2.5 relative group">
                        <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
                          <span className="text-cyan-400 font-bold">Foto #{index + 1}</span>
                          {currentPhotos.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                const updated = currentPhotos.filter((_, i) => i !== index);
                                handleLocalProfileChange('avatarUrls', updated);
                                if (updated[0]) handleLocalProfileChange('avatarUrl', updated[0]);
                              }}
                              className="text-red-400 hover:text-red-300 p-1 rounded-lg bg-red-500/10 hover:bg-red-500/20 transition-colors"
                              title="Hapus foto ini"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        <div className="w-full aspect-[4/5] rounded-xl overflow-hidden bg-zinc-900 border border-white/10 relative">
                          <img
                            src={formatImageUrl(url)}
                            alt={`Preview Foto ${index + 1}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80';
                            }}
                          />
                          <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/80 text-[10px] text-cyan-400 font-mono border border-white/10">
                            Slot #{index + 1}
                          </div>
                        </div>

                        <div className="pt-1">
                          <label className="cursor-pointer w-full text-center py-2.5 px-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-xs text-cyan-300 font-bold flex items-center justify-center gap-2 transition-all shadow-sm shadow-cyan-500/10">
                            <Upload className="w-3.5 h-3.5 text-cyan-400" />
                            <span>Upload Foto (HP / PC)</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  try {
                                    const base64Url = await compressImage(file, 1200, 0.85);
                                    if (base64Url) {
                                      const updated = [...currentPhotos];
                                      updated[index] = base64Url;
                                      handleLocalProfileChange('avatarUrls', updated);
                                      if (index === 0) handleLocalProfileChange('avatarUrl', base64Url);
                                    }
                                  } catch (err) {
                                    console.error("Gagal mengompresi gambar:", err);
                                  }
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-zinc-400">
                    * Perubahan tidak akan tersimpan secara otomatis sampai Anda menekan tombol di samping.
                  </span>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Save className="w-4 h-4" />
                    <span>{saving ? 'Menyimpan Profile...' : 'Simpan Perubahan Profile'}</span>
                  </button>
                </div>
              </form>
            );
          })()}

          {/* TAB 3: SKILLS CRUD */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-base">Skills Management</h3>
                <button
                  onClick={() => setEditingSkill({ id: 'sk-' + Date.now(), name: '', category: 'Mobile', icon: 'Smartphone', level: 85, status: 'active', sortOrder: data.skills.length + 1 })}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Tambah Skill
                </button>
              </div>

              {editingSkill && (
                <form onSubmit={handleSaveSkill} className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
                  <h4 className="font-bold text-emerald-400 text-sm">
                    {data.skills.some((s) => s.id === editingSkill.id) ? 'Edit Skill' : 'Tambah Skill Baru'}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Nama Skill</label>
                      <input
                        type="text"
                        required
                        value={editingSkill.name}
                        onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Kategori</label>
                      <select
                        value={editingSkill.category}
                        onChange={(e) => setEditingSkill({ ...editingSkill, category: e.target.value as any })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      >
                        <option value="Mobile">Mobile</option>
                        <option value="Backend">Backend</option>
                        <option value="Frontend">Frontend</option>
                        <option value="Database">Database</option>
                        <option value="AI & Tools">AI & Tools</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Level Proficiency (0-100%)</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={editingSkill.level}
                        onChange={(e) => setEditingSkill({ ...editingSkill, level: parseInt(e.target.value) || 0 })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setEditingSkill(null)}
                      className="px-4 py-2 rounded-xl bg-zinc-900 text-zinc-400 text-xs"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs"
                    >
                      Simpan Skill
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.skills.map((skill) => (
                  <div key={skill.id} className="glass-card p-4 rounded-xl border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white text-sm">{skill.name}</div>
                      <div className="text-xs text-zinc-400">{skill.category} • {skill.level}%</div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingSkill(skill)}
                        className="p-2 rounded-lg bg-zinc-900 text-zinc-300 hover:text-white"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteSkill(skill.id)}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SERVICES CRUD */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-base">Services Management</h3>
                <button
                  onClick={() => setEditingService({
                    id: 'srv-' + Date.now(),
                    title: '',
                    description: '',
                    icon: 'Smartphone',
                    category: 'Development',
                    status: 'active'
                  })}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Tambah Service
                </button>
              </div>

              {editingService && (
                <form onSubmit={handleSaveService} className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
                  <h4 className="font-bold text-emerald-400 text-sm">Form Data Service</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Judul Layanan / Service</label>
                      <input
                        type="text"
                        required
                        value={editingService.title}
                        onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Kategori</label>
                      <input
                        type="text"
                        required
                        value={editingService.category}
                        onChange={(e) => setEditingService({ ...editingService, category: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Icon Name (Smartphone, Server, Sparkles, Code)</label>
                      <input
                        type="text"
                        required
                        value={editingService.icon}
                        onChange={(e) => setEditingService({ ...editingService, icon: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Deskripsi Layanan</label>
                    <textarea
                      rows={3}
                      required
                      value={editingService.description}
                      onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                    />
                  </div>

                  <div className="flex gap-2 justify-end pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setEditingService(null)}
                      className="px-4 py-2 rounded-xl bg-zinc-900 text-zinc-400 text-xs"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs"
                    >
                      Simpan Service
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.services.map((srv) => (
                  <div key={srv.id} className="glass-card p-5 rounded-xl border border-white/10 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-white text-base">{srv.title}</span>
                        <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {srv.category}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed">{srv.description}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/5">
                      <span className="text-[11px] font-mono text-zinc-500">Icon: {srv.icon}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingService(srv)}
                          className="p-2 rounded-lg bg-zinc-900 text-zinc-300 hover:text-white"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteService(srv.id)}
                          className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: EXPERIENCES CRUD */}
          {activeTab === 'experiences' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-base">Experiences Management</h3>
                <button
                  onClick={() => setEditingExperience({
                    id: 'exp-' + Date.now(),
                    position: '',
                    company: '',
                    location: 'Indonesia',
                    startDate: '2023',
                    endDate: 'Present',
                    isCurrent: true,
                    description: '',
                    technologies: ['Android', 'Kotlin'],
                    status: 'published'
                  })}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Tambah Pengalaman
                </button>
              </div>

              {editingExperience && (
                <form onSubmit={handleSaveExperience} className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
                  <h4 className="font-bold text-emerald-400 text-sm">Form Data Experience</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Jabatan / Position</label>
                      <input
                        type="text"
                        required
                        value={editingExperience.position}
                        onChange={(e) => setEditingExperience({ ...editingExperience, position: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Perusahaan / Organization</label>
                      <input
                        type="text"
                        required
                        value={editingExperience.company}
                        onChange={(e) => setEditingExperience({ ...editingExperience, company: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Lokasi</label>
                      <input
                        type="text"
                        value={editingExperience.location}
                        onChange={(e) => setEditingExperience({ ...editingExperience, location: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Tahun Mulai</label>
                      <input
                        type="text"
                        required
                        value={editingExperience.startDate}
                        onChange={(e) => setEditingExperience({ ...editingExperience, startDate: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Tahun Selesai / Present</label>
                      <input
                        type="text"
                        required
                        value={editingExperience.endDate}
                        onChange={(e) => setEditingExperience({ ...editingExperience, endDate: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Teknologi Digunakan (pisahkan koma)</label>
                    <input
                      type="text"
                      value={editingExperience.technologies.join(', ')}
                      onChange={(e) => setEditingExperience({ ...editingExperience, technologies: e.target.value.split(',').map(s => s.trim()) })}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Deskripsi Pekerjaan & Tanggung Jawab</label>
                    <textarea
                      rows={4}
                      required
                      value={editingExperience.description}
                      onChange={(e) => setEditingExperience({ ...editingExperience, description: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                    />
                  </div>

                  <div className="flex gap-2 justify-end pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setEditingExperience(null)}
                      className="px-4 py-2 rounded-xl bg-zinc-900 text-zinc-400 text-xs"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs"
                    >
                      Simpan Experience
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-4">
                {data.experiences.map((exp) => (
                  <div key={exp.id} className="glass-card p-5 rounded-2xl border border-white/10 flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-bold text-white text-base">{exp.position}</h4>
                        <span className="text-xs font-semibold text-emerald-400">@ {exp.company}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-white/10">
                          {exp.startDate} - {exp.endDate}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">{exp.description}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {exp.technologies.map((tech, i) => (
                          <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-zinc-400">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingExperience(exp)}
                        className="p-2 rounded-lg bg-zinc-900 text-zinc-300 hover:text-white"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteExperience(exp.id)}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: PROJECTS CRUD */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-base">Projects Management</h3>
                <button
                  onClick={() => setEditingProject({
                    id: 'proj-' + Date.now(),
                    title: '',
                    slug: '',
                    category: 'Mobile',
                    shortDescription: '',
                    fullDescription: '',
                    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
                    technologies: ['Kotlin'],
                    githubUrl: 'https://github.com/ibnusab',
                    featured: false,
                    status: 'published',
                    createdAt: new Date().toISOString().split('T')[0]
                  })}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Tambah Project
                </button>
              </div>

              {editingProject && (
                <form onSubmit={handleSaveProject} className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
                  <h4 className="font-bold text-emerald-400 text-sm">Form Data Project</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Judul Project</label>
                      <input
                        type="text"
                        required
                        value={editingProject.title}
                        onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Kategori</label>
                      <select
                        value={editingProject.category}
                        onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value as any })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      >
                        <option value="Mobile">Mobile</option>
                        <option value="Web">Web</option>
                        <option value="Desktop">Desktop</option>
                        <option value="AI & Backend">AI & Backend</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Short Description</label>
                    <input
                      type="text"
                      required
                      value={editingProject.shortDescription}
                      onChange={(e) => setEditingProject({ ...editingProject, shortDescription: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Full Description</label>
                    <textarea
                      rows={3}
                      value={editingProject.fullDescription}
                      onChange={(e) => setEditingProject({ ...editingProject, fullDescription: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Thumbnail Gambar Project</label>
                      <div className="flex items-center gap-3 pt-1">
                        {editingProject.thumbnail && (
                          <img
                            src={formatImageUrl(editingProject.thumbnail)}
                            alt="Project Thumbnail Preview"
                            referrerPolicy="no-referrer"
                            className="w-16 h-12 rounded-xl object-cover border border-white/10 bg-zinc-900"
                          />
                        )}
                        <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-all">
                          <Upload className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Upload Gambar (HP / PC)</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                try {
                                  const base64 = await compressImage(file, 1200, 0.85);
                                  setEditingProject({ ...editingProject, thumbnail: base64 });
                                } catch (err) {
                                  console.error("Gagal mengupload thumbnail project:", err);
                                }
                              }
                            }}
                          />
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Technologies (pisahkan koma)</label>
                      <input
                        type="text"
                        value={editingProject.technologies.join(', ')}
                        onChange={(e) => setEditingProject({ ...editingProject, technologies: e.target.value.split(',').map(s => s.trim()) })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">GitHub URL</label>
                      <input
                        type="text"
                        value={editingProject.githubUrl || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Live Demo URL</label>
                      <input
                        type="text"
                        value={editingProject.liveUrl || ''}
                        onChange={(e) => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 items-center pt-2">
                    <label className="flex items-center gap-2 text-xs text-zinc-300">
                      <input
                        type="checkbox"
                        checked={editingProject.featured}
                        onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                      />
                      <span>Featured Project</span>
                    </label>
                  </div>

                  <div className="flex gap-2 justify-end pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setEditingProject(null)}
                      className="px-4 py-2 rounded-xl bg-zinc-900 text-zinc-400 text-xs"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs"
                    >
                      Simpan Project
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.projects.map((proj) => (
                  <div key={proj.id} className="glass-card p-4 rounded-xl border border-white/10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={proj.thumbnail} alt="" className="w-16 h-12 rounded-lg object-cover bg-zinc-950" />
                      <div>
                        <div className="font-bold text-white text-sm">{proj.title}</div>
                        <div className="text-xs text-zinc-400">{proj.category} • {proj.technologies.slice(0, 3).join(', ')}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingProject(proj)}
                        className="p-2 rounded-lg bg-zinc-900 text-zinc-300 hover:text-white"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(proj.id)}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: CERTIFICATES CRUD */}
          {activeTab === 'certificates' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-base">Certificates Management</h3>
                <button
                  onClick={() => setEditingCertificate({
                    id: 'cert-' + Date.now(),
                    title: '',
                    issuer: 'Dicoding Indonesia',
                    issueDate: new Date().getFullYear().toString(),
                    image: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=800&q=80',
                    credentialUrl: 'https://dicoding.com',
                    description: '',
                    status: 'published'
                  })}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Tambah Sertifikat
                </button>
              </div>

              {editingCertificate && (
                <form onSubmit={handleSaveCertificate} className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
                  <h4 className="font-bold text-emerald-400 text-sm">Form Data Certificate</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Judul Sertifikat</label>
                      <input
                        type="text"
                        required
                        value={editingCertificate.title}
                        onChange={(e) => setEditingCertificate({ ...editingCertificate, title: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Penerbit / Issuer</label>
                      <input
                        type="text"
                        required
                        value={editingCertificate.issuer}
                        onChange={(e) => setEditingCertificate({ ...editingCertificate, issuer: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Tanggal / Tahun Terbit</label>
                      <input
                        type="text"
                        required
                        value={editingCertificate.issueDate}
                        onChange={(e) => setEditingCertificate({ ...editingCertificate, issueDate: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Gambar / Foto Sertifikat</label>
                      <div className="flex items-center gap-3 pt-1">
                        {editingCertificate.image && (
                          <img
                            src={formatImageUrl(editingCertificate.image)}
                            alt="Certificate Preview"
                            referrerPolicy="no-referrer"
                            className="w-16 h-12 rounded-xl object-cover border border-white/10 bg-zinc-900"
                          />
                        )}
                        <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition-all">
                          <Upload className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Upload Sertifikat (HP / PC)</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                try {
                                  const base64 = await compressImage(file, 1200, 0.85);
                                  setEditingCertificate({ ...editingCertificate, image: base64 });
                                } catch (err) {
                                  console.error("Gagal mengupload gambar sertifikat:", err);
                                }
                              }
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Credential Link / Certificate URL</label>
                    <input
                      type="text"
                      value={editingCertificate.credentialUrl || ''}
                      onChange={(e) => setEditingCertificate({ ...editingCertificate, credentialUrl: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Deskripsi Singkat</label>
                    <textarea
                      rows={3}
                      value={editingCertificate.description || ''}
                      onChange={(e) => setEditingCertificate({ ...editingCertificate, description: e.target.value })}
                      className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                    />
                  </div>

                  <div className="flex gap-2 justify-end pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setEditingCertificate(null)}
                      className="px-4 py-2 rounded-xl bg-zinc-900 text-zinc-400 text-xs"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs"
                    >
                      Simpan Certificate
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.certificates.map((cert) => (
                  <div key={cert.id} className="glass-card p-4 rounded-xl border border-white/10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={cert.image} alt="" className="w-16 h-12 rounded-lg object-cover bg-zinc-950" />
                      <div>
                        <div className="font-bold text-white text-sm">{cert.title}</div>
                        <div className="text-xs text-zinc-400">{cert.issuer} • {cert.issueDate}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingCertificate(cert)}
                        className="p-2 rounded-lg bg-zinc-900 text-zinc-300 hover:text-white"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteCertificate(cert.id)}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: MESSAGES */}
          {activeTab === 'messages' && (
            <div className="space-y-6">
              <h3 className="font-bold text-white text-base">Contact Inbox ({data.contacts.length})</h3>

              <div className="space-y-3">
                {data.contacts.map((msg) => (
                  <div
                    key={msg.id}
                    className={`glass-card p-5 rounded-2xl border ${
                      msg.status === 'unread' ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-white/10'
                    } space-y-3`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-bold text-white text-sm">{msg.name} ({msg.email})</div>
                        <div className="text-xs text-emerald-400 font-semibold">{msg.subject}</div>
                      </div>
                      <div className="text-[11px] text-zinc-500 font-mono">{msg.createdAt}</div>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-950/60 p-3 rounded-xl border border-white/5">
                      {msg.message}
                    </p>

                    <div className="flex items-center justify-end gap-2">
                      {msg.status === 'unread' && (
                        <button
                          onClick={() => handleMarkMessageRead(msg.id)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-semibold"
                        >
                          Tandai Sudah Dibaca
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 text-xs"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: SOCIAL LINKS CRUD */}
          {activeTab === 'socials' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-base">Social Links Management</h3>
                <button
                  onClick={() => setEditingSocial({
                    id: 'soc-' + Date.now(),
                    platform: '',
                    url: 'https://',
                    icon: 'Globe',
                    status: 'active'
                  })}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Tambah Social Link
                </button>
              </div>

              {editingSocial && (
                <form onSubmit={handleSaveSocial} className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
                  <h4 className="font-bold text-emerald-400 text-sm">Form Data Social Link</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Platform Name (e.g., GitHub, LinkedIn, Instagram)</label>
                      <input
                        type="text"
                        required
                        value={editingSocial.platform}
                        onChange={(e) => setEditingSocial({ ...editingSocial, platform: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">URL Link</label>
                      <input
                        type="text"
                        required
                        value={editingSocial.url}
                        onChange={(e) => setEditingSocial({ ...editingSocial, url: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-zinc-400 block mb-1">Icon Name (Github, Linkedin, Instagram, Mail, Globe)</label>
                      <input
                        type="text"
                        required
                        value={editingSocial.icon}
                        onChange={(e) => setEditingSocial({ ...editingSocial, icon: e.target.value })}
                        className="w-full p-2.5 rounded-xl bg-zinc-950 border border-white/10 text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setEditingSocial(null)}
                      className="px-4 py-2 rounded-xl bg-zinc-900 text-zinc-400 text-xs"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold text-xs"
                    >
                      Simpan Social Link
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.socialLinks.map((soc) => (
                  <div key={soc.id} className="glass-card p-4 rounded-xl border border-white/10 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-bold text-white text-sm">{soc.platform}</div>
                      <a href={soc.url} target="_blank" rel="noopener noreferrer" className="text-xs text-emerald-400 hover:underline truncate block max-w-[200px]">
                        {soc.url}
                      </a>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingSocial(soc)}
                        className="p-2 rounded-lg bg-zinc-900 text-zinc-300 hover:text-white"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteSocial(soc.id)}
                        className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
