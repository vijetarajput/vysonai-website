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
    <main className="min-h-screen bg-night-950">
      <Navbar />

      <BlogHero count={posts.length} />

      <section className="relative w-full pb-16 md:pb-24">
        <div className="relative w-full px-4 md:px-16 lg:px-28">
          <div className="border-t border-white/10">
            {orderedPosts.map((post) => (
              <BlogRow key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}