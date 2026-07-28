export interface Profile {
  name: string;
  role: string;
  titles: string[];
  location: string;
  bio: string;
  shortDescription: string;
  avatarUrl: string;
  avatarUrls?: string[];
  availableForWork: boolean;
  yearsLearning: number;
  completedProjectsCount: number;
  certificatesCount: number;
  technologiesCount: number;
  resumeUrl?: string;
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Mobile' | 'Backend' | 'Frontend' | 'Database' | 'AI & Tools';
  icon: string;
  level: number; // 0 - 100
  status: 'active' | 'inactive';
  sortOrder: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  status: 'active' | 'inactive';
}

export interface Experience {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
  technologies: string[];
  status: 'published' | 'draft';
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: 'Mobile' | 'Web' | 'Desktop' | 'AI & Backend';
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  status: 'published' | 'draft';
  createdAt: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  image: string;
  description?: string;
  status: 'published' | 'draft';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'unread' | 'read' | 'replied';
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
  status: 'active' | 'inactive';
}

export interface CMSData {
  profile: Profile;
  skills: Skill[];
  services: Service[];
  experiences: Experience[];
  projects: Project[];
  certificates: Certificate[];
  contacts: ContactMessage[];
  socialLinks: SocialLink[];
}

export interface AdminUser {
  username: string;
  email: string;
  isAuthenticated: boolean;
}
