import type { Metadata } from 'next';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import AdSenseSlot from '@/components/AdSenseSlot';

export const metadata: Metadata = {
  title: 'Disclaimer & Anti-Scam Notice',
  description: 'Read our official disclaimer regarding employment postings, recruitment scams, and third-party external links.',
};

export default function DisclaimerPage() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'CareerSprint';
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'support@careersprint.com';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="border-b border-slate-200 pb-6 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Disclaimer & Scam Notice
        </h1>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Please read this advisory carefully before applying to any vacancy listed on {siteName}.
        </p>
      </div>

      {/* Red Alert Scam Warning */}
      <div className="p-5 rounded-lg bg-rose-50 border border-rose-200 mb-8 space-y-2">
        <h2 className="text-base font-bold text-rose-900 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
          Critical Advisory: Never Pay for a Job Application or Interview!
        </h2>
        <p className="text-xs text-rose-900 leading-relaxed">
          <strong>Legitimate employers will NEVER ask job seekers to pay application fees, security deposits, interview charges, or training bond costs.</strong>
        </p>
        <p className="text-xs text-rose-900 leading-relaxed">
          If anyone asks for money claiming to represent a listed company, stop communication immediately and report it to{' '}
          <a href={`mailto:${contactEmail}`} className="underline font-bold text-rose-800">
            {contactEmail}
          </a>.
        </p>
      </div>

      <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">
            1. Informational Purpose
          </h2>
          <p>
            All information on {siteName} is published in good faith for general information. While our desk verifies official career links, {siteName} does not warrant 100% completeness or accuracy.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">
            2. External Links
          </h2>
          <p>
            When clicking &quot;Apply on Official Site&quot;, you are redirected to third-party employer portals. We have no control over external site privacy practices or hiring decisions.
          </p>
        </section>
      </div>

      <AdSenseSlot className="mt-8" />
    </div>
  );
}
