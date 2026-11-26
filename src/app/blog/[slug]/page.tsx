import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getBlogBySlug, fetchFromBlogger } from '@/lib/blogger';
import AdSenseSlot from '@/components/AdSenseSlot';
import { Clock, Calendar, ChevronLeft, ArrowRight, MessageCircle } from 'lucide-react';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

export async function generateStaticParams() {
  const { blogs } = await fetchFromBlogger();
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    return { title: 'Article Not Found' };
  }

  return {
    title: `${post.title} | Interview Tips`,
    description: post.summary,
  };
}

export default async function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const publishedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link href="/blog" className="hover:text-blue-700 flex items-center gap-1">
          <ChevronLeft className="w-3.5 h-3.5" /> Back to Interview Tips
        </Link>
        <span>/</span>
        <span className="text-blue-700 font-medium">{post.category}</span>
      </div>

      {/* Header */}
      <header className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6 space-y-3">
        <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">
          {post.category}
        </span>

        <h1 className="text-xl sm:text-3xl font-bold text-slate-900 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-3 text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>By {post.author.name}</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> {publishedDate}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {post.readTimeMinutes} min read
          </span>
        </div>
      </header>

      {/* Cover Image if present */}
      {post.coverImage && (
        <div className="rounded-lg overflow-hidden bg-white border border-slate-200">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-auto object-cover max-h-96"
          />
        </div>
      )}

      <AdSenseSlot slotId="article-top" format="horizontal" />

      {/* Article Content */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-8">
        <div
          className="prose max-w-none text-slate-800 text-sm sm:text-base leading-relaxed space-y-3"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </div>

      {/* WhatsApp Community Alert */}
      <div className="p-4 sm:p-5 rounded-lg bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-emerald-950 block text-sm">Join Hireme4you on WhatsApp</span>
            <span className="text-emerald-800">Get daily career guides, resume templates, and fast job alerts.</span>
          </div>
        </div>
        <a
          href={process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL || 'https://whatsapp.com/channel/0029Vb767HICcW4rTeQV3k43'}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center gap-1.5 shrink-0 transition shadow-sm"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          Join Channel
        </a>
      </div>

      <AdSenseSlot slotId="article-bottom" format="horizontal" />

      {/* Footer Explore CTA */}
      <div className="p-4 sm:p-5 rounded-lg bg-white border border-slate-200 flex items-center justify-between gap-3 text-xs">
        <div>
          <span className="font-bold text-slate-900 block text-sm">Looking for opportunities?</span>
          <span className="text-slate-500">Explore active vacancies verified by our team.</span>
        </div>
        <Link
          href="/"
          className="px-4 py-2 rounded bg-blue-700 text-white font-semibold flex items-center gap-1 shrink-0 hover:bg-blue-800"
        >
          View Jobs <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
