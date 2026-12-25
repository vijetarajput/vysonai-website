import ServicePage from '@/pages/solutions/services/ServicePage';
import WindowDemo, { type ScreenProps } from '@/pages/solutions/services/WindowDemo';
import { customerRecords, scenarios, sources, stages, type CustomerRecord } from './content';

function Records({ scenario, step }: ScreenProps<CustomerRecord>) {
  const { entries, customer } = scenario;
  const arrived = entries.slice(0, step);

  return (
    <div className="flex h-full items-start gap-3 p-3.5">
      <ul className="w-[96px] shrink-0 space-y-2">
        {sources.map((source) => {
          const used = arrived.some((entry) => entry.source === source.name);
          return (
            <li
              key={source.name}
              className={`flex items-center gap-2 rounded-lg border px-2.5 py-2.5 text-[12px] transition-all duration-500 ${
                used ? 'translate-x-1.5 border-blue-400/60 bg-blue-500/25 text-white' : 'border-white/10 bg-white/[0.04] text-white/60'
              }`}
            >
              <i className={`${source.icon} flex h-4 w-4 items-center justify-center text-[15px]`}></i>
              {source.name}
            </li>
          );
        })}
      </ul>

      <div className="min-w-0 flex-1 rounded-xl border border-white/15 bg-white/[0.05] p-3 sm:max-w-[215px]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[14px] font-medium text-white">
            {customer.charAt(0)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13.5px] font-medium text-white">{customer}</p>
            <p className="text-[11.5px] text-white/60">{scenario.city}</p>
          </div>
        </div>
        <ul className="mt-3 space-y-2.5 border-l border-white/15 pl-3">
          {arrived.map((entry) => (
            <li key={entry.text} className="demo-pop relative text-[12px] leading-[1.35] text-white">
              <span aria-hidden="true" className="absolute -left-[15.5px] top-1.5 h-1.5 w-1.5 rounded-full bg-blue-300"></span>
              {entry.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function CustomerRecordsPage() {
  return (
    <ServicePage
      content={customerRecords}
      demo={
        <WindowDemo
          label="Example of customer details collected in one record"
          note="Example records, not real customers"
          scenarios={scenarios}
          stages={stages}
          windowLabel={(scenario) => `${scenario.business}: customers`}
          cardTitle={(scenario) => scenario.customer}
          Screen={Records}
        />
      }
    />
  );
}
