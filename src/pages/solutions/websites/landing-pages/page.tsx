import ServicePage from '@/pages/solutions/services/ServicePage';
import WindowDemo, { type ScreenProps } from '@/pages/solutions/services/WindowDemo';
import { landingPages, scenarios, stages, type AdPage } from './content';

function AdToPage({ scenario, step }: ScreenProps<AdPage>) {
  const { ad, form, messages } = scenario;
  const picture = { background: `linear-gradient(150deg, ${ad.colors[0]}, ${ad.colors[1]})` };
  const filled = step >= 4;

  return (
    <div className="flex h-full items-start gap-2 p-3.5">
      {/* The ad */}
      <div className={`w-[112px] shrink-0 rounded-xl border bg-white/[0.05] p-2 transition-colors duration-500 sm:w-[118px] ${step === 1 ? 'border-blue-400' : 'border-white/15'}`}>
        <p className="text-[11px] text-white/60">Sponsored</p>
        <span className="mt-1.5 flex h-[86px] items-center justify-center rounded-lg text-white" style={picture}>
          <i className={`${scenario.icon} flex h-10 w-10 items-center justify-center text-[36px]`}></i>
        </span>
        <p className="mt-2 text-[12px] leading-snug text-white">{ad.text}</p>
        <span className={`mt-2 block rounded-md py-1.5 text-center text-[11.5px] font-medium text-white transition-colors ${step >= 1 ? 'bg-blue-600' : 'bg-white/15'}`}>
          Learn more
        </span>
      </div>

      <i
        aria-hidden="true"
        className={`ri-arrow-right-line mt-20 flex h-4 w-4 shrink-0 items-center justify-center transition-colors ${step >= 2 ? 'text-blue-300' : 'text-white/25'}`}
      ></i>

      {/* The page it opens */}
      <div className="min-w-0 flex-1 sm:max-w-[178px]">
        {step < 2 ? (
          <div aria-hidden="true" className="h-[212px] rounded-xl border border-dashed border-white/15"></div>
        ) : (
          <div className="demo-pop overflow-hidden rounded-xl bg-white text-[#1a2233]">
            <div className="px-3 py-3 text-white" style={picture}>
              <p className="font-serif text-[19px] font-semibold leading-[1.1]">{scenario.headline}</p>
              <p className="mt-1.5 text-[12px]">{scenario.offer}</p>
            </div>
            <div className="p-3">
              {[form.name, form.phone].map((value) => (
                <p key={value} className="mb-2 flex h-8 items-center rounded-md bg-slate-100 px-2.5 text-[12.5px]">
                  {filled && <span className="demo-pop">{value}</span>}
                </p>
              ))}
              <span className="block rounded-md py-2 text-center text-[12px] font-medium text-white" style={{ background: ad.colors[1] }}>
                {step === messages.length ? 'Thank you!' : scenario.button}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function LandingPagesPage() {
  return (
    <ServicePage
      content={landingPages}
      demo={
        <WindowDemo
          label="Example of an ad and the landing page it opens"
          note="Example ads, not real customers"
          scenarios={scenarios}
          stages={stages}
          windowLabel={(scenario) => scenario.domain}
          cardTitle={() => 'New lead'}
          Screen={AdToPage}
        />
      }
    />
  );
}
