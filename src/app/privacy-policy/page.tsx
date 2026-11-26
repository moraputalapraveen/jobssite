import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2, UserCheck, Bell } from 'lucide-react';
import AdSenseSlot from '@/components/AdSenseSlot';

export const metadata: Metadata = {
  title: 'Privacy Policy | Google AdSense, GDPR & CCPA Compliant',
  description: 'Our comprehensive Privacy Policy details how we handle user data, cookies, Google AdSense DoubleClick DART cookies, third-party advertising networks, and data protection rights.',
};

export default function PrivacyPolicyPage() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'Hireme4job';
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hireme4job.vercel.app';
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hireme4you4@gmail.com';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-3">
          <ShieldCheck className="w-3.5 h-3.5" />
          Last Updated: November 2026 • Fully Compliant with Google AdSense, GDPR & CCPA
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
          At {siteName} (accessible from {siteUrl}), the privacy of our visitors is of extreme importance to us. This Privacy Policy document outlines the types of personal information collected and recorded by {siteName} and how we use it in strict compliance with global data protection laws and digital advertising standards.
        </p>
      </div>

      <div className="space-y-8 text-slate-700 text-sm leading-relaxed">
        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Lock className="w-4 h-4 text-blue-700" />
            1. Consent & Scope
          </h2>
          <p>
            By using our website, you hereby consent to our Privacy Policy and agree to its terms. This policy applies exclusively to our online activities and is valid for visitors to our website regarding the information shared and/or collected on {siteName}.
          </p>
          <p>
            If you have additional questions or require more information regarding our Privacy Policy, please contact our Data Protection Desk directly at{' '}
            <a href={`mailto:${contactEmail}`} className="text-blue-700 underline font-semibold">
              {contactEmail}
            </a>.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Eye className="w-4 h-4 text-blue-700" />
            2. Information We Collect
          </h2>
          <p>
            {siteName} is a curated employment information portal. We do not require visitors to register an account, purchase subscriptions, or provide sensitive banking information simply to browse job alerts or read career guidance articles.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>
              <strong>Direct Communications:</strong> If you contact us via our Contact Form or email desk, we receive your name, email address, message subject, and the contents of your communication. This information is strictly used to address your feedback, job verification notices, or inquiries.
            </li>
            <li>
              <strong>Job Applications:</strong> When you click &quot;Apply on Official Career Site&quot; on any vacancy, you are routed directly to the verified employer&apos;s ATS or recruitment portal. We do not store or process candidate resumes or applications on our servers.
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-700" />
            3. Log Files & Analytics
          </h2>
          <p>
            {siteName} follows standard industry procedures of utilizing log files. These files log visitors when they visit websites. All modern hosting platforms and web analytics providers perform this as part of infrastructure diagnostics.
          </p>
          <p>
            The information collected inside log files includes Internet Protocol (IP) addresses, browser type, Internet Service Provider (ISP), date/time stamps, referring/exit pages, and the number of clicks. This data is not linked to any information that is personally identifiable. The purpose of this information is for administering the site, analyzing user movement trends, tracking technical errors, and gathering broad demographic insights.
          </p>
        </section>

        {/* Section 4 - Crucial for Google AdSense Approval */}
        <div className="p-5 rounded-lg bg-amber-50 border border-amber-300 space-y-3">
          <h3 className="text-base font-bold text-amber-950 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-amber-700 shrink-0" />
            4. Google AdSense & DoubleClick DART Cookies Policy
          </h3>
          <p className="text-xs text-amber-950 leading-relaxed">
            Google is a third-party vendor on our website. Google uses cookies, specifically known as <strong>DART cookies</strong>, to serve advertisements to our website visitors based upon their visit to {siteUrl} and other websites across the internet.
          </p>
          <p className="text-xs text-amber-950 leading-relaxed">
            Visitors may choose to opt out of the use of DART cookies by visiting the Google Ad and Content Network Privacy Policy at the following official link:
          </p>
          <div className="p-2.5 rounded bg-white border border-amber-200">
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 underline font-semibold text-xs break-all"
            >
              https://policies.google.com/technologies/ads
            </a>
          </div>
          <p className="text-xs text-amber-950 leading-relaxed">
            Users can also manage their personalized advertising preferences or opt out of third-party vendor cookie tracking by visiting the Network Advertising Initiative (NAI) opt-out page at{' '}
            <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer" className="underline font-semibold">
              www.aboutads.info/choices
            </a>.
          </p>
        </div>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            5. Third-Party Advertisers and Privacy Policies
          </h2>
          <p>
            {siteName}&apos;s Privacy Policy does not apply to other advertisers or websites. Thus, we advise you to consult the respective Privacy Policies of these third-party ad servers or affiliate networks for more detailed information. It may include their practices and instructions about how to opt-out of certain options.
          </p>
          <p>
            You can choose to disable cookies through your individual browser options. Detailed information about cookie management with specific web browsers can be found at the browsers&apos; respective websites (Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge).
          </p>
        </section>

        {/* Section 6 - CCPA Rights */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-blue-700" />
            6. CCPA Privacy Rights (Do Not Sell My Personal Information)
          </h2>
          <p>
            Under the California Consumer Privacy Act (CCPA), California consumers have the right to:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Request that a business disclose the categories and specific pieces of personal data collected about consumers.</li>
            <li>Request that a business delete any personal data about the consumer that a business collected.</li>
            <li>Request that a business that sells a consumer&apos;s personal data, not sell the consumer&apos;s personal data. <strong>We do not sell your personal data.</strong></li>
          </ul>
          <p>
            If you submit a formal CCPA request, we have one month to respond to you. To exercise any of these rights, please contact us at <a href={`mailto:${contactEmail}`} className="text-blue-700 underline font-semibold">{contactEmail}</a>.
          </p>
        </section>

        {/* Section 7 - GDPR Data Protection Rights */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-700" />
            7. GDPR Data Protection Rights
          </h2>
          <p>
            We ensure that all users are fully aware of their statutory data protection rights under the General Data Protection Regulation (GDPR):
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li><strong>The right to access:</strong> You have the right to request copies of your personal data.</li>
            <li><strong>The right to rectification:</strong> You have the right to request that we correct any information you believe is inaccurate or incomplete.</li>
            <li><strong>The right to erasure:</strong> You have the right to request that we erase your personal data under certain conditions.</li>
            <li><strong>The right to restrict processing:</strong> You have the right to request that we restrict the processing of your personal data.</li>
            <li><strong>The right to object to processing:</strong> You have the right to object to our processing of your personal data.</li>
            <li><strong>The right to data portability:</strong> You have the right to request that we transfer collected data to another organization, or directly to you.</li>
          </ul>
        </section>

        {/* Section 8 - COPPA */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            8. Children&apos;s Information (COPPA Compliance)
          </h2>
          <p>
            Another part of our commitment is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor their online activity.
          </p>
          <p>
            {siteName} does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you believe that your child provided this kind of information on our website, we strongly encourage you to contact us immediately and we will make our best efforts to promptly remove such records.
          </p>
        </section>

        {/* Section 9 - Contact & DPO */}
        <section className="space-y-3 pt-4 border-t border-slate-200">
          <h2 className="text-lg font-bold text-slate-900">
            9. Privacy Inquiries & Contact
          </h2>
          <p>
            If you have questions, feedback, or wish to exercise your legal data privacy rights, please reach out to our team:
          </p>
          <div className="p-4 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-800 space-y-1">
            <p><strong>Entity:</strong> {siteName} Editorial & Privacy Team</p>
            <p><strong>Official Email:</strong> <a href={`mailto:${contactEmail}`} className="text-blue-700 underline font-semibold">{contactEmail}</a></p>
            <p><strong>Operating Base:</strong> Hyderabad, Telangana, India</p>
            <p><strong>Contact Desk:</strong> <Link href="/contact" className="text-blue-700 underline font-semibold">Online Support & Grievance Desk</Link></p>
          </div>
        </section>
      </div>

      <AdSenseSlot className="mt-8" />
    </div>
  );
}
