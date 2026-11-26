'use client';

import React, { useState } from 'react';
import { Mail, Clock, Send, CheckCircle2, AlertTriangle, MapPin } from 'lucide-react';
import AdSenseSlot from '@/components/AdSenseSlot';

export default function ContactPage() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'Hireme4job';
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hireme4you4@gmail.com';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // Sends message directly to your Gmail inbox via free FormSubmit service
      const res = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `[${siteName} Contact Form] ${formData.subject} from ${formData.name}`,
          _replyto: formData.email,
          Name: formData.name,
          Email: formData.email,
          Subject: formData.subject,
          Message: formData.message,
        })
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
      } else {
        // Fallback to direct mailto if external service has temporary network issue
        window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.name + ' (' + formData.email + ')')}`;
        setSubmitted(true);
      }
    } catch (err) {
      // Graceful fallback to mail client
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.name + ' (' + formData.email + ')')}`;
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 mb-8 text-center max-w-2xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Contact Our Editorial Desk
        </h1>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Have feedback on a job listing, need to report an expired post, or have a recruitment query? Contact the {siteName} team below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* Info Sidebar */}
        <div className="space-y-3 md:col-span-1">
          {/* Email */}
          <div className="p-4 rounded-lg bg-white border border-slate-200 space-y-1 text-xs">
            <div className="flex items-center gap-1.5 text-blue-700 font-bold">
              <Mail className="w-3.5 h-3.5" />
              Official Email
            </div>
            <a href={`mailto:${contactEmail}`} className="text-slate-900 font-semibold hover:underline block break-all">
              {contactEmail}
            </a>
            <p className="text-slate-500 text-[11px] pt-1">
              All form submissions are routed directly to this inbox.
            </p>
          </div>

          {/* Location */}
          <div className="p-4 rounded-lg bg-white border border-slate-200 space-y-1 text-xs">
            <div className="flex items-center gap-1.5 text-blue-700 font-bold">
              <MapPin className="w-3.5 h-3.5" />
              Operating Location
            </div>
            <p className="text-slate-800 font-medium">Hyderabad, Telangana, India</p>
            <p className="text-slate-500 text-[11px]">Digital Publishing & Career Curation Desk</p>
          </div>

          {/* Response Commitment */}
          <div className="p-4 rounded-lg bg-white border border-slate-200 space-y-1 text-xs">
            <div className="flex items-center gap-1.5 text-blue-700 font-bold">
              <Clock className="w-3.5 h-3.5" />
              Response Time
            </div>
            <p className="text-slate-800 font-medium">Monday – Friday</p>
            <p className="text-slate-500 text-[11px]">We aim to respond to all inquiries within 24 to 48 business hours.</p>
          </div>

          {/* Anti-Scam Reporting */}
          <div className="p-4 rounded-lg bg-rose-50 border border-rose-200 space-y-1 text-xs">
            <div className="flex items-center gap-1.5 text-rose-700 font-bold">
              <AlertTriangle className="w-3.5 h-3.5" />
              Report a Fake Job / Scam
            </div>
            <p className="text-rose-900 text-[11px] leading-relaxed">
              If an employer or recruiter asks for money for interviews, select &quot;Report Fake Job / Recruitment Scam&quot; for priority review.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-2 p-5 sm:p-7 rounded-lg bg-white border border-slate-200">
          {submitted ? (
            <div className="text-center py-10 space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Message Delivered!</h2>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                Thank you for contacting {siteName}. Your message has been sent directly to <span className="font-semibold">{contactEmail}</span>.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 px-3.5 py-1.5 rounded bg-slate-100 text-slate-800 text-xs font-semibold hover:bg-slate-200"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-slate-300 text-slate-900 bg-white focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Your Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. rahul@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-slate-300 text-slate-900 bg-white focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Subject / Reason <span className="text-rose-500">*</span>
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-slate-900 bg-white focus:outline-none focus:border-blue-600"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Report Broken / Expired Job Link">Report Broken / Expired Job Link</option>
                  <option value="Report Fake Job / Recruitment Scam">Report Fake Job / Recruitment Scam (High Priority)</option>
                  <option value="Submit a Job Opening">Submit a Job Opening</option>
                  <option value="Editorial Correction / Feedback">Editorial Correction / Feedback</option>
                  <option value="Advertising / Business Partnership">Advertising / Business Partnership</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Please describe your query or provide the link to the relevant job posting..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 rounded border border-slate-300 text-slate-900 bg-white focus:outline-none focus:border-blue-600"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 rounded bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs transition cursor-pointer"
              >
                {isSubmitting ? 'Sending to Inbox...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Publisher Grievance & Content Notice */}
      <div className="p-4 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-600 space-y-1">
        <p className="font-semibold text-slate-800">
          Editorial & Grievance Notice:
        </p>
        <p>
          {siteName} is committed to publishing genuine career opportunities. If you are an employer wishing to update, claim, or remove your company&apos;s vacancy notification, please write directly to <a href={`mailto:${contactEmail}`} className="text-blue-700 font-semibold underline">{contactEmail}</a> with official corporate domain verification.
        </p>
      </div>

      <AdSenseSlot className="mt-8" />
    </div>
  );
}
