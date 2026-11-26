import { JobItem, BlogPostItem } from '@/types';

export const SAMPLE_JOBS: JobItem[] = [
  {
    id: 'job-1',
    slug: 'senior-full-stack-engineer-fintech-remote',
    title: 'Senior Full Stack Engineer (React / Node.js)',
    company: 'Apex Payments Inc.',
    companyLogo: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=120&auto=format&fit=crop&q=80',
    location: 'Remote (Worldwide)',
    isRemote: true,
    type: 'Full-Time',
    category: 'Technology',
    salary: '$110,000 - $145,000 / yr',
    experience: '4+ Years',
    publishedAt: '2026-11-25T08:30:00Z',
    deadline: '2026-12-30',
    applyUrl: 'https://example.com/apply/apex-eng',
    summary: 'Join our distributed engineering team building next-generation high-throughput payment routing and fraud prevention APIs.',
    contentHtml: `
      <h3>About The Role</h3>
      <p>Apex Payments is seeking an experienced Senior Full Stack Engineer to spearhead our modern merchant gateway. In this role, you will design resilient microservices, enhance checkout experiences, and ensure low-latency payment processing across global markets.</p>
      
      <h3>Key Responsibilities</h3>
      <ul>
        <li>Architect and deploy scalable TypeScript/Node.js backend services and modern Next.js client interfaces.</li>
        <li>Collaborate with product designers, compliance officers, and risk analysis engineers to deliver seamless payment rails.</li>
        <li>Optimize SQL queries, Redis cache strategies, and message queue consumer throughput.</li>
        <li>Participate in peer code reviews, mentor junior engineers, and drive best practices in automated testing.</li>
      </ul>

      <h3>Requirements & Qualifications</h3>
      <ul>
        <li>4+ years of professional full-stack development experience with React/Next.js and Node.js.</li>
        <li>Strong understanding of relational databases (PostgreSQL), schema migrations, and index tuning.</li>
        <li>Hands-on experience with cloud infrastructure (AWS or GCP), Docker containerization, and CI/CD pipelines.</li>
        <li>Demonstrated knowledge of web application security, OAuth2, and RESTful API standards.</li>
      </ul>

      <h3>Benefits & Perks</h3>
      <ul>
        <li>100% remote flexibility with home office stipend.</li>
        <li>Comprehensive medical, dental, and vision insurance coverage.</li>
        <li>Generous paid time off (PTO) and annual learning allowance.</li>
        <li>Annual team retreats in exciting international locations.</li>
      </ul>
    `,
    tags: ['React', 'Node.js', 'PostgreSQL', 'TypeScript', 'Remote'],
    featured: true,
  },
  {
    id: 'job-2',
    slug: 'junior-data-analyst-e-commerce',
    title: 'Junior Data Analyst (SQL & Power BI)',
    company: 'Velocity Retail Group',
    companyLogo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=120&auto=format&fit=crop&q=80',
    location: 'New York, NY (Hybrid)',
    isRemote: false,
    type: 'Full-Time',
    category: 'Finance & Banking',
    salary: '$68,000 - $82,000 / yr',
    experience: '1 - 2 Years (Freshers with portfolio welcome)',
    publishedAt: '2026-11-24T14:15:00Z',
    deadline: '2026-12-25',
    applyUrl: 'https://example.com/apply/velocity-data',
    summary: 'Analyze consumer buying trends, optimize marketing spend dashboards, and deliver actionable business intelligence for top brands.',
    contentHtml: `
      <h3>Job Overview</h3>
      <p>Velocity Retail Group is expanding its digital analytics branch. We are looking for an analytical thinker who thrives on translating raw customer engagement data into actionable commercial insights.</p>
      
      <h3>What You Will Do</h3>
      <ul>
        <li>Write efficient SQL queries to extract data from warehouse tables (Snowflake/BigQuery).</li>
        <li>Design clean, intuitive Power BI and Tableau dashboards for marketing and supply chain leaders.</li>
        <li>Identify sales conversion bottlenecks across mobile and desktop customer funnels.</li>
        <li>Prepare weekly executive metric reports and conduct cohort retention studies.</li>
      </ul>

      <h3>Ideal Candidate Profile</h3>
      <ul>
        <li>Bachelor's degree in Analytics, Statistics, Computer Science, Economics, or related fields.</li>
        <li>Proficiency in SQL data aggregation, window functions, and joining large datasets.</li>
        <li>Familiarity with dashboard tools (Power BI, Tableau, or Looker Studio).</li>
        <li>Strong communication skills and enthusiasm for retail trends.</li>
      </ul>
    `,
    tags: ['SQL', 'Power BI', 'Data Analytics', 'Excel', 'Hybrid'],
    featured: true,
  },
  {
    id: 'job-3',
    slug: 'digital-marketing-specialist-seo-sem',
    title: 'Digital Marketing & Content Growth Specialist',
    company: 'Luminary Media Lab',
    companyLogo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=120&auto=format&fit=crop&q=80',
    location: 'Chicago, IL / Remote',
    isRemote: true,
    type: 'Full-Time',
    category: 'Marketing & Sales',
    salary: '$60,000 - $75,000 / yr',
    experience: '2+ Years',
    publishedAt: '2026-11-23T11:00:00Z',
    deadline: '2026-12-20',
    applyUrl: 'https://example.com/apply/luminary-marketing',
    summary: 'Lead organic search visibility campaigns, craft high-ranking content strategies, and manage Google Ads budgets.',
    contentHtml: `
      <h3>Position Overview</h3>
      <p>Luminary Media Lab partners with high-growth SaaS and e-commerce companies. We need a creative, data-driven Digital Marketing Specialist to execute our organic growth roadmap.</p>

      <h3>Responsibilities</h3>
      <ul>
        <li>Conduct keyword research, competitive analysis, and on-page content optimization.</li>
        <li>Manage PPC advertising campaigns across Google Ads and LinkedIn Ads.</li>
        <li>Coordinate with freelance copywriters and graphic designers to publish authoritative articles.</li>
        <li>Monitor Core Web Vitals, organic impressions, and conversion metrics using Google Search Console and GA4.</li>
      </ul>

      <h3>Skills Required</h3>
      <ul>
        <li>2+ years in SEO, content marketing, or digital campaign management.</li>
        <li>Hands-on mastery of Ahrefs/Semrush, Google Search Console, and WordPress/CMS platforms.</li>
        <li>Proven track record of improving organic rankings and driving qualified inbound leads.</li>
      </ul>
    `,
    tags: ['SEO', 'Content Marketing', 'Google Ads', 'GA4', 'Remote'],
    featured: false,
  },
  {
    id: 'job-4',
    slug: 'customer-success-representative-remote',
    title: 'Customer Support & Success Representative',
    company: 'CloudFlow Desk',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&auto=format&fit=crop&q=80',
    location: 'Remote (US & Canada)',
    isRemote: true,
    type: 'Full-Time',
    category: 'Customer Support',
    salary: '$48,000 - $58,000 / yr',
    experience: '1+ Years in Helpdesk or Support',
    publishedAt: '2026-11-22T09:45:00Z',
    deadline: '2026-12-15',
    applyUrl: 'https://example.com/apply/cloudflow-support',
    summary: 'Help global users solve software queries via live chat and email ticketing while maintaining 98%+ customer satisfaction.',
    contentHtml: `
      <h3>Role Summary</h3>
      <p>CloudFlow Desk is looking for friendly, articulate support champions who love troubleshooting customer challenges and turning frustrated users into brand advocates.</p>

      <h3>Key Tasks</h3>
      <ul>
        <li>Respond promptly to inbound help tickets via Zendesk, email, and live chat.</li>
        <li>Guide new customers through onboarding walkthroughs and configuration settings.</li>
        <li>Identify recurring bug reports and escalate them clearly to engineering with repro steps.</li>
        <li>Write clear self-service knowledge base articles to empower end users.</li>
      </ul>

      <h3>Candidate Requirements</h3>
      <ul>
        <li>Empathetic communication skills with native-level English written fluency.</li>
        <li>Experience using helpdesk systems (Zendesk, Intercom, or Freshdesk).</li>
        <li>Ability to handle 35-45 tickets daily with high accuracy and kindness.</li>
      </ul>
    `,
    tags: ['Customer Support', 'Zendesk', 'Chat Support', 'Remote'],
    featured: false,
  },
  {
    id: 'job-5',
    slug: 'graduate-engineer-trainee-civil-govt-contract',
    title: 'Assistant Project Engineer (Infrastructure & Public Works)',
    company: 'Metro Infrastructure Board',
    companyLogo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=120&auto=format&fit=crop&q=80',
    location: 'Austin, TX (On-Site)',
    isRemote: false,
    type: 'Contract',
    category: 'Government / Public',
    salary: '$72,000 - $85,000 / yr',
    experience: 'Entry-Level / 0-2 Years',
    publishedAt: '2026-11-21T16:20:00Z',
    deadline: '2026-12-31',
    applyUrl: 'https://example.com/apply/metro-infra',
    summary: 'Assist senior civil engineers with municipal roadway upgrades, safety inspection audits, and environmental compliance documentation.',
    contentHtml: `
      <h3>Public Notice / Career Announcement</h3>
      <p>The Metro Infrastructure Board invites applications from qualified engineering graduates for contract appointments supporting regional highway and transit modernizations.</p>

      <h3>Scope of Duties</h3>
      <ul>
        <li>Inspect field construction activities to verify adherence to municipal blueprints and standards.</li>
        <li>Review material test reports (concrete slump, asphalt density) and track contractor deliverables.</li>
        <li>Assist with zoning permit verifications and environmental impact surveys.</li>
        <li>Maintain daily project logs and safety audit compliance registers.</li>
      </ul>

      <h3>Eligibility</h3>
      <ul>
        <li>B.S. in Civil, Mechanical, or Environmental Engineering from an accredited university.</li>
        <li>EIT (Engineer-in-Training) certification or eligibility to obtain within 12 months preferred.</li>
        <li>Valid driver's license and willingness to conduct site inspections.</li>
      </ul>
    `,
    tags: ['Civil Engineering', 'Public Works', 'On-Site', 'Inspection'],
    featured: false,
  },
  {
    id: 'job-6',
    slug: 'front-end-developer-internship-summer-2027',
    title: 'Frontend Web Developer Intern (Summer Cohort)',
    company: 'PixelCraft Studios',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    location: 'Remote',
    isRemote: true,
    type: 'Internship',
    category: 'Technology',
    salary: '$28 - $35 / hr',
    experience: 'Students / Recent Grads',
    publishedAt: '2026-11-20T10:00:00Z',
    deadline: '2027-01-15',
    applyUrl: 'https://example.com/apply/pixelcraft-intern',
    summary: 'Gain hands-on experience building interactive React interfaces, animations, and reusable UI design system components.',
    contentHtml: `
      <h3>Internship Overview</h3>
      <p>PixelCraft Studios is welcoming passionate student developers to our 12-week paid summer internship program. You will be matched with a senior mentor and build real customer-facing features.</p>

      <h3>What You Will Learn & Build</h3>
      <ul>
        <li>Develop interactive UI components using React, Tailwind CSS, and Framer Motion.</li>
        <li>Work with RESTful and GraphQL APIs to fetch and render dynamic application state.</li>
        <li>Learn modern Git workflows, pull request reviews, and accessibility (a11y) standards.</li>
        <li>Present your capstone feature to company leadership at the conclusion of the program.</li>
      </ul>

      <h3>Qualifications</h3>
      <ul>
        <li>Enrolled in a Computer Science or Software Engineering program (or equivalent self-taught bootcamp).</li>
        <li>Solid understanding of HTML5, CSS3, modern JavaScript (ES6+), and basic React.</li>
        <li>Curiosity, eagerness to receive constructive feedback, and teamwork mindset.</li>
      </ul>
    `,
    tags: ['React', 'JavaScript', 'CSS', 'Internship', 'Remote'],
    featured: false,
  }
];

export const SAMPLE_BLOGS: BlogPostItem[] = [
  {
    id: 'blog-1',
    slug: 'how-to-optimize-resume-for-ats-scanners',
    title: 'How to Beat the ATS: 7 Proven Resume Formatting Rules That Get You Interviews',
    category: 'Career Advice',
    author: {
      name: 'Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80'
    },
    publishedAt: '2026-11-25T10:00:00Z',
    readTimeMinutes: 5,
    coverImage: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&auto=format&fit=crop&q=80',
    summary: 'Over 75% of job applications are filtered out by Applicant Tracking Systems before a human ever sees them. Learn the simple formatting tweaks that boost your callback rate.',
    contentHtml: `
      <p>When applying for positions online, your first hurdle is rarely a hiring manager. Most mid-to-large employers route incoming resumes through automated Applicant Tracking Systems (ATS) like Workday, Greenhouse, and Lever. These bots scan your resume, extract key phrases, and score your relevancy against the job listing.</p>

      <h2>1. Use Clean, Standard Formatting</h2>
      <p>Avoid fancy multi-column graphics, text boxes, tables, and icons. ATS parsers read from left-to-right and top-to-bottom. Complex layouts frequently cause the parser to scramble work experience dates or merge separate job titles together into gibberish.</p>

      <h2>2. Align Keyword Terminology Directly With the Job Posting</h2>
      <p>If the job description lists "Project Management" and "Agile Sprint Planning", do not abbreviate them simply as "Scrum tasks". Mirror the exact vocabulary used by the employer in your bullet points where truthfully applicable.</p>

      <h2>3. Choose Universal Section Headings</h2>
      <p>Stick to recognized standard headers: <strong>Work Experience</strong>, <strong>Education</strong>, <strong>Skills</strong>, and <strong>Certifications</strong>. Creative headers like "My Professional Odyssey" confuse parsing algorithms.</p>

      <h2>4. Focus on Quantifiable Impact</h2>
      <p>Hiring algorithms and human interviewers alike favor metric-backed results. Instead of writing "Handled client support requests," write "Resolved 45+ daily customer support tickets while maintaining a 98.4% CSAT rating over 12 months."</p>
    `,
    tags: ['Resume Tips', 'ATS', 'Job Search', 'Career Growth']
  },
  {
    id: 'blog-2',
    slug: 'top-10-common-interview-questions-and-answers',
    title: 'The Top 10 Job Interview Questions in 2026 (With Sample Winning Answers)',
    category: 'Interview Preparation',
    author: {
      name: 'Marcus Vance',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80'
    },
    publishedAt: '2026-11-22T14:30:00Z',
    readTimeMinutes: 7,
    coverImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80',
    summary: 'Master the behavioral questions every recruiter asks, using the structured STAR framework to highlight your problem-solving competence.',
    contentHtml: `
      <p>Modern job interviews focus heavily on behavioral assessment. Recruiters want evidence of how you handled adversity, negotiated competing deadlines, and collaborated with teammates in past roles.</p>

      <h2>The STAR Method Explained</h2>
      <p>Whenever you are asked "Tell me about a time when...", structure your response using STAR:</p>
      <ul>
        <li><strong>Situation:</strong> Briefly set the scene (who, when, what was at stake).</li>
        <li><strong>Task:</strong> Explain what your specific responsibility was.</li>
        <li><strong>Action:</strong> Detail the tactical steps you executed to resolve the hurdle.</li>
        <li><strong>Result:</strong> Share the concrete outcome, ideally supported by metrics or positive feedback.</li>
      </ul>

      <h2>Sample Question: "Tell Me About a Time You Disagreed With a Decision"</h2>
      <p><em>Effective response:</em> "At my previous company, our team planned to launch an updated checkout page without conducting cross-device testing. I raised concerns respectfully during our standup, presenting benchmark data showing 60% of our traffic arrived from mobile. I offered to coordinate a rapid 48-hour testing cycle. We caught two critical bugs that would have prevented checkout on iOS Safari, saving significant revenue on launch day."</p>
    `,
    tags: ['Interview Tips', 'STAR Method', 'Career Prep']
  },
  {
    id: 'blog-3',
    slug: 'remote-work-productivity-hacks-burnout-prevention',
    title: 'Remote Work Mastery: How to Stay Productive Without Burning Out',
    category: 'Workplace Trends',
    author: {
      name: 'Sarah Jenkins',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80'
    },
    publishedAt: '2026-11-18T09:00:00Z',
    readTimeMinutes: 4,
    coverImage: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=80',
    summary: 'Working from home offers immense flexibility, but boundaries easily blur. Discover practical rituals to shut down at the end of the day and preserve mental energy.',
    contentHtml: `
      <p>Working from home offers flexibility and eliminates commutes, but without physical boundaries between office and personal living space, working hours often creep late into the night.</p>

      <h2>Create a "Fake Commute"</h2>
      <p>Bookend your workday with a 15-minute routine. A morning stroll around the block or brewing coffee without glancing at your phone provides a clear cognitive transition into working mode. Repeat the walk at the end of the day to officially "leave the office".</p>

      <h2>Dedicated Workspace Separation</h2>
      <p>If possible, avoid working from bed or your relaxation sofa. Keep your laptop and work monitors in a distinct area so your brain associates rest areas strictly with downtime.</p>

      <h2>Aggressive Notification Boundaries</h2>
      <p>Turn off Slack and email notifications on your personal smartphone after hours. If a true emergency happens, your team can call you directly.</p>
    `,
    tags: ['Remote Work', 'Productivity', 'Work Life Balance']
  }
];
