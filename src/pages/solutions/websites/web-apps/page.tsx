import ServicePage from '@/pages/solutions/services/ServicePage';
import WindowDemo, { type ScreenProps } from '@/pages/solutions/services/WindowDemo';
import { scenarios, stages, webApps, type Portal } from './content';

function App({ scenario, step }: ScreenProps<Portal>) {
  const { rows, active, before, after } = scenario;
  const acted = step >= 4;

  if (step < 2) {
    return (
      <div className="flex h-full flex-col items-start justify-center px-6">
        <p className="text-[17px] font-medium text-white">{scenario.business}</p>
        <p className="mt-4 text-[12px] text-white/60">Name</p>
        <p className="mt-1 flex h-9 w-[220px] items-center rounded-lg border border-white/15 bg-white/[0.06] px-3 text-[13px] text-white">
          {step === 1 && <span className="demo-pop">{scenario.user}</span>}
        </p>
        <span className={`mt-3 rounded-lg px-4 py-2 text-[12.5px] font-medium text-white transition-colors ${step === 1 ? 'bg-blue-600' : 'bg-white/15'}`}>
          Sign in
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      <div aria-hidden="true" className="flex w-11 shrink-0 flex-col items-center gap-4 border-r border-white/10 pt-4 text-white/50">
        {['ri-home-5-line', scenario.icon, 'ri-file-list-3-line', 'ri-settings-3-line'].map((icon, index) => (
          <i key={icon} className={`${icon} flex h-5 w-5 items-center justify-center text-[17px] ${index === 1 ? 'text-blue-300' : ''}`}></i>
        ))}
      </div>
      <div className="demo-pop min-w-0 flex-1 p-3.5">
        <p className="text-[12px] text-white/60">Hello, {scenario.user}</p>
        <p className="mt-0.5 text-[16px] font-medium text-white">{scenario.heading}</p>
        <ul className="mt-3 space-y-2">
          {rows.map((row, index) => {
            const open = index === active && step >= 3;
            return (
              <li
                key={row.name}
                className={`rounded-lg border px-3 py-2 transition-colors duration-500 sm:mr-[100px] ${
                  open ? (acted ? 'border-emerald-400/50 bg-[#14513f]' : 'border-blue-400/60 bg-blue-500/20') : 'border-white/10 bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <i className={`${row.icon} flex h-4 w-4 shrink-0 items-center justify-center text-[15px] text-blue-200`}></i>
                  <span className="truncate text-[12.5px] text-white">{row.name}</span>
                  <span className="ml-auto shrink-0 text-[11.5px] text-white/65">{open && acted ? after.status : row.status}</span>
                </div>
                {open && (
                  <div className="demo-pop mt-2 flex items-center gap-3">
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
                      <span
                        className={`block h-full rounded-full transition-all duration-1000 ${acted ? 'bg-emerald-300' : 'bg-blue-300'}`}
                        style={{ width: `${acted ? after.progress : before.progress}%` }}
                      ></span>
                    </span>
                    {!acted && <span className="rounded-md bg-blue-600 px-2.5 py-1 text-[11.5px] font-medium text-white">{scenario.button}</span>}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function WebAppsPage() {
  return (
    <ServicePage
      content={webApps}
      demo={
        <WindowDemo
          label="Example of a person using a web app"
          note="Example portals, not real customers"
          scenarios={scenarios}
          stages={stages}
          windowLabel={(scenario) => scenario.domain}
          cardTitle={() => 'This visit'}
          Screen={App}
        />
      }
    />
  );
}
