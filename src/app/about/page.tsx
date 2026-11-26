import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, CheckCircle2, Target, HeartHandshake, ArrowRight } from 'lucide-react';
import AdSenseSlot from '@/components/AdSenseSlot';

export const metadata: Metadata = {
  title: 'About Us | Editorial Standards & Verification',
  description: 'Learn about our mission to provide authentic, verified job openings, free career tips, and help job seekers navigate their careers.',
};

export default function AboutPage() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'CareerSprint';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Hero */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-3">
          <Award className="w-3.5 h-3.5" />
          Empowering Job Seekers Everywhere
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Connecting Talent to Verified Careers
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          {siteName} is a curated employment portal and career publication built to bring transparency, clarity, and speed to the modern job hunt.
        </p>
      </div>

      {/* Story & Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-2">
          <div className="w-9 h-9 rounded bg-blue-50 text-blue-700 flex items-center justify-center">
            <Target className="w-4 h-4" />
          </div>
          <h2 className="text-base font-bold text-slate-900">
            Our Purpose
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Finding a job today shouldn&apos;t feel like navigating a maze of hidden paywalls and misleading job listings. We curate verified vacancies from corporate career portals directly to job seekers.
          </p>
        </div>

        <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-2">
          <div className="w-9 h-9 rounded bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <HeartHandshake className="w-4 h-4" />
          </div>
          <h2 className="text-base font-bold text-slate-900">
            100% Free For Candidates
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Career opportunities should always remain freely accessible. We never charge job seekers for searching vacancies, reading career guides, or applying directly to hiring companies.
          </p>
        </div>
      </div>

      {/* Verification standards */}
      <div className="border border-slate-200 rounded-lg p-5 sm:p-6 bg-white mb-8 space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Our Job Verification Standards
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
          <div className="p-3 rounded bg-slate-50 border border-slate-200">
            <strong className="block text-slate-800 font-semibold mb-1">1. Official Source Verification</strong>
            All openings are cross-checked with official employer career portals and corporate ATS links.
          </div>
          <div className="p-3 rounded bg-slate-50 border border-slate-200">
            <strong className="block text-slate-800 font-semibold mb-1">2. Direct Routing</strong>
            Candidates apply directly on the hiring employer&apos;s verified portal.
          </div>
          <div className="p-3 rounded bg-slate-50 border border-slate-200">
            <strong className="block text-slate-800 font-semibold mb-1">3. Anti-Scam Zero Tolerance</strong>
            Any listing asking for payment or security deposits is immediately rejected and blacklisted.
          </div>
          <div className="p-3 rounded bg-slate-50 border border-slate-200">
            <strong className="block text-slate-800 font-semibold mb-1">4. Actionable Career Tips</strong>
            Interview preparation guides and resume advice drafted to help candidates succeed.
          </div>
        </div>
      </div>

      <AdSenseSlot className="mt-8" />
    </div>
  );
}
