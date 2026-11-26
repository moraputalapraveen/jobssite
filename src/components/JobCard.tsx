import React from 'react';
import Link from 'next/link';
import { JobItem } from '@/types';
import { MapPin, DollarSign, Clock, Building2 } from 'lucide-react';

interface JobCardProps {
  job: JobItem;
}

export default function JobCard({ job }: JobCardProps) {
  const publishedDate = new Date(job.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 hover:border-blue-500 hover:shadow-xs transition">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        {/* Left: Company & Details */}
        <div className="space-y-1.5 flex-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-xs text-slate-600">
              {job.company}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-blue-700 font-medium">
              {job.category}
            </span>
            {job.isRemote && (
              <span className="text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.2 rounded">
                Remote
              </span>
            )}
          </div>

          <Link href={`/jobs/${job.slug}`} className="block">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 hover:text-blue-700 transition">
              {job.title}
            </h2>
          </Link>

          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {job.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {job.location}
            </span>

            {job.salary && (
              <span className="flex items-center gap-1 font-semibold text-slate-700">
                <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                {job.salary}
              </span>
            )}

            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              {publishedDate}
            </span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="shrink-0 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
          <span className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium border border-slate-200">
            {job.type}
          </span>

          <Link
            href={`/jobs/${job.slug}`}
            className="px-3.5 py-1.5 rounded bg-blue-700 hover:bg-blue-800 text-white font-medium text-xs transition"
          >
            View & Apply
          </Link>
        </div>
      </div>
    </div>
  );
}
