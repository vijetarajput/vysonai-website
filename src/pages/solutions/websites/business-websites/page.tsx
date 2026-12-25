import ServicePage from '@/pages/solutions/services/ServicePage';
import WindowDemo, { type ScreenProps } from '@/pages/solutions/services/WindowDemo';
import { businessWebsites, scenarios, stages, type BusinessSite } from './content';

/** The part of the site in view after each event: top, services, facts, then the form. */
const SECTION_AT = [0, 0, 1, 2, 3, 3];

function Site({ scenario, step }: ScreenProps<BusinessSite>) {
  const { theme, form, messages } = scenario;
  const section = 'flex h-full flex-col justify-center px-5 sm:pr-[130px]';
  const heading = 'font-serif text-[22px] font-semibold leading-[1.12]';
  const filled = step >= messages.length - 1;
  const sent = step === messages.length;

  return (
    <div className="h-full" style={{ background: theme.background, color: theme.text }}>
      <div className="h-full transition-transform duration-1000 ease-in-out" style={{ transform: `translateY(-${SECTION_AT[step] * 100}%)` }}>
        <div className={section}>
          <p className="text-[11.5px] opacity-75">{scenario.business}</p>
          <p className="mt-2 font-serif text-[28px] font-semibold leading-[1.08]">{scenario.headline}</p>
          <span className="mt-4 self-start rounded-full px-3.5 py-2 text-[12px] font-medium text-white" style={{ background: theme.accent }}>
            {scenario.button}
          </span>
        </div>

        <div className={section}>
          <p className={heading}>What we do</p>
          <ul className="mt-3 space-y-2">
            {scenario.services.map((service, index) => {
              const open = index === scenario.opened;
              return (
                <li
                  key={service.name}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] font-medium"
                  style={open ? { background: theme.accent, color: '#fff' } : { background: 'rgba(255,255,255,0.75)' }}
                >
                  <i className={`${service.icon} flex h-4 w-4 items-center justify-center text-[16px]`}></i>
                  {service.name}
                  {open && <i className="ri-arrow-right-line ml-auto flex h-4 w-4 items-center justify-center text-[14px]"></i>}
                </li>
              );
            })}
          </ul>
        </div>

        <div className={section}>
          <p className={heading}>Good to know</p>
          <ul className="mt-3 space-y-3">
            {scenario.proof.map((fact) => (
              <li key={fact} className="flex items-start gap-2 text-[13px] leading-snug">
                <i className="ri-checkbox-circle-fill mt-px flex h-4 w-4 shrink-0 items-center justify-center text-[16px]" style={{ color: theme.accent }}></i>
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className={section}>
          <p className={heading}>Write to us</p>
          {[form.name, form.need].map((value) => (
            <p key={value} className="mt-2.5 flex h-9 items-center rounded-lg bg-white/80 px-3 text-[13px]">
              {filled && <span className="demo-pop">{value}</span>}
            </p>
          ))}
          <span className="mt-3 self-start rounded-full px-3.5 py-2 text-[12px] font-medium text-white" style={{ background: theme.accent }}>
            {sent ? 'Sent, thank you' : 'Send'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function BusinessWebsitesPage() {
  return (
    <ServicePage
      content={businessWebsites}
      demo={
        <WindowDemo
          label="Example of a visitor using a business website"
          note="Example websites, not real customers"
          scenarios={scenarios}
          stages={stages}
          windowLabel={(scenario) => scenario.domain}
          cardTitle={() => 'New enquiry'}
          Screen={Site}
        />
      }
    />
  );
}
