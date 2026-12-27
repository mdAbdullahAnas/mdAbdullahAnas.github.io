export interface Project {
  slug: string; title: string; category: string; description: string; overview: string;
  problem: string; solution: string; technologies: string[]; features: string[];
  architecture: string; responsibilities: string; githubUrl?: string; liveUrl?: string;
  featured?: boolean; visual: 'split' | 'kiddo' | 'dashboard' | 'matching' | 'research' | 'school' | 'hrm' | 'radar';
  status: string;
}
export interface Experience { office: string; projectSlugs: string[]; company: string; role: string; period: string; mode: string; technologies: string[]; contributions: string[] }
export interface Publication { title: string; venue: string; year: number; summary: string; area: string; githubUrl: string; slug: string; status: string }
