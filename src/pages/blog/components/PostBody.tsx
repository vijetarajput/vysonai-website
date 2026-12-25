import { Link } from 'react-router-dom';
import type { BlogBlock, BlogSection, Inline } from '@/pages/blog/posts';

function InlineText({ parts }: { parts: Inline[] }) {
  return (
    <>
      {parts.map((part, index) =>
        typeof part === 'string' ? (
          <span key={index}>{part}</span>
        ) : (
          <Link
            key={index}
            to={part.to}
            className="text-blue-300 underline decoration-blue-300/40 underline-offset-2 hover:decoration-blue-300 transition-colors cursor-pointer"
          >
            {part.text}
          </Link>
        ),
      )}
    </>
  );
}

function Block({ block }: { block: BlogBlock }) {
  if (block.kind === 'p') {
    return (
      <p className="text-[14.5px] md:text-[15px] leading-[1.9] text-slate-300">
        <InlineText parts={block.parts} />
      </p>
    );
  }

  if (block.kind === 'note') {
    return (
      <p className="flex flex-wrap items-center gap-2 rounded-md border border-blue-400/25 bg-blue-500/10 px-4 py-3 text-[13px] leading-[1.7] text-slate-300">
        <i className="ri-information-line w-4 h-4 flex items-center justify-center text-blue-300 shrink-0"></i>
        <span className="min-w-0">{block.text}</span>
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {block.items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-blue-400/70"></span>
          <span className="min-w-0 text-[14.5px] md:text-[15px] leading-[1.9] text-slate-300">{item}</span>
        </li>
      ))}
    </ul>
  );
}

type Props = {
  sections: BlogSection[];
};

export default function PostBody({ sections }: Props) {
  return (
    <div>
      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-28 border-t border-white/10 py-9 first:border-t-0 first:pt-0 md:py-11"
        >
          <div className="flex items-start gap-4 md:gap-6">
            <span
              className="hidden sm:block pt-2 text-[11px] tracking-[0.18em] text-blue-300/70 font-mono tabular-nums shrink-0"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0 flex-1">
              <h2
                className="text-[1.45rem] md:text-[1.75rem] leading-[1.25] font-bold text-white tracking-tight mb-4"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                <span className="sm:hidden text-blue-300/70 font-mono text-[11px] tracking-[0.18em] mr-2 align-middle">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.blocks.map((block, blockIndex) => (
                  <Block key={`${section.id}-${blockIndex}`} block={block} />
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}