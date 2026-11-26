export type JobType = 'Full-Time' | 'Part-Time' | 'Remote' | 'Contract' | 'Internship' | 'Walk-In';

export type JobCategory = 
  | 'Technology' 
  | 'Finance & Banking' 
  | 'Customer Support' 
  | 'Marketing & Sales' 
  | 'Government / Public' 
  | 'Engineering' 
  | 'Healthcare' 
  | 'General';

export interface JobItem {
  id: string;
  slug: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  isRemote: boolean;
  type: JobType;
  category: JobCategory;
  salary?: string;
  experience?: string;
  publishedAt: string;
  updatedAt?: string;
  deadline?: string;
  applyUrl: string;
  sourceUrl?: string;
  summary: string;
  contentHtml: string;
  tags: string[];
  featured?: boolean;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: {
    name: string;
    avatar?: string;
  };
  publishedAt: string;
  updatedAt?: string;
  summary: string;
  contentHtml: string;
  coverImage?: string;
  tags: string[];
  readTimeMinutes: number;
}

export interface BloggerSyncStatus {
  source: 'live-api' | 'live-feed' | 'sample-data';
  isConfigured: boolean;
  itemCount: number;
  lastChecked: string;
  message?: string;
}
