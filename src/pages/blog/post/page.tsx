import { Link, Navigate, useParams } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import PostBody from '@/pages/blog/components/PostBody';
import usePageSeo from '@/hooks/usePageSeo';
import useJsonLd from '@/hooks/useJsonLd';
import { blogPostBySlug } from '@/pages/blog/posts';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogPostBySlug(slug) : undefined;

  usePageSeo({
    title: post ? post.seoTitle : 'Blog | VYSON-AI',
    description: post
      ? post.seoDescription
      : 'Practical guides on AI agents, WhatsApp automation, CRM and websites for small businesses in India.',
    canonical: post ? `https://www.vysonai.com/blog/${post.slug}` : 'https://www.vysonai.com/blog',
  });

  const faqJsonLd = post
    ? JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: post.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      })
    : '';

  useJsonLd('blog-post-faq-jsonld', faqJsonLd);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <article>
        <header className="relative w-full pt-32 md:pt-40 lg:pt-44 pb-10 md:pb-12 overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-blue-100/50 blur-3xl"></div>
          <div className="absolute inset-0 bg-grid-fine opacity-50 mask-radial-fade pointer-events-none"></div>

          <div className="relative w-full px-4 md:px-16 lg:px-28">
            <div className="flex flex-wrap items-center gap-3 mb-7 md:mb-9">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-[10px] tracking-[0.28em] uppercase text-slate-500 font-mono hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-arrow-left-line w-3.5 h-3.5 flex items-center justify-center"></i>
                Blog
              </Link>
              <span className="block h-3 w-px bg-slate-300"></span>
              <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1 text-[9px] tracking-[0.24em] uppercase text-blue-700 font-mono whitespace-nowrap">
                {post.category}
              </span>
            </div>

            <h1
              className="max-w-[900px] text-[2rem] md:text-[2.8rem] lg:text-[3.1rem] leading-[1.1] font-bold text-slate-950 tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", "Times New Roman", serif' }}
            >
              {post.title}
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] tracking-[0.16em] uppercase text-slate-400 font-mono">
              <time dateTime={post.dateISO} className="inline-flex items-center gap-2 whitespace-nowrap">
                <i className="ri-calendar-line w-3.5 h-3.5 flex items-center justify-center"></i>
                {post.dateLabel}
              </time>
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <i className="ri-time-line w-3.5 h-3.5 flex items-center justify-center"></i>
                {post.readTime}
              </span>
            </div>

            <p className="mt-6 text-[15px] md:text-[16.5px] leading-[1.85] text-slate-600 max-w-[760px]">
              {post.intro}
            </p>
          </div>
        </header>

        <div className="relative w-full pb-16 md:pb-24">
          <div className="relative w-full px-4 md:px-16 lg:px-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-8 w-full min-w-0">
                <PostBody sections={post.sections} />

                <section
                  id="faq"
                  className="scroll-mt-28 border-t border-slate-200 pt-9 md:pt-11"
                  aria-labelledby="faq-heading"
                >
                  <h2
                    id="faq-heading"
                    className="text-[1.45rem] md:text-[1.75rem] leading-[1.25] font-bold text-slate-950 tracking-tight mb-5"
                    style={{ fontFamily: '"Cormorant Garamond", serif' }}
                  >
                    {post.faqHeading ?? 'Common questions'}
                  </h2>
                  <div className="space-y-5">
                    {post.faq.map((item) => (
                      <div key={item.question} className="rounded-[16px] border border-slate-200 bg-slate-50/60 p-5 md:p-6">
                        <h3 className="text-[14.5px] md:text-[15.5px] font-semibold text-slate-950 leading-snug">
                          {item.question}
                        </h3>
                        <p className="mt-2.5 text-[14px] leading-[1.85] text-slate-600">{item.answer}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <div className="mt-10 rounded-[20px] border border-slate-200 bg-slate-50/70 p-6 md:p-8">
                  <p className="text-[10px] tracking-[0.28em] uppercase text-blue-700 font-mono mb-3">
                    {post.cta?.eyebrow ?? 'Next step'}
                  </p>
                  <p className="text-[14px] leading-[1.85] text-slate-600 max-w-[540px]">
                    {post.cta?.text ??
                      'If you would like to see how this would work with your own calls and enquiries, we can look at it together. No cost and no commitment.'}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      to={post.cta?.to ?? '/contact'}
                      className="inline-flex items-center gap-2 rounded-md bg-slate-950 px-4 py-2.5 text-[12.5px] text-white hover:bg-blue-700 transition cursor-pointer whitespace-nowrap"
                    >
                      {post.cta?.label ?? 'Book a Free Discovery Call'}
                      <i className="ri-arrow-right-up-line w-4 h-4 flex items-center justify-center"></i>
                    </Link>
                    <Link
                      to="/solutions/automation"
                      className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-[12.5px] text-slate-700 hover:border-blue-300 hover:text-blue-700 transition cursor-pointer whitespace-nowrap"
                    >
                      <i className="ri-robot-2-line w-4 h-4 flex items-center justify-center"></i>
                      Automation solutions
                    </Link>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-[12.5px] text-slate-600 hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-arrow-left-line w-4 h-4 flex items-center justify-center"></i>
                    Back to Blog
                  </Link>
                </div>
              </div>

              <aside className="hidden lg:block lg:col-span-4 w-full lg:sticky lg:top-24">
                <div className="rounded-[20px] border border-slate-200 bg-slate-50/80 p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="block h-px w-6 bg-blue-700/60"></span>
                    <p className="text-[10px] tracking-[0.3em] uppercase text-slate-500 font-mono whitespace-nowrap">
                      On this page
                    </p>
                  </div>
                  <ol className="space-y-0.5">
                    {post.sections.map((section, index) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="group flex items-start gap-3 rounded-md px-2.5 py-2 text-[12.5px] leading-snug text-slate-600 hover:text-slate-950 transition-colors cursor-pointer"
                        >
                          <span className="mt-0.5 text-[10px] font-mono tabular-nums shrink-0 text-slate-400">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="min-w-0">{section.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-5 rounded-[20px] border border-blue-100 bg-blue-50/60 p-5">
                  <p className="text-[10px] tracking-[0.28em] uppercase text-blue-700 font-mono mb-2">
                    Free discovery call
                  </p>
                  <p className="text-[12.5px] leading-[1.7] text-slate-600 mb-4">
                    Thirty minutes, no cost. We look at how your calls and enquiries are handled today.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-md bg-slate-950 px-4 py-2.5 text-[12px] text-white hover:bg-blue-700 transition cursor-pointer whitespace-nowrap"
                  >
                    Book a Free Discovery Call
                    <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}