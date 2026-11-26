import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';
import AdSenseSlot from '@/components/AdSenseSlot';

export const metadata: Metadata = {
  title: 'Privacy Policy | GDPR & AdSense Compliant',
  description: 'Our Privacy Policy details how we handle user data, cookies, Google AdSense DART cookies, and your data protection rights.',
};

export default function PrivacyPolicyPage() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'CareerSprint';
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://careersprint.com';
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'support@careersprint.com';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 mb-6">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-3">
          <ShieldCheck className="w-3.5 h-3.5" />
          Last Updated: November 2026 • GDPR & AdSense Compliant
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          At {siteName} (accessible from {siteUrl}), one of our main priorities is the privacy of our visitors. This Privacy Policy document outlines the types of information collected and recorded by {siteName} and how we use it.
        </p>
      </div>

      <div className="space-y-6 text-slate-700 text-sm leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Lock className="w-4 h-4 text-blue-700" />
            1. Consent
          </h2>
          <p>
            By using our website, you hereby consent to our Privacy Policy and agree to its terms. If you have additional questions, contact us at{' '}
            <a href={`mailto:${contactEmail}`} className="text-blue-700 underline font-medium">
              {contactEmail}
            </a>.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Eye className="w-4 h-4 text-blue-700" />
            2. Information We Collect
          </h2>
          <p>
            {siteName} is an open-access jobs portal. We do not require visitors to register or provide sensitive personal information just to browse jobs or read career articles.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-700" />
            3. Log Files
          </h2>
          <p>
            {siteName} follows standard procedures of using log files (IP addresses, browser type, Internet Service Provider, date/time stamp, referring pages). These are not linked to personally identifiable information.
          </p>
        </section>

        {/* AdSense Notice Box */}
        <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 space-y-2">
          <h3 className="text-base font-bold text-amber-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-700" />
            4. Google AdSense & DoubleClick DART Cookies
          </h3>
          <p className="text-xs text-amber-900 leading-relaxed">
            Google is a third-party vendor on our site. It uses cookies, known as DART cookies, to serve ads based upon visits to our site and other sites on the internet.
          </p>
          <p className="text-xs text-amber-900 leading-relaxed">
            Visitors may opt out of the use of DART cookies by visiting the Google Ad and Content Network Privacy Policy:{' '}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-800 underline font-semibold break-all"
            >
              https://policies.google.com/technologies/ads
            </a>
          </p>
        </div>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">
            5. CCPA & GDPR Privacy Rights
          </h2>
          <p>
            Users are entitled to data access, rectification, erasure, and restriction rights under GDPR and CCPA. We do not sell your personal data.
          </p>
        </section>
      </div>

      <AdSenseSlot className="mt-8" />
    </div>
  );
}
