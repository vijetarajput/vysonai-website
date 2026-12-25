import ServicePage from '@/pages/solutions/services/ServicePage';
import WindowDemo, { type ScreenProps } from '@/pages/solutions/services/WindowDemo';
import { SHELF_BOXES, scenarios, stages, stockOrders, type StockRoom } from './content';

const BOXES_PER_ROW = 3;

/** A box in 3D: top, left and right side in three shades of one colour. */
function Box({ index, color }: { index: number; color: string }) {
  const x = (index % BOXES_PER_ROW) * 26;
  const y = 74 - Math.floor(index / BOXES_PER_ROW) * 25;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="demo-pop">
        <path d="M0 8 L13 0 L26 8 L13 16 Z" fill={color} />
        <path d="M0 8 L13 16 V32 L0 24 Z" fill={color} />
        <path d="M0 8 L13 16 V32 L0 24 Z" fill="#000" opacity="0.28" />
        <path d="M26 8 L13 16 V32 L26 24 Z" fill={color} />
        <path d="M26 8 L13 16 V32 L26 24 Z" fill="#000" opacity="0.5" />
      </g>
    </g>
  );
}

function Shelves({ scenario, step }: ScreenProps<StockRoom>) {
  const { products, counts, messages } = scenario;
  const now = counts[step];
  const reorder = products.findIndex((product, index) => counts[2][index] < product.low);

  return (
    <div className="relative h-full p-3.5">
      <ul className="grid grid-cols-3 gap-2">
        {products.map((product, index) => {
          const low = now[index] < product.low;
          return (
            <li
              key={product.name}
              className={`rounded-xl border px-2.5 pb-2.5 pt-2 transition-colors duration-500 ${low ? 'border-amber-300/70 bg-amber-400/15' : 'border-white/10 bg-white/[0.04]'}`}
            >
              <svg viewBox="0 0 78 108" className="mx-auto h-[104px]" aria-hidden="true">
                {Array.from({ length: Math.min(now[index], SHELF_BOXES) }, (_, box) => (
                  <Box key={box} index={box} color={product.color} />
                ))}
              </svg>
              <p className="mt-1 text-[12.5px] text-white">{product.name}</p>
              <p className={`text-[11.5px] tabular-nums ${low ? 'text-amber-200' : 'text-white/60'}`}>
                {now[index]} {now[index] === 1 ? scenario.unit.one : scenario.unit.many}
              </p>
            </li>
          );
        })}
      </ul>

      {step >= 3 && (
        <p
          className={`demo-pop mt-2 flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] text-white transition-colors duration-500 sm:max-w-[305px] ${
            step >= 4 ? 'bg-[#14513f]' : 'bg-blue-600'
          }`}
        >
          <i className={`${step >= 4 ? 'ri-check-line' : 'ri-file-list-3-line'} flex h-4 w-4 items-center justify-center text-[15px]`}></i>
          Purchase order: {products[reorder].name}
          <span className="ml-auto">{step === messages.length ? 'Received' : step >= 4 ? 'Approved' : 'Approve'}</span>
        </p>
      )}
    </div>
  );
}

export default function StockOrdersPage() {
  return (
    <ServicePage
      content={stockOrders}
      demo={
        <WindowDemo
          label="Example of stock going down and being reordered"
          note="Example stock, not a real business"
          scenarios={scenarios}
          stages={stages}
          windowLabel={(scenario) => `${scenario.business}: stock`}
          cardTitle={() => 'Stock today'}
          Screen={Shelves}
        />
      }
    />
  );
}
