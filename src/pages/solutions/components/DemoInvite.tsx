import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'crm' | 'automation';

type Props = {
  variant: Variant;
  eyebrow: string;
  title: ReactNode;
  paragraphs: string[];
  ctaLabel?: string;
  ctaTo?: string;
};

const crmTiles = [
  { icon: 'ri-contacts-book-2-line', label: 'Customer records', to: '/solutions/crm-erp/customer-record-automation' },
  { icon: 'ri-node-tree', label: 'Sales pipeline', to: '/solutions/crm-erp/sales-pipeline-automation' },
  { icon: 'ri-checkbox-multiple-line', label: 'Tasks & follow-ups', to: '/solutions/crm-erp/task-reminder-automation' },
  { icon: 'ri-bar-chart-box-line', label: 'Reports', to: '/solutions/crm-erp/automatic-business-reports' },
];

const automationSteps = [
  { icon: 'ri-phone-line', label: 'Voice receptionist', meta: 'Calls', to: '/solutions/automation/ai-receptionist' },
  { icon: 'ri-whatsapp-line', label: 'WhatsApp automation', meta: 'Chat', to: '/solutions/automation/whatsapp-automation' },
  { icon: 'ri-megaphone-line', label: 'Meta ads & leads', meta: 'Capture', to: '/solutions/automation/meta-ads-lead-automation' },
  { icon: 'ri-linkedin-box-line', label: 'LinkedIn outreach', meta: 'Prospect', to: '/solutions/automation/linkedin-lead-generation' },
];

const panelMeta: Record<Variant, { icon: string; label: string; caption: string }> = {
  crm: {
    icon: 'ri-dashboard-3-line',
    label: 'Open a demo',
    caption: 'Built around the way your business already works',
  },
  automation: {
    icon: 'ri-robot-2-line',
    label: 'Open a demo',
    caption: 'Every workflow keeps a human in the loop',
  },
};

export default function DemoInvite({
  variant,
  eyebrow,
  title,
  paragraphs,
  ctaLabel = 'Book a Free Discovery Call',
  ctaTo = '/contact#contact-form',
}: Props) {
  const meta = panelMeta[variant];

  return (
    <section
      id="live-demos"
      className="relative w-full bg-night-950 py-20 md:py-24 lg:py-28 border-t border-white/10 overflow-hidden scroll-mt-24"
    >
      <div className="absolute inset-0 bg-grid-fine opacity-50 mask-fade-y pointer-events-none"></div>
      <div className="pointer-events-none absolute -top-32 right-1/4 w-[520px] h-[520px] rounded-full bg-blue-600/20 blur-3xl"></div>
      <div className="pointer-events-none absolute bottom-0 -left-24 w-[360px] h-[360px] rounded-full bg-night-800/60 blur-3xl"></div>

      <div className="relative px-4 md:px-16 lg:px-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Copy */}
          <div data-reveal className="lg:col-span-6">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1.5">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inline-flex w-full h-full rounded-full bg-blue-600 opacity-60 animate-ping"></span>
                <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-blue-700"></span>
              </span>
              <span className="text-[9.5px] tracking-[0.26em] uppercase text-blue-300 font-mono">
                Live demos · {eyebrow}
              </span>
            </span>

            <h2
              className="mt-6 text-[2rem] md:text-[2.5rem] lg:text-[2.9rem] leading-[1.08] font-bold text-white tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              {title}
            </h2>

            <div className="mt-6 space-y-4 max-w-[520px]">
              {paragraphs.map((p) => (
                <p key={p} className="text-[14.5px] md:text-[15px] leading-[1.85] text-slate-300">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-9">
              <Link
                to={ctaTo}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-md bg-blue-700 px-7 py-4 text-[13.5px] font-medium text-white hover:bg-blue-500 transition cursor-pointer whitespace-nowrap"
              >
                {ctaLabel}
                <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1"></i>
              </Link>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <p className="inline-flex items-center gap-2 text-[11.5px] text-slate-400">
                  <i className="ri-time-line w-4 h-4 flex items-center justify-center text-[13px] text-slate-400"></i>
                  30 minutes · no cost · no commitment
                </p>
                <a
                  href="mailto:contact@vysonai.com"
                  className="inline-flex items-center gap-2 text-[11.5px] text-slate-400 hover:text-blue-300 transition-colors cursor-pointer break-all"
                >
                  <i className="ri-mail-line w-4 h-4 flex items-center justify-center text-[13px] text-slate-400"></i>
                  contact@vysonai.com
                </a>
              </div>
            </div>
          </div>

          {/* Illustration panel */}
          <div data-reveal="scale" className="lg:col-span-6" style={{ ['--reveal-delay' as never]: '120ms' }}>
            <div className="relative rounded-[26px] border border-white/10 bg-night-900 p-2.5 shadow-[0_40px_100px_-70px_rgba(15,23,42,0.6)]">
              <div className="relative overflow-hidden rounded-[18px] border border-white/10 bg-gradient-to-b from-night-800 via-night-900 to-night-800 px-5 py-6 md:px-7 md:py-8">
                <div className="pointer-events-none absolute -top-24 -right-16 w-60 h-60 rounded-full bg-blue-600/20 blur-2xl"></div>

                <div className="relative flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[9px] tracking-[0.28em] uppercase text-slate-400 font-mono">{meta.label}</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-night-900 px-2.5 py-1 text-[8.5px] tracking-[0.18em] uppercase text-slate-400 font-mono whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                    Example data
                  </span>
                </div>

                {/* Concentric emblem */}
                <div className="relative mt-6 flex h-[150px] md:h-[176px] items-center justify-center">
                  <div className="absolute w-[148px] h-[148px] md:w-[174px] md:h-[174px] rounded-full border border-dashed border-blue-400/25 motion-safe:[animation:spin_34s_linear_infinite]"></div>
                  <div className="absolute w-[108px] h-[108px] md:w-[128px] md:h-[128px] rounded-full border border-white/10"></div>
                  <div className="absolute w-[68px] h-[68px] md:w-[78px] md:h-[78px] rounded-full bg-night-950/80 backdrop-blur-sm"></div>
                  <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full border border-blue-400/25 bg-night-900 flex items-center justify-center shadow-[0_20px_44px_-26px_rgba(29,78,216,0.7)]">
                    <i className={`${meta.icon} w-6 h-6 flex items-center justify-center text-[22px] text-blue-300`}></i>
                  </div>
                </div>

                {variant === 'crm' ? (
                  <div className="relative mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {crmTiles.map((t) => (
                      <Link
                        key={t.label}
                        to={t.to}
                        className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-night-950/80 px-3 py-2.5 transition-colors hover:border-blue-400/60"
                      >
                        <span className="w-7 h-7 shrink-0 rounded-full border border-blue-400/25 bg-blue-500/10 flex items-center justify-center">
                          <i className={`${t.icon} w-3.5 h-3.5 flex items-center justify-center text-[13px] text-blue-300`}></i>
                        </span>
                        <span className="min-w-0 text-[11.5px] text-slate-200 truncate">{t.label}</span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <ol className="relative mt-5 space-y-2">
                    {automationSteps.map((s, i) => (
                      <li key={s.label}>
                        <Link
                          to={s.to}
                          className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-night-950/80 px-3 py-2.5 transition-colors hover:border-blue-400/60"
                        >
                          <span className="w-7 h-7 shrink-0 rounded-full border border-blue-400/25 bg-blue-500/10 flex items-center justify-center">
                            <i className={`${s.icon} w-3.5 h-3.5 flex items-center justify-center text-[13px] text-blue-300`}></i>
                          </span>
                          <span className="min-w-0 flex-1 text-[11.5px] text-slate-200 truncate">{s.label}</span>
                          <span className="shrink-0 text-[8.5px] tracking-[0.16em] uppercase text-slate-400 font-mono whitespace-nowrap">
                            {String(i + 1).padStart(2, '0')} · {s.meta}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                )}

                <div className="relative mt-5 flex items-start gap-2 border-t border-white/10 pt-4">
                  <i className="ri-sparkling-2-line w-4 h-4 flex items-center justify-center text-[12px] text-blue-300 mt-0.5 shrink-0"></i>
                  <p className="text-[11px] leading-relaxed text-slate-400">{meta.caption}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}