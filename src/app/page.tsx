import { fetchFromBlogger } from '@/lib/blogger';
import HomeJobBoard from '@/components/HomeJobBoard';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Verified Job Openings, Govt Vacancies & Career Articles',
  description: 'Search latest job alerts, remote positions, freshers opportunities, and actionable career guidance.',
};

export default async function HomePage() {
  const { jobs, blogs } = await fetchFromBlogger();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <HomeJobBoard initialJobs={jobs} initialBlogs={blogs} />
    </div>
  );
}
