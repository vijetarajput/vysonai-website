import ServicePage from '@/pages/solutions/services/ServicePage';
import WindowDemo, { type ScreenProps } from '@/pages/solutions/services/WindowDemo';
import { linkedIn, scenarios, stages, type Outreach } from './content';

function Prospects({ scenario, step }: ScreenProps<Outreach>) {
  const { profile, prospects, chosen, draft, reply, messages } = scenario;
  const person = prospects[chosen];

  return (
    <div className="h-full p-3.5">
      <ul className="flex flex-wrap gap-1.5">
        {profile.map((entry) => (
          <li
            key={entry}
            className={`rounded-full border px-2.5 py-1 text-[12px] transition-colors duration-500 ${
              step >= 1 ? 'border-blue-400/60 bg-blue-500/25 text-white' : 'border-white/15 text-white/60'
            }`}
          >
            {entry}
          </li>
        ))}
      </ul>

      {step < 3 ? (
        <ul className="mt-3 space-y-2 sm:max-w-[318px]">
          {prospects.map((prospect) => (
            <li
              key={prospect.name}
              className={`flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-2 transition-opacity duration-700 ${
                step >= 2 && !prospect.fits ? 'opacity-35' : ''
              }`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0a66c2] text-[13px] font-medium text-white">
                {prospect.name.charAt(0)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12.5px] text-white">{prospect.name}</span>
                <span className="block truncate text-[11.5px] text-white/65">{prospect.role}</span>
              </span>
              {step >= 2 && (
                <span className={`demo-pop text-[11.5px] ${prospect.fits ? 'text-emerald-300' : 'text-white/70'}`}>{prospect.fits ? 'Good fit' : 'Skip'}</span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="demo-pop mt-3 sm:max-w-[318px]">
          <p className="flex items-center gap-2 text-[12.5px] text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0a66c2] text-[12px] font-medium">{person.name.charAt(0)}</span>
            Message to {person.name}
          </p>
          <p className="mt-2 rounded-xl rounded-tl-sm border border-white/10 bg-white/[0.07] px-3 py-2.5 text-[12.5px] leading-[1.5] text-white">{draft}</p>
          {step === messages.length ? (
            <p className="demo-pop ml-auto mt-2 w-fit rounded-xl rounded-br-sm bg-[#0a66c2] px-3 py-2 text-[12.5px] text-white">{reply}</p>
          ) : (
            <span
              className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors duration-500 ${
                step >= 4 ? 'bg-emerald-700' : 'bg-blue-600'
              }`}
            >
              {step >= 4 && <i className="ri-check-line flex h-3.5 w-3.5 items-center justify-center"></i>}
              {step >= 4 ? 'Approved' : 'Approve'}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default function LinkedInPage() {
  return (
    <ServicePage
      content={linkedIn}
      demo={
        <WindowDemo
          label="Example of finding and writing to people on LinkedIn"
          note="Example people, not real profiles"
          scenarios={scenarios}
          stages={stages}
          windowLabel={(scenario) => `${scenario.business}: outreach`}
          cardTitle={() => 'Your outreach'}
          Screen={Prospects}
        />
      }
    />
  );
}
