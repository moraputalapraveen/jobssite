import { fetchFromBlogger } from '@/lib/blogger';
import BlogCard from '@/components/BlogCard';
import AdSenseSlot from '@/components/AdSenseSlot';
import type { Metadata } from 'next';
import { BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Career Articles, Interview Tips & Resume Guides',
  description: 'Read advice on passing interviews, crafting ATS-compliant resumes, career growth trends, and workplace skills.',
};

export default async function BlogIndexPage() {
  const { blogs } = await fetchFromBlogger();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="border-b border-slate-200 pb-6 text-center max-w-2xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Career Articles & Guides
        </h1>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Recruiter-informed tips to help you stand out in competitive job markets and ace your interviews.
        </p>
      </div>

      <AdSenseSlot slotId="blog-index-top" format="horizontal" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {blogs.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      <AdSenseSlot slotId="blog-index-bottom" format="horizontal" />
    </div>
  );
}
