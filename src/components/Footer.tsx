import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'Hireme4job';
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hireme4you4@gmail.com';

  return (
    <footer className="w-full bg-slate-900 text-slate-400 border-t border-slate-800 mt-12 text-xs">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
          {/* Brand */}
          <div className="space-y-2">
            <span className="font-bold text-sm text-white">{siteName}</span>
            <p className="text-slate-400 text-xs leading-relaxed">
              Curated employment board, walk-in alerts, and practical career tips for job seekers.
            </p>
            <p className="text-[11px] text-slate-500 pt-1">
              Email: <a href={`mailto:${contactEmail}`} className="text-slate-300 hover:underline">{contactEmail}</a>
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <span className="font-bold text-slate-200 block">Community & Links</span>
            <ul className="space-y-1">
              <li>
                <a
                  href={process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL || 'https://whatsapp.com/channel/0029Vb767HICcW4rTeQV3k43'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
                >
                  WhatsApp Channel &rarr;
                </a>
              </li>
              <li><Link href="/" className="hover:text-white">All Jobs</Link></li>
              <li><Link href="/blog" className="hover:text-white">Career Articles</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact Desk</Link></li>
            </ul>
          </div>

          {/* AdSense Legal Compliance */}
          <div className="space-y-2">
            <span className="font-bold text-slate-200 block">Legal & Policies</span>
            <ul className="space-y-1">
              <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy (GDPR / CCPA)</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms & Conditions</Link></li>
              <li><Link href="/disclaimer" className="hover:text-white text-amber-300">Disclaimer & Scam Notice</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-slate-500 text-[11px]">
          <span>© 2026 {siteName}. All rights reserved. Free for job seekers.</span>
          <span>Participates in Google AdSense digital advertising.</span>
        </div>
      </div>
    </footer>
  );
}
