import React, { useState } from 'react';
import { Header } from './components/Header';
import { MetricCards } from './components/MetricCards';
import { ExecutiveTakeawayBanner } from './components/ExecutiveTakeawayBanner';
import { OverviewDashboard } from './components/OverviewDashboard';
import { HourlyRhythmView } from './components/HourlyRhythmView';
import { WeekdayCorrelationView } from './components/WeekdayCorrelationView';
import { ActivityTiersView } from './components/ActivityTiersView';
import { ScenarioSimulator } from './components/ScenarioSimulator';
import { MarketingPlaybookView } from './components/MarketingPlaybookView';
import { DataExplorerTable } from './components/DataExplorerTable';
import { ViewMode } from './types/data';
import { HeartPulse, Sparkles, Activity, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState<ViewMode>('overview');
  const [showBenchmark, setShowBenchmark] = useState<boolean>(true);

  return (
    <div className="min-h-screen bg-stone-100/60 text-stone-900 flex flex-col font-sans antialiased selection:bg-rose-100 selection:text-rose-900">
      {/* Executive Header */}
      <Header
        activeView={activeView}
        onViewChange={setActiveView}
        showBenchmark={showBenchmark}
        onToggleBenchmark={() => setShowBenchmark(!showBenchmark)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Executive Takeaway Hero Callout */}
        <ExecutiveTakeawayBanner onNavigate={setActiveView} />

        {/* Global Key Headline Metric Cards */}
        <MetricCards onCardClick={setActiveView} showBenchmark={showBenchmark} />

        {/* Dynamic View Content */}
        <div className="transition-all duration-300">
          {activeView === 'overview' && (
            <OverviewDashboard 
              onNavigate={setActiveView} 
              showBenchmark={showBenchmark} 
            />
          )}

          {activeView === 'hourly' && (
            <HourlyRhythmView showBenchmark={showBenchmark} />
          )}

          {activeView === 'weekday' && (
            <WeekdayCorrelationView showBenchmark={showBenchmark} />
          )}

          {activeView === 'segmentation' && (
            <ActivityTiersView />
          )}

          {activeView === 'simulator' && (
            <ScenarioSimulator />
          )}

          {activeView === 'marketing' && (
            <MarketingPlaybookView />
          )}

          {activeView === 'table' && (
            <DataExplorerTable />
          )}
        </div>
      </main>

      {/* Clean Executive Footer */}
      <footer className="bg-white border-t border-stone-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-rose-500 flex items-center justify-center text-white font-bold text-[10px]">
              B
            </div>
            <span className="font-semibold text-stone-800">
              Bellabeat Smart Wellness Executive Analytics
            </span>
            <span className="text-stone-300">•</span>
            <span>Fitbit Activity & Sleep Case Study</span>
          </div>

          <div className="flex items-center gap-4 text-stone-400">
            <span className="flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-rose-500" />
              6,547 Daily Steps Avg
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-500" />
              5.5h Sleep Baseline
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
