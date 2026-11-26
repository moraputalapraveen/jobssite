import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getJobBySlug, fetchFromBlogger } from '@/lib/blogger';
import AdSenseSlot from '@/components/AdSenseSlot';
import { 
  MapPin, 
  Briefcase, 
  DollarSign, 
  Clock, 
  Calendar, 
  ExternalLink, 
  AlertTriangle, 
  ChevronLeft,
  CheckCircle2
} from 'lucide-react';

interface JobPageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

export async function generateStaticParams() {
  const { jobs } = await fetchFromBlogger();
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    return { title: 'Job Not Found' };
  }

  return {
    title: `${job.title} - ${job.company}`,
    description: job.summary || `Apply for ${job.title} at ${job.company}. Location: ${job.location}.`,
  };
}

export default async function JobDetailPage({ params }: JobPageProps) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const publishedDate = new Date(job.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // Google JobPosting JSON-LD Schema
  const jsonLd = {
    '@context': 'https://schema.org/',
    '@type': 'JobPosting',
    title: job.title,
    description: job.contentHtml || job.summary,
    datePosted: job.publishedAt,
    validThrough: job.deadline ? `${job.deadline}T23:59:59Z` : undefined,
    employmentType: job.type === 'Full-Time' ? 'FULL_TIME' : 'OTHER',
    hiringOrganization: {
      '@type': 'Organization',
      name: job.company,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.location,
        addressCountry: 'US',
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-blue-700 flex items-center gap-1">
            <ChevronLeft className="w-3.5 h-3.5" /> Back to Jobs
          </Link>
          <span>/</span>
          <span>{job.category}</span>
          <span>/</span>
          <span className="font-medium text-slate-700">{job.company}</span>
        </div>

        {/* Main Job Info Header */}
        <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-slate-700">{job.company}</span>
                <span className="text-slate-300">•</span>
                <span className="text-xs text-blue-700 font-medium">{job.category}</span>
              </div>

              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
                {job.title}
              </h1>

              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {job.location}
                </span>
                <span>•</span>
                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                  {job.type}
                </span>
                {job.isRemote && (
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-medium">
                    Remote
                  </span>
                )}
                <span>•</span>
                <span>Posted: {publishedDate}</span>
              </div>
            </div>

            {/* Apply button */}
            <div className="shrink-0">
              <a
                href={job.applyUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs transition"
              >
                Apply on Official Site <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Highlights summary bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-slate-100 text-xs">
            <div className="p-2.5 rounded bg-slate-50 border border-slate-100">
              <span className="text-slate-400 block text-[11px]">Salary</span>
              <span className="font-bold text-slate-800">{job.salary || 'As per norms'}</span>
            </div>
            <div className="p-2.5 rounded bg-slate-50 border border-slate-100">
              <span className="text-slate-400 block text-[11px]">Experience</span>
              <span className="font-bold text-slate-800">{job.experience || 'Freshers / Exp'}</span>
            </div>
            <div className="p-2.5 rounded bg-slate-50 border border-slate-100">
              <span className="text-slate-400 block text-[11px]">Location</span>
              <span className="font-bold text-slate-800 truncate block">{job.location}</span>
            </div>
            <div className="p-2.5 rounded bg-slate-50 border border-slate-100">
              <span className="text-slate-400 block text-[11px]">Deadline</span>
              <span className="font-bold text-slate-800">{job.deadline || 'Apply Soon'}</span>
            </div>
          </div>
        </div>

        {/* AdSlot */}
        <AdSenseSlot slotId="job-top" format="horizontal" />

        {/* Job Description Content */}
        <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-7 space-y-4">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
            Job Details & Eligibility
          </h2>

          <div
            className="prose max-w-none text-slate-700 text-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: job.contentHtml }}
          />

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Tags: {job.tags.join(', ')}
            </span>
            <a
              href={job.applyUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="px-4 py-2 rounded bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs"
            >
              Apply Now
            </a>
          </div>
        </div>

        {/* Anti Scam Notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-xs text-amber-900 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Anti-Fraud Warning:</strong> Never pay money or security fees for job interviews or offer letters. Genuine employers will never demand payment. If an agency asks for money,{' '}
            <Link href="/contact" className="underline font-bold">report it immediately</Link>.
          </div>
        </div>

        <AdSenseSlot slotId="job-bottom" format="horizontal" />
      </div>
    </>
  );
}
