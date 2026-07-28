import { CMSData } from '../types';

export const initialCMSData: CMSData = {
  profile: {
    name: "Ibnu Sabrian",
    role: "Android, Mobile & Full Stack Developer",
    titles: ["Android Developer", "Mobile Developer", "Full Stack Developer", "AI Enthusiast"],
    location: "Indonesia",
    bio: "Saya adalah developer yang memiliki minat besar pada pengembangan aplikasi mobile, web, backend, database, dan teknologi AI. Saya berfokus pada pembuatan software yang modern, scalable, responsive, user friendly, dan maintainable.",
    shortDescription: "Android Developer, Mobile Developer & Full Stack Developer based in Indonesia.",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    avatarUrls: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"
    ],
    availableForWork: true,
    yearsLearning: 3,
    completedProjectsCount: 12,
    certificatesCount: 8,
    technologiesCount: 10,
    email: "ibnusabrian@example.com",
    github: "https://github.com/ibnusab",
    linkedin: "https://linkedin.com/in/ibnu-sabrian",
    instagram: "https://instagram.com/ibnusabrian",
    resumeUrl: "#"
  },
  skills: [
    {
      id: "sk-1",
      name: "Kotlin",
      category: "Mobile",
      icon: "Smartphone",
      level: 92,
      status: "active",
      sortOrder: 1
    },
    {
      id: "sk-2",
      name: "Java",
      category: "Mobile",
      icon: "Code2",
      level: 88,
      status: "active",
      sortOrder: 2
    },
    {
      id: "sk-3",
      name: "Flutter",
      category: "Mobile",
      icon: "Layers",
      level: 85,
      status: "active",
      sortOrder: 3
    },
    {
      id: "sk-4",
      name: "Firebase",
      category: "Backend",
      icon: "Flame",
      level: 90,
      status: "active",
      sortOrder: 4
    },
    {
      id: "sk-5",
      name: "MySQL",
      category: "Database",
      icon: "Database",
      level: 88,
      status: "active",
      sortOrder: 5
    },
    {
      id: "sk-6",
      name: "Laravel",
      category: "Backend",
      icon: "Server",
      level: 89,
      status: "active",
      sortOrder: 6
    },
    {
      id: "sk-7",
      name: "Python",
      category: "AI & Tools",
      icon: "Terminal",
      level: 82,
      status: "active",
      sortOrder: 7
    },
    {
      id: "sk-8",
      name: "AI & LLM Integration",
      category: "AI & Tools",
      icon: "Cpu",
      level: 80,
      status: "active",
      sortOrder: 8
    },
    {
      id: "sk-9",
      name: "React / Frontend",
      category: "Frontend",
      icon: "Layout",
      level: 84,
      status: "active",
      sortOrder: 9
    },
    {
      id: "sk-10",
      name: "Git & GitHub",
      category: "AI & Tools",
      icon: "GitBranch",
      level: 90,
      status: "active",
      sortOrder: 10
    }
  ],
  services: [
    {
      id: "srv-1",
      title: "Android Development",
      description: "Membangun aplikasi Android modern, responsif, dan performan menggunakan Kotlin, Java, Architecture Components, dan Jetpack / XML layout.",
      icon: "Smartphone",
      category: "Mobile",
      status: "active"
    },
    {
      id: "srv-2",
      title: "Mobile App Development",
      description: "Mengembangkan aplikasi cross-platform berkinerja tinggi menggunakan Flutter dan Firebase backend untuk Android & iOS.",
      icon: "AppWindow",
      category: "Cross-Platform",
      status: "active"
    },
    {
      id: "srv-3",
      title: "Full Stack Web Development",
      description: "Membangun aplikasi web sistematis dari REST API, backend Laravel/Node, basis data MySQL, hingga UI/UX frontend modern.",
      icon: "Globe",
      category: "Web",
      status: "active"
    },
    {
      id: "srv-4",
      title: "AI & Backend Engineering",
      description: "Mengembangkan sistem backend, otomasi Python, integrasi model AI/LLM, serta pemrosesan data terstruktur.",
      icon: "Bot",
      category: "AI",
      status: "active"
    }
  ],
  experiences: [
    {
      id: "exp-1",
      position: "Android & Mobile Developer",
      company: "Freelance & Independent Projects",
      location: "Indonesia",
      startDate: "2024",
      endDate: "Present",
      isCurrent: true,
      description: "Mendesain dan merancang aplikasi mobile Android native (Kotlin/Java) dan Flutter. Mengintegrasikan Firebase Auth, Firestore, REST API, dan local caching room DB.",
      technologies: ["Kotlin", "Flutter", "Firebase", "Java", "REST API"],
      status: "published"
    },
    {
      id: "exp-2",
      position: "Full Stack Web Developer",
      company: "Academic & Client Projects",
      location: "Indonesia",
      startDate: "2023",
      endDate: "2024",
      isCurrent: false,
      description: "Mengembangkan berbagai portal web administrasi dan sistem manajemen berbasis Laravel, MySQL, PHP 8, dan Bootstrap/Tailwind. Mengimplementasikan autentikasi role-based dan RESTful APIs.",
      technologies: ["Laravel", "PHP", "MySQL", "Bootstrap", "JavaScript"],
      status: "published"
    },
    {
      id: "exp-3",
      position: "Desktop & Systems Programmer",
      company: "Software Development Learning",
      location: "Indonesia",
      startDate: "2022",
      endDate: "2023",
      isCurrent: false,
      description: "Membangun aplikasi sistem manajemen akademik berbasis C Terminal dengan File System I/O dan sistem desktop VB.NET terhubung ke MySQL database.",
      technologies: ["C", "VB.NET", "MySQL", "Algorithm", "File Management"],
      status: "published"
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Sistem Akademik C",
      slug: "sistem-akademik-c",
      category: "Desktop",
      shortDescription: "Academic management system berbasis terminal dengan fitur login, mahasiswa, dosen, mata kuliah, nilai, absensi, search, sorting, backup dan restore.",
      fullDescription: "Sistem Informasi Manajemen Akademik dikembangkan secara murni menggunakan Bahasa C dan File System storage. Memiliki arsitektur modular yang dilengkapi dengan autentikasi multi-level (Admin, Dosen, Mahasiswa), pencarian data cepat, algoritma sorting nilai, ekspor data, serta mekanisme backup/restore file otomatis.",
      thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      technologies: ["C", "File System", "Algorithms", "CLI"],
      githubUrl: "https://github.com/ibnusab/sistem-akademik-c",
      featured: true,
      status: "published",
      createdAt: "2025-11-10"
    },
    {
      id: "proj-2",
      title: "Sistem Informasi Akademik",
      slug: "sistem-informasi-akademik-vb",
      category: "Desktop",
      shortDescription: "Aplikasi desktop manajemen kampus interaktif menggunakan VB.NET dan database relational MySQL.",
      fullDescription: "Aplikasi desktop enterprise yang menangani administrasi KRS, KHS, penjadwalan kuliah, pengelolaan biodata mahasiswa, serta pencetakan laporan otomatis dalam format PDF. Menggunakan ADO.NET untuk koneksi MySQL yang aman dan cepat.",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      technologies: ["VB.NET", "MySQL", "Crystal Reports", "Desktop UI"],
      githubUrl: "https://github.com/ibnusab/siakad-vbnet",
      featured: true,
      status: "published",
      createdAt: "2025-08-15"
    },
    {
      id: "proj-3",
      title: "Mobile Academic & Task Companion",
      slug: "mobile-academic-companion",
      category: "Mobile",
      shortDescription: "Aplikasi Android native buatan Kotlin dan Firebase untuk membantu mahasiswa mengelola jadwal dan tugas.",
      fullDescription: "Aplikasi Android buatan Kotlin yang memanfaatkan Firebase Realtime Database dan Cloud Messaging. Memiliki pengingat jadwal otomatis, sinkronisasi cloud real-time, pencatatan tugas, serta antarmuka Material Design 3.",
      thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
      technologies: ["Kotlin", "Firebase", "Android SDK", "Material 3"],
      githubUrl: "https://github.com/ibnusab/academic-mobile-app",
      liveUrl: "https://play.google.com",
      featured: true,
      status: "published",
      createdAt: "2026-02-01"
    },
    {
      id: "proj-4",
      title: "Smart Inventory & Sales Portal",
      slug: "smart-inventory-laravel",
      category: "Web",
      shortDescription: "Portal web CMS manajemen inventaris dan transaksi penjualan berbasis Laravel 11 dan MySQL.",
      fullDescription: "Sistem manajemen stok barang terintegrasi dengan pencatatan transaksi kasir, analisis stok minimum, ekspor laporan Excel/PDF, serta dashboard analytics grafik penjualan berbasis ChartJS.",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      technologies: ["Laravel", "MySQL", "Bootstrap 5", "ChartJS", "PHP 8"],
      githubUrl: "https://github.com/ibnusab/laravel-inventory",
      liveUrl: "https://inventory-demo.test",
      featured: true,
      status: "published",
      createdAt: "2026-01-20"
    },
    {
      id: "proj-5",
      title: "AI Attendance & Face Recognizer",
      slug: "ai-attendance-python",
      category: "AI & Backend",
      shortDescription: "Sistem absensi otomatis berbasis Python, Computer Vision, dan integrasi API AI backend.",
      fullDescription: "Platform pemrosesan citra wajah real-time menggunakan Python OpenCV dan Deep Learning model untuk absensi instan. Terhubung langsung dengan server backend MySQL untuk rekapitulasi kehadiran.",
      thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
      technologies: ["Python", "OpenCV", "AI", "MySQL", "FastAPI"],
      githubUrl: "https://github.com/ibnusab/ai-face-attendance",
      featured: false,
      status: "published",
      createdAt: "2025-12-05"
    }
  ],
  certificates: [
    {
      id: "cert-1",
      title: "Android Developer Specialist Certification",
      issuer: "Dicoding Indonesia / Google Developers",
      issueDate: "2025-06-12",
      credentialUrl: "https://dicoding.com/certificates/EXAMPLE01",
      image: "https://images.unsplash.com/photo-1523289333742-be1143f6b766?auto=format&fit=crop&w=800&q=80",
      description: "Sertifikasi keahlian dalam membuat aplikasi Android Native dengan Kotlin, Android Jetpack, Room Database, dan RESTful APIs.",
      status: "published"
    },
    {
      id: "cert-2",
      title: "Flutter & Mobile Cross-Platform Mastery",
      issuer: "Coursera / Meta",
      issueDate: "2025-09-20",
      credentialUrl: "https://coursera.org/verify/EXAMPLE02",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
      description: "Menguasai pengembangan UI/UX interaktif dengan Flutter framework, Provider / BLoC state management, dan Firebase Cloud integration.",
      status: "published"
    },
    {
      id: "cert-3",
      title: "Full Stack Web Development with Laravel & MySQL",
      issuer: "BNSP / Sanbercode",
      issueDate: "2024-11-15",
      credentialUrl: "https://sanbercode.com/certificates/EXAMPLE03",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
      description: "Sertifikasi keahlian backend engineering Laravel, perancangan skema relasional MySQL, keamanan OWASP, dan REST API.",
      status: "published"
    }
  ],
  contacts: [
    {
      id: "msg-1",
      name: "Rian Hidayat",
      email: "rian.hidayat@techcorp.id",
      subject: "Penawaran Project Aplikasi Android Custom",
      message: "Halo Ibnu, kami melihat portfolio aplikasi Kotlin kamu. Apakah bersedia berdiskusi tentang pembuatan aplikasi mobile katalog produk internal untuk perusahaan kami?",
      createdAt: "2026-07-26 14:30",
      status: "unread"
    },
    {
      id: "msg-2",
      name: "Siti Rahmawati",
      email: "siti.rahma@startup.co.id",
      subject: "Peluang Kolaborasi Project Web Laravel",
      message: "Hi Ibnu, kami butuh Full Stack Developer untuk menyempurnakan sistem manajemen admin berbasis Laravel & MySQL. Mohon info ketersediaan waktu kamu.",
      createdAt: "2026-07-25 09:15",
      status: "read"
    }
  ],
  socialLinks: [
    {
      id: "soc-1",
      platform: "GitHub",
      url: "https://github.com/ibnusab",
      icon: "Github",
      status: "active"
    },
    {
      id: "soc-2",
      platform: "LinkedIn",
      url: "https://linkedin.com/in/ibnu-sabrian",
      icon: "Linkedin",
      status: "active"
    },
    {
      id: "soc-3",
      platform: "Instagram",
      url: "https://instagram.com/ibnusabrian",
      icon: "Instagram",
      status: "active"
    },
    {
      id: "soc-4",
      platform: "Email",
      url: "mailto:ibnusabrian@example.com",
      icon: "Mail",
      status: "active"
    }
  ]
};
