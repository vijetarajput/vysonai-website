import ServicePage from '@/pages/solutions/services/ServicePage';
import WindowDemo, { type ScreenProps } from '@/pages/solutions/services/WindowDemo';
import { scenarios, stages, taskReminders, type TaskDay } from './content';

function Day({ scenario, step }: ScreenProps<TaskDay>) {
  return (
    <div className="p-3.5">
      <div className="flex items-center justify-between">
        <p className="text-[14px] font-medium text-white">Today</p>
        <p key={step} className="demo-pop flex items-center gap-1.5 text-[13px] tabular-nums text-blue-200">
          <i className="ri-time-line flex h-4 w-4 items-center justify-center text-[15px]"></i>
          {scenario.clock[step]}
        </p>
      </div>
      <ul className="mt-2 space-y-1.5">
        {scenario.tasks.map((task) => {
          const done = task.doneAt !== undefined && step >= task.doneAt;
          const reminded = !done && step >= task.remindedAt;
          return (
            <li
              key={task.name}
              className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-1 transition-colors duration-500 sm:max-w-[318px] ${
                reminded ? 'border-amber-300/60 bg-amber-400/15' : 'border-white/10 bg-white/[0.04]'
              }`}
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${
                  done ? 'border-emerald-400 bg-emerald-600 text-white' : 'border-white/30'
                }`}
              >
                {done && <i className="ri-check-line demo-pop flex h-3.5 w-3.5 items-center justify-center text-[13px]"></i>}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-[12.5px] ${done ? 'text-white/60 line-through' : 'text-white'}`}>{task.name}</span>
                <span className="block text-[11.5px] text-white/60">
                  {task.owner}, {task.time}
                </span>
              </span>
              {reminded && <i className="ri-notification-3-fill demo-pop flex h-4 w-4 items-center justify-center text-[15px] text-amber-200"></i>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function TaskRemindersPage() {
  return (
    <ServicePage
      content={taskReminders}
      demo={
        <WindowDemo
          label="Example of tasks and reminders through a day"
          note="Example tasks, not a real team"
          scenarios={scenarios}
          stages={stages}
          windowLabel={(scenario) => `${scenario.business}: tasks`}
          cardTitle={() => 'Reminders'}
          Screen={Day}
        />
      }
    />
  );
}
