import type { Metadata } from 'next';
import Link from 'next/link';
import { Scale, FileCheck } from 'lucide-react';
import AdSenseSlot from '@/components/AdSenseSlot';

export const metadata: Metadata = {
  title: 'Terms and Conditions | User Agreement',
  description: 'Read the terms and conditions governing your use of our jobs and career guidance website.',
};

export default function TermsPage() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'CareerSprint';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="border-b border-slate-200 pb-6 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Terms & Conditions
        </h1>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Welcome to {siteName}. By accessing and browsing our job alerts and career resources, you acknowledge and agree to comply with the following terms of service.
        </p>
      </div>

      <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-blue-700" />
            1. Nature of the Service
          </h2>
          <p>
            {siteName} operates as a free, open-access employment aggregator. We curate publicly available job vacancies and educational articles. We do not charge job seekers any fees or subscription payments to view job openings or apply directly.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">
            2. Intellectual Property
          </h2>
          <p>
            All editorial content, guides, and UI designs belong to {siteName}. All company trademarks, names, and logos belong to their respective corporate entities and are referenced under fair-use principles.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">
            3. Limitation of Liability
          </h2>
          <p>
            {siteName} is not liable for decisions made based on published job guides or outcomes of applications submitted to external third-party employers.
          </p>
        </section>
      </div>

      <AdSenseSlot className="mt-8" />
    </div>
  );
}
