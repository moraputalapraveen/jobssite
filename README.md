# CareerSprint — Blogger-Powered Jobs & Career Portal

A modern, high-performance, mobile-responsive jobs website and editorial career publication built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

Designed specifically for **Google AdSense compliance**, **SEO visibility (Google Jobs schema)**, and **direct synchronization from Blogger**.

---

## 🚀 Key Features

1. **Blogger Synchronization:**
   - **Method A (No API Key Required):** Connect directly to your Blogger public JSON/RSS feed.
   - **Method B (Google Cloud API v3):** Use your Google Cloud API key and Blogger Blog ID for high-volume synchronization.
   - **Graceful Fallback:** Includes clean, realistic sample jobs & articles so the site works immediately out-of-the-box before setup.

2. **Automated Post Parsing:**
   - Automatically detects whether a Blogger post is a **Job Listing** or a **Career Article** based on labels/tags or content keywords.
   - Automatically extracts company name, role, salary range, location (Remote / On-site), job type (Full-Time, Contract, Internship, Walk-in), and official application URL.

3. **Google AdSense Ready & Compliant:**
   - Includes all required compliance pages essential for AdSense approval:
     - [`/privacy-policy`](file:///c:/newsite/src/app/privacy-policy/page.tsx) — Explicitly covers Google AdSense, DoubleClick DART cookies, log files, CCPA rights, and GDPR.
     - [`/terms`](file:///c:/newsite/src/app/terms/page.tsx) — Terms of service and user agreements.
     - [`/disclaimer`](file:///c:/newsite/src/app/disclaimer/page.tsx) — Anti-recruitment scam warning (reminding candidates that legitimate jobs never charge fees) and external link disclaimers.
     - [`/about`](file:///c:/newsite/src/app/about/page.tsx) — Human, non-AI editorial story and 4-step job verification standards.
     - [`/contact`](file:///c:/newsite/src/app/contact/page.tsx) — Working contact desk with email, office hours, and "Report a Fake Job" option.
   - Compliant Ad Placements with clear **"ADVERTISEMENT"** labeling to avoid policy violations.

4. **SEO & Structured Data:**
   - Google `JobPosting` JSON-LD schema on all job pages (for Google Jobs rich search snippets).
   - Google `BlogPosting` JSON-LD schema on article pages.
   - Dynamic `sitemap.xml` and `robots.txt` generated automatically.
   - OpenGraph and Twitter card metadata for high-converting social shares.

5. **Human, Non-Clumsy UI:**
   - Clean, lightweight, and responsive design optimized for mobile users.
   - Fast keyword and category search with instant live filtering (Remote, Technology, Banking, Govt, Internships).
   - Sticky "Apply Now" button on mobile job pages.

---

## 🛠️ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment (`.env.local`)
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

### 3. Connect Your Blogger Blog

Choose **either** Method 1 or Method 2:

#### Method 1: Instant Public Feed (Easiest — No Google Cloud setup required!)
In your `.env.local`:
```env
BLOGGER_FEED_URL=https://yourblogname.blogspot.com/feeds/posts/default?alt=json
```

#### Method 2: Google Cloud Blogger API v3 (Recommended for large blogs)
1. Go to [Google Cloud Console Credentials](https://console.cloud.google.com/apis/credentials).
2. Enable **Blogger API v3**.
3. Create an **API Key**.
4. Copy your **Blog ID** from your Blogger URL (`https://www.blogger.com/blog/posts/YOUR_BLOG_ID`).
5. In your `.env.local`:
```env
BLOGGER_BLOG_ID=1234567890123456789
BLOGGER_API_KEY=AIzaSyYourGoogleCloudApiKeyHere
```

---

## 🏷️ How to Label Posts in Blogger

When drafting posts on Blogger:

| Category | Recommended Blogger Labels |
|---|---|
| **Job Vacancies** | `Jobs`, `Tech`, `Remote`, `Finance`, `Govt`, `Engineering`, `Internship` |
| **Career Articles** | `Blog`, `Tips`, `Guide`, `Interview`, `Resume` |

- **For Job Posts:**
  - Post Title format: `Company Name - Job Title` (e.g. `Amazon - Cloud Solutions Architect` or `Infosys Hiring: System Engineer`)
  - Inside the post: Include your text and put the official application link inside an `<a href="...">Apply Here</a>` button.

---

## 💰 Enabling Google AdSense

Once your Google AdSense account is approved:
1. Open `.env.local`
2. Set your publisher client ID:
```env
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-1234567890123456
```
3. Restart your dev server or redeploy. Your live ads will immediately start serving in all pre-configured compliant banner and in-feed positions.

---

## 🏃 Run Development Server

```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
npm start
```
