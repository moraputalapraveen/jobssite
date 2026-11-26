'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { JobItem, BlogPostItem, BloggerSyncStatus } from '@/types';
import JobCard from './JobCard';
import BlogCard from './BlogCard';
import AdSenseSlot from './AdSenseSlot';
import { Search, MapPin, Briefcase, FileText, CheckCircle2, ChevronRight, X } from 'lucide-react';

interface HomeJobBoardProps {
  initialJobs: JobItem[];
  initialBlogs: BlogPostItem[];
}

const CATEGORIES = [
  'All',
  'Technology',
  'Finance & Banking',
  'Government / Public',
  'Customer Support',
  'Marketing & Sales',
  'Remote',
  'Internship'
];

export default function HomeJobBoard({ initialJobs, initialBlogs }: HomeJobBoardProps) {
  const [activeTab, setActiveTab] = useState<'jobs' | 'blogs'>('jobs');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [onlyRemote, setOnlyRemote] = useState(false);

  // Filtered jobs
  const filteredJobs = useMemo(() => {
    return initialJobs.filter((job) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.tags.some((t) => t.toLowerCase().includes(q));

      const matchesCategory =
        selectedCategory === 'All'
          ? true
          : selectedCategory === 'Remote'
          ? job.isRemote
          : selectedCategory === 'Internship'
          ? job.type === 'Internship'
          : job.category === selectedCategory;

      const matchesRemote = onlyRemote ? job.isRemote : true;

      return matchesSearch && matchesCategory && matchesRemote;
    });
  }, [initialJobs, searchQuery, selectedCategory, onlyRemote]);

  // Filtered blogs
  const filteredBlogs = useMemo(() => {
    return initialBlogs.filter((blog) => {
      const q = searchQuery.toLowerCase().trim();
      return (
        !q ||
        blog.title.toLowerCase().includes(q) ||
        blog.category.toLowerCase().includes(q) ||
        blog.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [initialBlogs, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Simple, neat Search Box */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-xs">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1">
          Find Job Openings & Career Updates
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mb-4">
          Genuine vacancies, walk-ins, and career tips updated directly from our Blogger newsdesk.
        </p>

        {/* Input Bar */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search job title, skills, or company name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded focus:border-blue-600 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <label className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded text-xs text-slate-700 select-none cursor-pointer hover:bg-slate-50">
            <input
              type="checkbox"
              checked={onlyRemote}
              onChange={(e) => setOnlyRemote(e.target.checked)}
              className="rounded border-slate-300 text-blue-600"
            />
            <span>Remote Only</span>
          </label>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-3 border-t border-slate-100">
          <span className="text-xs font-semibold text-slate-500 mr-1">Categories:</span>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-2.5 py-1 rounded transition ${
                  active
                    ? 'bg-blue-700 text-white font-medium'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* WhatsApp Community Channel Banner */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5 text-emerald-950 font-medium">
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Follow the official <strong>Hireme4you</strong> channel on WhatsApp for fast job notifications & off-campus alerts!</span>
        </div>
        <a
          href={process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL || 'https://whatsapp.com/channel/0029Vb767HICcW4rTeQV3k43'}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shrink-0 transition shadow-sm"
        >
          Join WhatsApp &rarr;
        </a>
      </div>

      {/* Top Banner AdSense Slot */}
      <AdSenseSlot slotId="header-leaderboard" format="horizontal" />

      {/* Tabs */}
      <div className="border-b border-slate-200 flex items-center gap-6">
        <button
          onClick={() => setActiveTab('jobs')}
          className={`pb-2.5 text-sm font-bold flex items-center gap-2 border-b-2 transition ${
            activeTab === 'jobs'
              ? 'border-blue-700 text-blue-700'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          Jobs Available ({filteredJobs.length})
        </button>

        <button
          onClick={() => setActiveTab('blogs')}
          className={`pb-2.5 text-sm font-bold flex items-center gap-2 border-b-2 transition ${
            activeTab === 'blogs'
              ? 'border-blue-700 text-blue-700'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          Career Articles ({filteredBlogs.length})
        </button>
      </div>

      {/* Content */}
      {activeTab === 'jobs' ? (
        filteredJobs.length > 0 ? (
          <div className="space-y-3">
            {filteredJobs.slice(0, 3).map((job) => (
              <JobCard key={job.id} job={job} />
            ))}

            {/* In-feed Ad */}
            <AdSenseSlot slotId="infeed-jobs" format="auto" />

            {filteredJobs.slice(3).map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-slate-500">
            <p className="font-semibold text-slate-700">No jobs match your search.</p>
            <p className="text-xs mt-1">Try clearing your filters or search terms.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setOnlyRemote(false);
              }}
              className="mt-3 px-3 py-1.5 bg-blue-700 text-white rounded text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )
      ) : (
        /* Blog Tab */
        filteredBlogs.length > 0 ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {filteredBlogs.map((blog) => (
                <BlogCard key={blog.id} post={blog} />
              ))}
            </div>
            <AdSenseSlot slotId="infeed-blogs" format="auto" />
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-slate-500">
            <p className="font-semibold text-slate-700">No articles found.</p>
          </div>
        )
      )}

      {/* Bottom Ad */}
      <AdSenseSlot slotId="footer-banner" format="horizontal" />
    </div>
  );
}
