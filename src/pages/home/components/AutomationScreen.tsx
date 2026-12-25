import ScreenShell from './ScreenShell';

const steps = [
  { icon: 'ri-whatsapp-line', title: 'New WhatsApp enquiry', note: 'Trigger' },
  { icon: 'ri-robot-2-line', title: 'AI replies and asks what they need', note: 'AI step' },
  { icon: 'ri-user-add-line', title: 'Lead saved in your CRM', note: 'Automated' },
  { icon: 'ri-notification-3-line', title: 'Your team gets an alert', note: 'Automated' },
  { icon: 'ri-calendar-check-line', title: 'Follow-up scheduled', note: 'Outcome' },
];

export default function AutomationScreen() {
  return (
    <ScreenShell title="Automation flow">
      <ol className="mt-4 flex flex-1 flex-col justify-between gap-2">
        {steps.map((step, i) => {
          const isLast = i === steps.length - 1;
          return (
            <li
              key={step.title}
              className={`relative flex items-center gap-3 rounded-xl border px-3 py-2.5 ${
                isLast ? 'border-emerald-400/25 bg-emerald-400/10' : 'border-white/10 bg-white/[0.04]'
              }`}
            >
              {!isLast && (
                <span aria-hidden="true" className="absolute left-[27px] top-full h-full w-px bg-blue-400/40"></span>
              )}
              <span
                className={`relative w-8 h-8 shrink-0 rounded-full border flex items-center justify-center ${
                  isLast
                    ? 'border-emerald-400/30 bg-[#143a3c] text-emerald-200'
                    : 'border-blue-400/25 bg-[#152c46] text-blue-200'
                }`}
              >
                <i className={`${step.icon} w-4 h-4 flex items-center justify-center text-[14px]`}></i>
              </span>
              <p className="min-w-0 flex-1 text-[11.5px] leading-snug text-white/85">{step.title}</p>
              <span className="shrink-0 text-[9.5px] text-white/45">{step.note}</span>
            </li>
          );
        })}
      </ol>
    </ScreenShell>
  );
}
