import React from 'react';
import Link from 'next/link';
import { BlogPostItem } from '@/types';
import { Clock, Calendar } from 'lucide-react';

interface BlogCardProps {
  post: BlogPostItem;
}

export default function BlogCard({ post }: BlogCardProps) {
  const publishedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between hover:border-slate-300 transition">
      <div className="space-y-2">
        <span className="text-[11px] font-semibold text-blue-700 uppercase tracking-wide">
          {post.category}
        </span>

        <Link href={`/blog/${post.slug}`} className="block">
          <h3 className="font-bold text-sm text-slate-900 hover:text-blue-700 transition line-clamp-2">
            {post.title}
          </h3>
        </Link>

        <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
          {post.summary}
        </p>
      </div>

      <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
        <span>{publishedDate}</span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {post.readTimeMinutes} min read
        </span>
      </div>
    </div>
  );
}
