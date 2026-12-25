import ServicePage from '@/pages/solutions/services/ServicePage';
import WindowDemo, { type ScreenProps } from '@/pages/solutions/services/WindowDemo';
import { metaAds, scenarios, stages, type LeadAd } from './content';

function AdToList({ scenario, step }: ScreenProps<LeadAd>) {
  const { ad, lead, earlier, messages } = scenario;

  return (
    <div className="flex h-full items-start gap-3 p-3.5">
      {/* The post in the feed, then its form */}
      <div className="w-[128px] shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white/[0.05]">
        <div className="flex items-center gap-1.5 px-2.5 py-2 text-[11px] text-white/70">
          <span className="h-4 w-4 rounded-full bg-gradient-to-tr from-amber-400 to-fuchsia-600"></span>
          Sponsored
        </div>
        <div className="relative h-[128px] text-white" style={{ background: `linear-gradient(150deg, ${ad.colors[0]}, ${ad.colors[1]})` }}>
          <div className="flex h-full flex-col items-center justify-center gap-2 px-2 text-center">
            <i className={`${scenario.icon} flex h-10 w-10 items-center justify-center text-[36px]`}></i>
            <p className="text-[13px] font-medium leading-tight">{ad.text}</p>
          </div>
          {step >= 1 && (
            <div className="demo-pop absolute inset-x-2 bottom-2 top-6 rounded-lg bg-white p-2 text-[#1a2233]">
              {step === 1 ? (
                <>
                  <p className="text-[11.5px] font-medium">Your details</p>
                  <p className="mt-1.5 rounded bg-slate-100 px-2 py-1 text-[11.5px]">{lead.name}</p>
                  <p className="mt-1.5 rounded bg-blue-700 py-1 text-center text-[11.5px] text-white">Submit</p>
                </>
              ) : (
                <p className="demo-pop flex h-full flex-col items-center justify-center gap-1 text-[12px]">
                  <i className="ri-checkbox-circle-fill flex h-6 w-6 items-center justify-center text-[22px] text-emerald-600"></i>
                  Sent
                </p>
              )}
            </div>
          )}
        </div>
        <div aria-hidden="true" className="flex gap-2.5 px-2.5 py-2 text-[15px] text-white/70">
          <i className="ri-heart-3-line"></i>
          <i className="ri-chat-3-line"></i>
          <i className="ri-send-plane-line"></i>
        </div>
      </div>

      {/* The team's list */}
      <div className="min-w-0 flex-1 sm:max-w-[178px]">
        <p className="text-[12.5px] font-medium text-white">Your leads</p>
        <ul className="mt-2 space-y-2">
          {step >= 3 && (
            <li
              className={`demo-pop rounded-lg border px-2.5 py-2 transition-colors duration-500 ${
                step === messages.length ? 'border-emerald-400/60 bg-[#14513f]' : 'border-blue-400/60 bg-blue-700'
              }`}
            >
              <p className="flex items-center justify-between text-[12.5px] font-medium text-white">
                {lead.name}
                <span className="text-[11px] font-normal text-white/80">Just now</span>
              </p>
              <p className="mt-0.5 text-[11.5px] text-white/85">{lead.label}</p>
              {step >= 4 && (
                <p className="demo-pop mt-1 flex items-center gap-1 text-[11.5px] text-white">
                  <i className="ri-notification-3-line flex h-3.5 w-3.5 items-center justify-center text-[13px]"></i>
                  {lead.owner} has been told
                </p>
              )}
            </li>
          )}
          {earlier.map((entry) => (
            <li key={entry.name} className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
              <p className="text-[12.5px] text-white/70">{entry.name}</p>
              <p className="mt-0.5 text-[11.5px] text-white/60">{entry.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function MetaAdsPage() {
  return (
    <ServicePage
      content={metaAds}
      demo={
        <WindowDemo
          label="Example of an Instagram lead reaching the team"
          note="Example ads and leads, not real customers"
          scenarios={scenarios}
          stages={stages}
          windowLabel={(scenario) => `${scenario.business}: ad leads`}
          cardTitle={(scenario) => `${scenario.lead.name}, new lead`}
          Screen={AdToList}
        />
      }
    />
  );
}
