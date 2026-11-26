import { JobItem, BlogPostItem, JobType, JobCategory, BloggerSyncStatus } from '@/types';
import { SAMPLE_JOBS, SAMPLE_BLOGS } from './sample-data';

interface BloggerApiItem {
  id: string;
  title: string;
  content: string;
  published: string;
  updated?: string;
  url: string;
  labels?: string[];
  author?: {
    displayName: string;
    image?: { url: string };
  };
  images?: Array<{ url: string }>;
}

interface BloggerFeedEntry {
  id: { $t: string };
  title: { $t: string };
  content?: { $t: string };
  summary?: { $t: string };
  published: { $t: string };
  updated?: { $t: string };
  category?: Array<{ term: string }>;
  link?: Array<{ rel: string; href: string }>;
  author?: Array<{
    name?: { $t: string };
    gd$image?: { src?: string };
  }>;
  media$thumbnail?: { url: string };
}

const BUILD_TIMESTAMP = '2026-11-26T12:00:00Z';

function slugify(text: string): string {
  // Support Unicode letters across all languages (Telugu, Hindi, Latin, etc.)
  const clean = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 80);
  return clean || 'post';
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function extractFirstImage(html: string): string | undefined {
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match ? match[1] : undefined;
}

function extractApplyLink(html: string, fallbackUrl: string): string {
  // Priority 0: Markdown link like [Apply on Official Career Site →](https://...)
  const mdMatch = html.match(/\[[^\]]*(?:apply|register|careers|apply\s+here|official)[^\]]*\]\((https?:\/\/[^\s\)]+)\)/i);
  if (mdMatch && mdMatch[1]) {
    return mdMatch[1].trim();
  }

  // Look for application links (Indeed, company ATS, forms, careers)
  const hrefs = Array.from(html.matchAll(/href=["'](https?:\/\/[^"']+)["']/gi)).map(m => m[1]);
  
  // Priority 1: Direct job portal / application tracking links
  for (const href of hrefs) {
    const clean = href.replace(/&amp;/g, '&');
    if (/indeed\.com|career|apply|recruitment|jobdetails|greenhouse|workday|lever|form/i.test(clean)) {
      return clean;
    }
  }

  // Priority 2: Company website link that isn't Blogger or Google assets
  for (const href of hrefs) {
    const clean = href.replace(/&amp;/g, '&');
    if (!/blogger\.com|blogspot\.com|googleusercontent\.com/i.test(clean)) {
      return clean;
    }
  }

  return fallbackUrl;
}

export function formatPostContent(html: string): string {
  if (!html) return '';

  // 1. Convert markdown apply links [Apply...](https://...) into a high-visibility button
  let formatted = html.replace(
    /\[([^\]]*(?:apply|register|careers|official)[^\]]*)\]\((https?:\/\/[^\s\)]+)\)/gi,
    `<div style="text-align: center; margin: 30px 0;">
      <a href="$2" target="_blank" rel="noopener noreferrer nofollow" style="background-color: #1d4ed8; color: #ffffff !important; padding: 14px 32px; text-decoration: none !important; font-size: 15px; font-weight: bold; border-radius: 8px; display: inline-block;">
        $1 &rarr;
      </a>
    </div>`
  );

  // 2. Convert any remaining generic markdown links [Text](url) to styled anchor tags
  formatted = formatted.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer" style="color: #1d4ed8; text-decoration: underline; font-weight: 600;">$1</a>'
  );

  return formatted;
}

interface TableMetadata {
  company?: string;
  role?: string;
  location?: string;
  experience?: string;
  skills?: string[];
  salary?: string;
  deadline?: string;
  employmentType?: string;
  workMode?: string;
  isTableFormat: boolean;
}

function extractTableMetadata(html: string): TableMetadata {
  const meta: TableMetadata = { isTableFormat: false };
  const rowMatches = Array.from(html.matchAll(/<th>\s*([^<]+?)\s*<\/th>\s*<td>([\s\S]*?)<\/td>/gi));

  if (rowMatches.length > 0) {
    meta.isTableFormat = true;
    for (const match of rowMatches) {
      const header = match[1].toLowerCase().trim();
      const val = stripHtml(match[2]).trim();

      if (header.includes('company')) {
        meta.company = val;
      } else if (header.includes('job role') || header.includes('job title') || header.includes('position')) {
        meta.role = val;
      } else if (header.includes('location')) {
        meta.location = val;
      } else if (header.includes('experience')) {
        meta.experience = val;
      } else if (header.includes('skills')) {
        meta.skills = val.split(/[,•\n]+/).map(s => s.trim()).filter(Boolean);
      } else if (header.includes('salary') && !val.toLowerCase().includes('not disclosed')) {
        meta.salary = val;
      } else if (header.includes('deadline')) {
        meta.deadline = val.toLowerCase().includes('not specified') ? undefined : val;
      } else if (header.includes('employment type')) {
        meta.employmentType = val;
      } else if (header.includes('work mode')) {
        meta.workMode = val;
      }
    }
  }

  return meta;
}

function extractCompanyAndTitle(rawTitle: string): { company: string; title: string } {
  const cleanTitle = rawTitle.replace(/,/g, '').trim();

  if (cleanTitle.includes(' - ')) {
    const parts = cleanTitle.split(' - ');
    if (parts.length >= 2) {
      return { company: parts[0].trim(), title: parts.slice(1).join(' - ').trim() };
    }
  }
  if (cleanTitle.includes(' | ')) {
    const parts = cleanTitle.split(' | ');
    if (parts.length >= 2) {
      return { company: parts[1].trim(), title: parts[0].trim() };
    }
  }
  if (cleanTitle.includes(': ')) {
    const parts = cleanTitle.split(': ');
    if (parts.length >= 2) {
      const p0 = parts[0].replace(/hiring|recruitment|vacancy/gi, '').trim();
      return { company: p0 || 'Partner Employer', title: parts[1].trim() };
    }
  }

  // Handle "Cornerstone OnDemand" or "Optum full stack engineer"
  const knownCompanies = ['Cornerstone OnDemand', 'Cornerstone', 'Optum', 'Infosys', 'Accenture', 'TCS', 'Wipro', 'Cognizant', 'Google', 'Amazon', 'Microsoft'];
  for (const comp of knownCompanies) {
    if (cleanTitle.toLowerCase().includes(comp.toLowerCase())) {
      const remainingTitle = cleanTitle.replace(new RegExp(comp, 'gi'), '').replace(/recruitment|hiring|careers/gi, '').trim();
      return { company: comp, title: remainingTitle || cleanTitle };
    }
  }

  return { company: 'Verified Employer', title: cleanTitle };
}

function detectJobType(text: string): JobType {
  const lower = text.toLowerCase();
  if (lower.includes('remote') || lower.includes('work from home')) return 'Remote';
  if (lower.includes('intern') || lower.includes('internship')) return 'Internship';
  if (lower.includes('part-time') || lower.includes('part time')) return 'Part-Time';
  if (lower.includes('contract') || lower.includes('temporary')) return 'Contract';
  if (lower.includes('walk-in') || lower.includes('walk in')) return 'Walk-In';
  return 'Full-Time';
}

function detectCategory(text: string, labels: string[] = []): JobCategory {
  const combined = (text + ' ' + labels.join(' ')).toLowerCase();
  if (combined.includes('govt') || combined.includes('government') || combined.includes('public sector') || combined.includes('sarkari')) {
    return 'Government / Public';
  }
  if (combined.includes('tech') || combined.includes('developer') || combined.includes('software') || combined.includes('it') || combined.includes('engineer') || combined.includes('coding') || combined.includes('full stack')) {
    return 'Technology';
  }
  if (combined.includes('bank') || combined.includes('finance') || combined.includes('account') || combined.includes('audit')) {
    return 'Finance & Banking';
  }
  if (combined.includes('support') || combined.includes('customer') || combined.includes('call center') || combined.includes('bpo')) {
    return 'Customer Support';
  }
  if (combined.includes('marketing') || combined.includes('sales') || combined.includes('seo') || combined.includes('digital media')) {
    return 'Marketing & Sales';
  }
  if (combined.includes('health') || combined.includes('medical') || combined.includes('pharma') || combined.includes('nurse')) {
    return 'Healthcare';
  }
  if (combined.includes('civil') || combined.includes('mechanical') || combined.includes('electrical')) {
    return 'Engineering';
  }
  return 'General';
}

function extractSalary(text: string): string | undefined {
  const salaryMatch = text.match(/((?:\$|₹|Rs\.?|£|€)\s?[\d,]+(?:\s?-\s?(?:\$|₹|Rs\.?|£|€)?\s?[\d,]+)?(?:\s?(?:k|k\/mo|k\/yr|lpa|per month|per annum|\/mo|\/yr|monthly|yearly))?)/i);
  return salaryMatch ? salaryMatch[1].trim() : undefined;
}

function extractLocation(text: string): { location: string; isRemote: boolean } {
  const lower = text.toLowerCase();
  const isRemote = lower.includes('remote') || lower.includes('work from home') || lower.includes('anywhere');
  
  const locMatch = text.match(/(?:Location|City|Place|Job Location)\s*[:\s]*([^\n<,]+)/i);
  if (locMatch && locMatch[1]) {
    return { location: locMatch[1].trim(), isRemote };
  }
  if (lower.includes('hyderabad')) {
    return { location: 'Hyderabad, India', isRemote };
  }
  if (lower.includes('bangalore') || lower.includes('bengaluru')) {
    return { location: 'Bengaluru, India', isRemote };
  }
  if (lower.includes('pune')) {
    return { location: 'Pune, India', isRemote };
  }
  if (isRemote) {
    return { location: 'Remote / Work From Home', isRemote: true };
  }
  return { location: 'Location in description', isRemote: false };
}

function isJobPost(labels: string[], title: string, content: string): boolean {
  // 1. Article template marker: If content uses <div class="article-content">, it is ALWAYS an article!
  if (content.includes('article-content')) {
    return false;
  }

  // 2. Job template marker: If content has the job table or job article wrapper, it is ALWAYS a job!
  if (content.includes('dg-meta-table') || content.includes('dg-job-article') || (content.includes('Company Name') && content.includes('Job Role'))) {
    return true;
  }

  // 3. Check explicit labels
  const blogKeywords = ['blog', 'article', 'articles', 'tips', 'guide', 'guides', 'preparation', 'rules', 'crack', 'advice', 'career advice', 'stories'];
  const jobKeywords = ['hiring', 'recruitment', 'vacancy', 'vacancies', 'opening', 'walkin', 'walk-in', 'freshers jobs', 'it jobs'];

  const labelMatchesBlog = labels.some(l => blogKeywords.some(kw => l.toLowerCase().includes(kw)));
  const labelMatchesJob = labels.some(l => jobKeywords.some(kw => l.toLowerCase().includes(kw)));

  if (labelMatchesBlog && !labelMatchesJob) return false;
  if (labelMatchesJob && !labelMatchesBlog) return true;

  // 4. Title keywords: phrases like "Rules to crack...", "How to...", "10 Tips..." are articles!
  const titleLower = title.toLowerCase();
  const articleTitleWords = ['rules', 'crack', 'how to', 'tips', 'guide', 'mistakes', 'steps', 'roadmap', 'preparation', 'strategy', 'tricks', 'interview questions', 'resume tips'];
  for (const aw of articleTitleWords) {
    if (titleLower.includes(aw)) return false;
  }

  const jobTitleWords = ['hiring', 'recruitment', 'walkin', 'opening', 'vacancies', 'vacancy', 'engineer', 'developer', 'analyst', 'manager', 'associate', 'intern', 'specialist'];
  for (const jw of jobTitleWords) {
    if (titleLower.includes(jw)) return true;
  }

  return false;
}

function isTestOrDraftPost(title: string, content: string): boolean {
  const cleanTitle = title.trim().toLowerCase();
  if (!cleanTitle || cleanTitle === '' || cleanTitle === 'tests' || cleanTitle === 'test') {
    return true;
  }
  // Check if content is just raw CSS/XML instructions
  if (content.includes('All unescaped ampersands') && content.includes('All HTML void tags')) {
    return true;
  }
  return false;
}

export async function fetchFromBlogger(): Promise<{
  jobs: JobItem[];
  blogs: BlogPostItem[];
  status: BloggerSyncStatus;
}> {
  const blogId = process.env.BLOGGER_BLOG_ID?.trim();
  const apiKey = process.env.BLOGGER_API_KEY?.trim();
  const feedUrl = process.env.BLOGGER_FEED_URL?.trim();

  // 1. Try Official Blogger API v3
  if (blogId && apiKey) {
    try {
      const url = `https://www.googleapis.com/blogger/v3/blogs/${blogId}/posts?key=${apiKey}&maxResults=50&fetchBodies=true`;
      const res = await fetch(url, { next: { revalidate: 10 } });
      if (res.ok) {
        const data = await res.json();
        const items: BloggerApiItem[] = data.items || [];
        const { jobs, blogs } = parseBloggerApiItems(items);
        return {
          jobs: jobs.length ? jobs : SAMPLE_JOBS,
          blogs: blogs.length ? blogs : SAMPLE_BLOGS,
          status: {
            source: 'live-api',
            isConfigured: true,
            itemCount: items.length,
            lastChecked: BUILD_TIMESTAMP,
            message: `Synced ${jobs.length} jobs and ${blogs.length} articles from your Blogger.`
          }
        };
      }
    } catch (err) {
      console.warn('Failed to fetch from Blogger API v3, trying feed fallback...', err);
    }
  }

  // 2. Try Blogger Public JSON Feed
  const targetFeedUrl = feedUrl || (blogId ? `https://www.blogger.com/feeds/${blogId}/posts/default?alt=json&max-results=50` : null);
  if (targetFeedUrl) {
    try {
      const res = await fetch(targetFeedUrl, { next: { revalidate: 3600 } });
      if (res.ok) {
        const data = await res.json();
        const entries: BloggerFeedEntry[] = data.feed?.entry || [];
        const { jobs, blogs } = parseBloggerFeedEntries(entries);
        return {
          jobs: jobs.length ? jobs : SAMPLE_JOBS,
          blogs: blogs.length ? blogs : SAMPLE_BLOGS,
          status: {
            source: 'live-feed',
            isConfigured: true,
            itemCount: entries.length,
            lastChecked: BUILD_TIMESTAMP,
            message: `Synced ${jobs.length} jobs and ${blogs.length} articles from Blogger feed.`
          }
        };
      }
    } catch (err) {
      console.warn('Failed to fetch from Blogger feed, using sample data...', err);
    }
  }

  // 3. Fallback to sample data
  return {
    jobs: SAMPLE_JOBS,
    blogs: SAMPLE_BLOGS,
    status: {
      source: 'sample-data',
      isConfigured: false,
      itemCount: SAMPLE_JOBS.length + SAMPLE_BLOGS.length,
      lastChecked: BUILD_TIMESTAMP,
      message: 'Previewing with sample data. Configure BLOGGER_BLOG_ID & BLOGGER_API_KEY in .env.local'
    }
  };
}

function parseBloggerApiItems(items: BloggerApiItem[]): { jobs: JobItem[]; blogs: BlogPostItem[] } {
  const jobs: JobItem[] = [];
  const blogs: BlogPostItem[] = [];

  for (const item of items) {
    const labels = item.labels || [];
    const content = item.content || '';
    const title = item.title || 'Job Opening';

    // Skip test / blank draft template posts
    if (isTestOrDraftPost(title, content)) {
      continue;
    }

    const cleanText = stripHtml(content);
    const slug = `${slugify(title)}-${item.id.slice(-6)}`;
    const tableMeta = extractTableMetadata(content);

    if (isJobPost(labels, title, content)) {
      const parsedTitle = extractCompanyAndTitle(title);
      const company = tableMeta.company || parsedTitle.company;
      const jobRole = tableMeta.role || parsedTitle.title;
      
      const { location: fallbackLoc, isRemote: fallbackRemote } = extractLocation(cleanText);
      const location = tableMeta.location || fallbackLoc;
      const isRemote = tableMeta.workMode?.toLowerCase().includes('remote') || fallbackRemote;

      const type = (tableMeta.employmentType ? detectJobType(tableMeta.employmentType) : detectJobType(cleanText + ' ' + labels.join(' ')));
      const category = detectCategory(cleanText, labels);
      const salary = tableMeta.salary || extractSalary(cleanText);
      const applyUrl = extractApplyLink(content, item.url);
      const logo = item.images?.[0]?.url || extractFirstImage(content);

      const allTags = Array.from(new Set([
        ...labels,
        ...(tableMeta.skills || []),
        type,
        category
      ])).filter(Boolean);

      jobs.push({
        id: item.id,
        slug,
        title: jobRole,
        company,
        companyLogo: logo,
        location,
        isRemote,
        type,
        category,
        salary,
        experience: tableMeta.experience,
        deadline: tableMeta.deadline,
        publishedAt: item.published,
        updatedAt: item.updated,
        applyUrl,
        sourceUrl: item.url,
        summary: cleanText.slice(0, 180) + '...',
        contentHtml: formatPostContent(content),
        tags: allTags.slice(0, 5),
        featured: labels.some(l => l.toLowerCase() === 'featured')
      });
    } else {
      const cover = item.images?.[0]?.url || extractFirstImage(content);
      blogs.push({
        id: item.id,
        slug,
        title,
        category: labels[0] || 'Articles',
        author: {
          name: item.author?.displayName || 'Editorial Desk',
          avatar: item.author?.image?.url
        },
        publishedAt: item.published,
        updatedAt: item.updated,
        summary: cleanText.slice(0, 200) + '...',
        contentHtml: formatPostContent(content),
        coverImage: cover,
        tags: labels,
        readTimeMinutes: Math.max(2, Math.ceil(cleanText.split(/\s+/).length / 200))
      });
    }
  }

  return { jobs, blogs };
}

function parseBloggerFeedEntries(entries: BloggerFeedEntry[]): { jobs: JobItem[]; blogs: BlogPostItem[] } {
  const jobs: JobItem[] = [];
  const blogs: BlogPostItem[] = [];

  for (const entry of entries) {
    const rawId = entry.id?.$t || Math.random().toString();
    const idParts = rawId.split('.post-');
    const id = idParts.length > 1 ? idParts[1] : rawId.replace(/[^\w-]/g, '');
    const title = entry.title?.$t || 'Untitled Post';
    const content = entry.content?.$t || entry.summary?.$t || '';

    if (isTestOrDraftPost(title, content)) {
      continue;
    }

    const cleanText = stripHtml(content);
    const labels = (entry.category || []).map(c => c.term);
    const slug = `${slugify(title)}-${id.slice(-6)}`;
    const postLink = entry.link?.find(l => l.rel === 'alternate')?.href || '#';
    const published = entry.published?.$t || BUILD_TIMESTAMP;
    const tableMeta = extractTableMetadata(content);

    if (isJobPost(labels, title, content)) {
      const parsedTitle = extractCompanyAndTitle(title);
      const company = tableMeta.company || parsedTitle.company;
      const jobRole = tableMeta.role || parsedTitle.title;
      
      const { location: fallbackLoc, isRemote: fallbackRemote } = extractLocation(cleanText);
      const location = tableMeta.location || fallbackLoc;
      const isRemote = tableMeta.workMode?.toLowerCase().includes('remote') || fallbackRemote;

      const type = detectJobType(cleanText + ' ' + labels.join(' '));
      const category = detectCategory(cleanText, labels);
      const salary = tableMeta.salary || extractSalary(cleanText);
      const applyUrl = extractApplyLink(content, postLink);

      jobs.push({
        id,
        slug,
        title: jobRole,
        company,
        companyLogo: entry.media$thumbnail?.url || extractFirstImage(content),
        location,
        isRemote,
        type,
        category,
        salary,
        experience: tableMeta.experience,
        deadline: tableMeta.deadline,
        publishedAt: published,
        applyUrl,
        sourceUrl: postLink,
        summary: cleanText.slice(0, 180) + '...',
        contentHtml: formatPostContent(content),
        tags: labels.length ? labels : [type, category],
        featured: labels.some(l => l.toLowerCase() === 'featured')
      });
    } else {
      blogs.push({
        id,
        slug,
        title,
        category: labels[0] || 'Articles',
        author: {
          name: entry.author?.[0]?.name?.$t || 'Editorial Desk',
          avatar: entry.author?.[0]?.gd$image?.src
        },
        publishedAt: published,
        summary: cleanText.slice(0, 200) + '...',
        contentHtml: formatPostContent(content),
        coverImage: entry.media$thumbnail?.url || extractFirstImage(content),
        tags: labels,
        readTimeMinutes: Math.max(2, Math.ceil(cleanText.split(/\s+/).length / 200))
      });
    }
  }

  return { jobs, blogs };
}

export async function getJobBySlug(slug: string): Promise<JobItem | null> {
  const { jobs } = await fetchFromBlogger();
  const decoded = decodeURIComponent(slug);
  return jobs.find(j => j.slug === slug || j.slug === decoded || (j.id && slug.endsWith(j.id.slice(-6)))) || null;
}

export async function getBlogBySlug(slug: string): Promise<BlogPostItem | null> {
  const { blogs } = await fetchFromBlogger();
  const decoded = decodeURIComponent(slug);
  return blogs.find(b => b.slug === slug || b.slug === decoded || (b.id && slug.endsWith(b.id.slice(-6)))) || null;
}
