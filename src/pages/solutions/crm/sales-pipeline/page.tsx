import ServicePage from '@/pages/solutions/services/ServicePage';
import WindowDemo, { type ScreenProps } from '@/pages/solutions/services/WindowDemo';
import { salesPipeline, scenarios, stages, type Pipeline } from './content';

const rupees = (thousands: number) => (thousands >= 100 ? `₹${thousands / 100} lakh` : `₹${thousands},000`);

function Funnel({ scenario, step }: ScreenProps<Pipeline>) {
  const { stageNames, values, stuck, messages } = scenario;
  const widest = Math.max(...values.flat());
  const now = values[step];
  // The mark stays until the deal has left the stage.
  const isStuck = step >= 3 && now[stuck] === values[3][stuck];

  return (
    <div className="p-3.5">
      <p className="text-[12px] text-white/60">Open deals and their value</p>
      <ul className="mt-2.5 space-y-2">
        {stageNames.map((name, index) => {
          const flagged = isStuck && index === stuck;
          const won = index === stageNames.length - 1;
          let bar = 'bg-blue-600';
          if (won) bar = step === messages.length ? 'bg-emerald-600' : 'bg-emerald-800';
          if (flagged) bar = 'bg-amber-600';
          return (
            <li key={name} className="sm:max-w-[318px]">
              <div className="flex items-baseline gap-2 text-[12px]">
                <span className="text-white">{name}</span>
                {flagged && (
                  <span className="demo-pop flex items-center gap-1 text-amber-200">
                    <i className="ri-alarm-warning-line flex h-3.5 w-3.5 items-center justify-center text-[13px]"></i>
                    one is stuck
                  </span>
                )}
                <span className="ml-auto tabular-nums text-white/75">{rupees(now[index])}</span>
              </div>
              <span className="mt-1 block h-[22px] overflow-hidden rounded-md bg-white/[0.06]">
                <span
                  className={`block h-full rounded-md transition-all duration-1000 ease-in-out ${bar}`}
                  style={{ width: `${(now[index] / widest) * 100}%` }}
                ></span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function SalesPipelinePage() {
  return (
    <ServicePage
      content={salesPipeline}
      demo={
        <WindowDemo
          label="Example of a sales pipeline with a stuck deal"
          note="Example deals, not real results"
          scenarios={scenarios}
          stages={stages}
          windowLabel={(scenario) => `${scenario.business}: sales`}
          cardTitle={() => 'Today in sales'}
          Screen={Funnel}
        />
      }
    />
  );
}
