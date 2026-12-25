import ServicePage from '@/pages/solutions/services/ServicePage';
import WindowDemo, { type ScreenProps } from '@/pages/solutions/services/WindowDemo';
import { businessReports, scenarios, stages, type Report } from './content';

function Dashboard({ scenario, step }: ScreenProps<Report>) {
  const { numbers, bars } = scenario;
  // The bars grow a little with each source, and stand at full height once all numbers are in.
  const grown = Math.min(step / numbers.length, 1);

  return (
    <div className="p-3.5">
      <p className="text-[12px] text-white/60">{scenario.period}</p>
      <ul className="mt-2 grid grid-cols-3 gap-2">
        {numbers.map((number, index) => (
          <li key={number.name} className="rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-2">
            <p className="text-[11.5px] text-white/60">{number.name}</p>
            <p className="mt-0.5 h-5 whitespace-nowrap text-[14px] font-medium tabular-nums text-white">
              {step > index ? (
                <span className="demo-pop block">{number.value}</span>
              ) : (
                <span aria-hidden="true" className="mt-1.5 block h-2 w-12 rounded-full bg-white/10"></span>
              )}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-3 sm:max-w-[310px]">
        <p className="flex items-center gap-2 text-[12px] text-white/60">
          {scenario.chartTitle}
          {step >= 4 && (
            <span className="demo-pop ml-auto rounded-full bg-amber-400/20 px-2 py-0.5 text-[11.5px] text-amber-100">{scenario.highlight}</span>
          )}
        </p>
        <ul className="mt-2 flex h-[92px] items-end gap-2">
          {bars.map((bar, index) => (
            <li key={index} className="flex h-full flex-1 flex-col justify-end text-center">
              <span
                className="mx-auto block w-full max-w-10 rounded-t-[4px] bg-blue-500 transition-[height] duration-1000 ease-out"
                style={{ height: `${bar.value * grown * 0.8}%` }}
              ></span>
              <span className="mt-1 text-[11px] text-white/60">{bar.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function BusinessReportsPage() {
  return (
    <ServicePage
      content={businessReports}
      demo={
        <WindowDemo
          label="Example of a business report being filled in"
          note="Example numbers, not real results"
          scenarios={scenarios}
          stages={stages}
          windowLabel={(scenario) => `${scenario.business}: report`}
          cardTitle={() => 'In this report'}
          Screen={Dashboard}
        />
      }
    />
  );
}
