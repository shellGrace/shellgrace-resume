export type ResumeData = {
  name: string;
  title?: string;
  contact?: {
    email?: string;
    phone?: string;
    location?: string;
    website?: string;
    github?: string;
    linkedin?: string;
  };
  summary?: string;
  skills?: string[];
  experiences?: Array<{
    company: string;
    role: string;
    period: string;
    location?: string;
    bullets?: string[];
  }>;
  projects?: Array<{
    name: string;
    link?: string;
    description?: string;
    bullets?: string[];
  }>;
  education?: Array<{
    school: string;
    degree: string;
    period: string;
    location?: string;
  }>;
};