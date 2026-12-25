import ScreenShell from './ScreenShell';

const services = [
  { icon: 'ri-home-4-line', label: 'Homes' },
  { icon: 'ri-building-2-line', label: 'Offices' },
  { icon: 'ri-restaurant-line', label: 'Kitchens' },
];

export default function WebsiteScreen() {
  return (
    <ScreenShell title="Website with AI">
      <div className="mt-4 flex flex-1 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#13242f]">
        {/* Browser bar */}
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white/25"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-white/25"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-white/25"></span>
          <span className="ml-2 flex-1 truncate rounded-md bg-white/[0.06] px-2.5 py-1 text-[9.5px] text-white/50">
            yourbusiness.com
          </span>
        </div>

        {/* Sample page */}
        <div className="flex flex-1 flex-col px-4 pt-3.5 pb-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-medium text-white/85">Your Business</span>
            <span className="flex gap-3 text-[9.5px] text-white/50">
              <span>Services</span>
              <span>Work</span>
              <span>Contact</span>
            </span>
          </div>

          <p
            className="mt-5 max-w-[260px] text-[25px] leading-[1.08] font-semibold text-white/95"
            style={{ fontFamily: '"Cormorant Garamond", serif' }}
          >
            Interiors made for the way you live.
          </p>
          <span className="mt-3 self-start rounded-md bg-white/90 px-3 py-1.5 text-[10px] font-medium text-[#0d1b24]">
            Get a quote
          </span>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {services.map((s) => (
              <div key={s.label} className="rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-2.5">
                <i className={`${s.icon} w-4 h-4 flex items-center justify-center text-[14px] text-blue-200`}></i>
                <p className="mt-1.5 text-[10px] text-white/70">{s.label}</p>
              </div>
            ))}
          </div>

          {/* AI receptionist button */}
          <div className="mt-auto flex justify-end pt-4">
            <span className="flex items-center gap-2.5 rounded-full border border-blue-300/30 bg-blue-600 py-1.5 pl-1.5 pr-4">
              <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
                <i className="ri-mic-line w-4 h-4 flex items-center justify-center text-[14px] text-white"></i>
              </span>
              <span className="text-[11.5px] font-medium text-white whitespace-nowrap">Talk to AI receptionist</span>
            </span>
          </div>
        </div>
      </div>
    </ScreenShell>
  );
}
