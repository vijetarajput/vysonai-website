import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import BlogHero from './components/BlogHero';
import BlogRow from './components/BlogRow';
import usePageSeo from '@/hooks/usePageSeo';
import { posts } from './posts';

export default function BlogPage() {
  usePageSeo({
    title: 'Blog | AI Agents, WhatsApp Automation & CRM Guides | VYSON-AI',
    description:
      'Practical guides on AI agents, WhatsApp automation, CRM and websites for small businesses in India. Plain-English explanations, no jargon, no invented statistics.',
    canonical: 'https://www.vysonai.com/blog',
  });

  const orderedPosts = [...posts].sort((a, b) => b.dateISO.localeCompare(a.dateISO));

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <BlogHero count={posts.length} />

      <section className="relative w-full pb-16 md:pb-24">
        <div className="relative w-full px-4 md:px-16 lg:px-28">
          <div className="border-t border-slate-200">
            {orderedPosts.map((post) => (
              <BlogRow key={post.slug} post={post} />
            ))}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-slate-200 pt-8">
            <p className="text-[13px] leading-relaxed text-slate-500 max-w-[460px]">
              New guides are written as we come across the same questions from business owners. If there is
              something you would like explained, tell us.
            </p>
            <Link to="/contact" className="group inline-flex items-center gap-4 cursor-pointer shrink-0">
              <span className="w-12 h-12 rounded-full bg-blue-700 flex items-center justify-center transition-all group-hover:bg-slate-900">
                <i className="ri-mail-line w-5 h-5 flex items-center justify-center text-white"></i>
              </span>
              <span className="text-[15px] text-slate-900 tracking-wide group-hover:translate-x-1 transition-transform whitespace-nowrap">
                Suggest a topic
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}