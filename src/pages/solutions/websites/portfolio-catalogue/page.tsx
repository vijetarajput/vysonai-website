import ServicePage from '@/pages/solutions/services/ServicePage';
import WindowDemo, { type ScreenProps } from '@/pages/solutions/services/WindowDemo';
import { portfolioCatalogue, scenarios, stages, type Catalogue } from './content';

/** Woven dots on the cloth and a gold border along its lower edge. */
const FABRIC = [
  'linear-gradient(to top, #d9a93a 0 5px, transparent 5px 8px, #e8c66a 8px 10px, transparent 10px)',
  'radial-gradient(circle, rgba(255, 226, 150, 0.75) 1.4px, transparent 1.8px) 0 0 / 14px 14px',
  'repeating-linear-gradient(100deg, rgba(255, 255, 255, 0.12) 0 6px, transparent 6px 26px)',
].join(', ');

const picture = ([from, to]: [string, string], fabric = false) => ({
  background: `${fabric ? `${FABRIC}, ` : ''}linear-gradient(145deg, ${from}, ${to})`,
});

function Gallery({ scenario, step }: ScreenProps<Catalogue>) {
  const { filters, items, messages } = scenario;
  const active = step >= 2 ? scenario.filter : 0;
  const item = items[scenario.opened];

  return (
    <div className="relative h-full bg-[#f5f2ec] p-3.5 text-[#26221c]">
      <div className="flex items-center gap-1.5">
        {filters.map((name, index) => (
          <span
            key={name}
            className={`rounded-full px-3 py-1 text-[12px] transition-colors duration-500 ${index === active ? 'bg-[#26221c] text-white' : 'bg-black/[0.07]'}`}
          >
            {name}
          </span>
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {items.map((entry) => (
          <li
            key={entry.name}
            className={`transition-all duration-700 ${active > 0 && entry.group !== filters[active] ? 'scale-90 opacity-20' : ''}`}
          >
            <span className="flex h-[68px] items-center justify-center rounded-lg text-white/90 sm:h-[64px]" style={picture(entry.colors, scenario.fabric)}>
              {!scenario.fabric && <i className={`${entry.icon} flex h-7 w-7 items-center justify-center text-[26px]`}></i>}
            </span>
            <span className="mt-1 block truncate text-[11.5px]">{entry.name}</span>
          </li>
        ))}
      </ul>

      {/* The opened piece */}
      {step >= 3 && (
        <div className="demo-pop absolute inset-0 bg-[#f5f2ec] p-3.5">
          <span className="flex h-[96px] items-center justify-center rounded-xl text-white" style={picture(item.colors, scenario.fabric)}>
            {!scenario.fabric && <i className={`${item.icon} flex h-14 w-14 items-center justify-center text-[52px]`}></i>}
          </span>
          <div className="sm:pr-[115px]">
            <p className="mt-3 font-serif text-[23px] font-semibold leading-tight">{item.name}</p>
            <p className="mt-0.5 text-[12.5px] text-[#26221c]/75">{scenario.detail}</p>
            <span
              className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-medium text-white transition-colors duration-500 ${
                step >= 4 ? 'bg-emerald-700' : 'bg-[#26221c]'
              }`}
            >
              {step === messages.length && <i className="ri-check-line flex h-3.5 w-3.5 items-center justify-center"></i>}
              {scenario.button}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PortfolioCataloguePage() {
  return (
    <ServicePage
      content={portfolioCatalogue}
      demo={
        <WindowDemo
          label="Example of a visitor browsing a catalogue website"
          note="Example collections, not real customers"
          scenarios={scenarios}
          stages={stages}
          windowLabel={(scenario) => scenario.domain}
          cardTitle={() => 'What they liked'}
          Screen={Gallery}
        />
      }
    />
  );
}
