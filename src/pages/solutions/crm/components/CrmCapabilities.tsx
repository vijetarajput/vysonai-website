import { Link } from 'react-router-dom';
import { crmCapabilities } from '@/mocks/vyson';

const crmColumn = [
  'Customer and lead records',
  'Enquiry queue and follow-up dates',
  'Sales pipeline by stage',
  'Quotations and proposal status',
];

const erpColumn = [
  'Orders and project delivery',
  'Stock and purchase records',
  'Vendor and supplier information',
  'Operational reports and dashboards',
];

export default function CrmCapabilities() {
  return (
    <section className="relative w-full bg-night-950 py-16 md:py-20 lg:py-24 border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-dots-soft-lg opacity-40 mask-radial-fade pointer-events-none"></div>

      <div className="relative px-4 md:px-16 lg:px-28">
        <div data-reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] tracking-[0.3em] uppercase text-blue-300 font-mono mb-5">
              <span className="inline-block w-6 h-px bg-blue-400/70 align-middle mr-3"></span>
              What you can manage
            </p>
            <h2
              className="text-[1.8rem] md:text-[2.2rem] lg:text-[2.5rem] leading-[1.14] font-bold text-white tracking-tight"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              One system instead of
              <br className="hidden md:block" /> six half-used tools.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] leading-[1.85] text-slate-300 max-w-[420px]">
              We start with the records you actually use, then add the parts that save time. Nothing is
              included just because a template had room for it.
            </p>
          </div>
        </div>

        <div data-reveal-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-[20px] overflow-hidden">
          {crmCapabilities.map((c) => (
            <div key={c.id} id={c.id} className="stagger-child scroll-mt-28 bg-night-900 p-6 md:p-7">
              <span className="w-10 h-10 rounded-full border border-blue-400/25 bg-night-900 flex items-center justify-center">
                <i className={`${c.icon} w-4 h-4 flex items-center justify-center text-[16px] text-blue-300`}></i>
              </span>
              <h3
                className="mt-5 text-[18px] leading-tight font-semibold text-white tracking-tight"
                style={{ fontFamily: '"Cormorant Garamond", serif' }}
              >
                {c.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.7] text-slate-300">{c.text}</p>
              {c.page && (
                <Link
                  to={c.page.to}
                  className="mt-4 inline-flex items-center gap-2 text-[13.5px] font-medium text-blue-300 hover:text-white transition-colors"
                >
                  See live demo
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* CRM vs ERP */}
        <div data-reveal className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-[20px] border border-blue-400/25 bg-blue-500/10 p-6 md:p-8">
            <p className="text-[10px] tracking-[0.3em] uppercase text-blue-300 font-mono">CRM · customers and sales</p>
            <h3
              className="mt-3 text-[22px] leading-tight font-semibold text-white"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Keep every conversation and every follow-up.
            </h3>
            <ul className="mt-5 space-y-2.5">
              {crmColumn.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] leading-snug text-slate-200">
                  <i className="ri-check-line w-4 h-4 flex items-center justify-center text-[13px] text-blue-300 mt-0.5 shrink-0"></i>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-night-900 p-6 md:p-8">
            <p className="text-[10px] tracking-[0.3em] uppercase text-slate-400 font-mono">ERP · operations and delivery</p>
            <h3
              className="mt-3 text-[22px] leading-tight font-semibold text-white"
              style={{ fontFamily: '"Cormorant Garamond", serif' }}
            >
              Keep the work behind the sale organised.
            </h3>
            <ul className="mt-5 space-y-2.5">
              {erpColumn.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] leading-snug text-slate-200">
                  <i className="ri-check-line w-4 h-4 flex items-center justify-center text-[13px] text-slate-400 mt-0.5 shrink-0"></i>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}