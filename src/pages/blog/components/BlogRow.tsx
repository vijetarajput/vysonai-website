import { Link } from 'react-router-dom';
import type { BlogPost } from '@/pages/blog/posts';

type Props = {
  post: BlogPost;
};

export default function BlogRow({ post }: Props) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group block border-b border-slate-200 cursor-pointer"
    >
      <div className="flex flex-col gap-2 md:grid md:grid-cols-12 md:items-center md:gap-6 md:h-[90px] py-4 md:py-0">
        <div className="md:col-span-2">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1 text-[9px] tracking-[0.24em] uppercase text-blue-700 font-mono whitespace-nowrap">
            {post.category}
          </span>
        </div>

        <div className="min-w-0 md:col-span-6">
          <h2
            className="text-[1.05rem] md:text-[1.2rem] leading-[1.25] font-semibold text-slate-950 tracking-tight group-hover:text-blue-700 transition-colors"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            {post.title}
          </h2>
          <p className="mt-1 text-[12.5px] md:text-[13px] leading-[1.5] text-slate-600 truncate">
            {post.summary}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 md:contents">
          <div className="flex items-center gap-2 md:col-span-3 md:flex-col md:items-end md:gap-0.5">
            <span className="text-[10.5px] tracking-[0.14em] uppercase text-slate-400 font-mono whitespace-nowrap">
              {post.dateLabel}
            </span>
            <span className="text-slate-300 md:hidden" aria-hidden="true">
              ·
            </span>
            <span className="text-[10.5px] tracking-[0.14em] uppercase text-slate-400 font-mono whitespace-nowrap">
              {post.readTime}
            </span>
          </div>

          <div className="md:col-span-1 flex items-center justify-end">
            <span className="inline-flex items-center gap-2 text-[12px] text-slate-500 group-hover:text-blue-700 transition-colors">
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}