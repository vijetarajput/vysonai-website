import { useState } from 'react';
import { Link } from 'react-router-dom';
import DemoHeader from './components/DemoHeader';
import DemoSidebar from './components/DemoSidebar';
import OverviewView from './components/OverviewView';
import LeadsView from './components/LeadsView';
import PipelineView from './components/PipelineView';
import TasksView from './components/TasksView';
import ReportsView from './components/ReportsView';
import type { DemoView } from './types';

export default function CrmDemoPage() {
  const [view, setView] = useState<DemoView>('overview');

  return (
    <div className="min-h-screen bg-slate-100/70">
      <DemoHeader view={view} />

      <div className="flex flex-col md:flex-row items-start">
        <DemoSidebar view={view} onChange={setView} />

        <main className="flex-1 min-w-0">
          <div className="w-full max-w-[1280px] px-4 md:px-8 py-5 md:py-7">
            {/* Demo notice */}
            <div className="mb-4 md:mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
              <div className="flex items-start gap-2.5">
                <i className="ri-error-warning-line w-4 h-4 flex items-center justify-center text-[15px] text-amber-700 mt-0.5 shrink-0"></i>
                <p className="text-[11.5px] leading-[1.7] text-amber-900/85 max-w-[640px]">
                  <span className="font-semibold text-amber-900">Demonstration environment.</span> All records
                  are realistic sample data. This demo is not connected to a live business database and does
                  not save changes.
                </p>
              </div>
              <Link
                to="/contact"
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-2 text-[11.5px] text-white hover:bg-blue-700 transition cursor-pointer whitespace-nowrap"
              >
                Discuss a real build
                <i className="ri-arrow-right-line w-3.5 h-3.5 flex items-center justify-center"></i>
              </Link>
            </div>

            {view === 'overview' && <OverviewView />}
            {view === 'leads' && <LeadsView />}
            {view === 'pipeline' && <PipelineView />}
            {view === 'tasks' && <TasksView />}
            {view === 'reports' && <ReportsView />}

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-200 pt-5">
              <p className="text-[10.5px] leading-relaxed text-slate-500">
                Sample workspace · designed and built by VYSON AI. No real customer data is used.
              </p>
              <Link
                to="/solutions/crm-erp"
                className="inline-flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-slate-500 hover:text-blue-700 transition cursor-pointer font-mono whitespace-nowrap"
              >
                <i className="ri-arrow-left-line w-3.5 h-3.5 flex items-center justify-center"></i>
                Back to CRM &amp; ERP
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}