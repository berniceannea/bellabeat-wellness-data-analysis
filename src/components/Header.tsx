import React from 'react';
import { 
  BarChart3, 
  Clock, 
  Calendar, 
  PieChart as PieIcon, 
  Sparkles, 
  FileSpreadsheet, 
  Download, 
  Sliders, 
  Activity,
  HeartPulse
} from 'lucide-react';
import { ViewMode } from '../types/data';
import { exportToCSV } from '../utils/formatters';
import { WEEKDAY_DATA, HOURLY_DATA, ACTIVITY_LEVELS } from '../data/bellabeatData';

interface HeaderProps {
  activeView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  showBenchmark: boolean;
  onToggleBenchmark: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onViewChange,
  showBenchmark,
  onToggleBenchmark
}) => {
  const handleExportAll = () => {
    // Export combined insights
    const combinedData = WEEKDAY_DATA.map(w => ({
      Day: w.day,
      Steps: w.steps,
      SleepHours: w.sleepHours,
      StepVariance: `${w.stepVarianceFromAvg}%`,
      SleepVariance: `${w.sleepVarianceFromAvg}h`,
      MarketingOpportunity: w.marketingOpportunity
    }));
    exportToCSV('bellabeat_weekday_analysis', combinedData);
  };

  const navItems: { id: ViewMode; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'overview', label: 'Executive Overview', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'hourly', label: '24h Hourly Rhythm', icon: <Clock className="w-4 h-4" />, badge: 'Peak 19:00' },
    { id: 'weekday', label: 'Weekday & Sleep', icon: <Calendar className="w-4 h-4" />, badge: '7 Days' },
    { id: 'segmentation', label: 'Activity Tiers', icon: <PieIcon className="w-4 h-4" />, badge: '4 Cohorts' },
    { id: 'simulator', label: 'Scenario Modeler', icon: <Sliders className="w-4 h-4" />, badge: 'Interactive' },
    { id: 'marketing', label: 'Marketing Playbook', icon: <Sparkles className="w-4 h-4" />, badge: '5 Pillars' },
    { id: 'table', label: 'Data Explorer', icon: <FileSpreadsheet className="w-4 h-4" /> },
  ];

  return (
    <header id="main-header" className="bg-white border-b border-stone-200 sticky top-0 z-40 shadow-xs">
      {/* Top Brand Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3.5 gap-3 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 to-rose-400 flex items-center justify-center text-white shadow-sm ring-2 ring-rose-100 shrink-0">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg sm:text-xl font-bold text-stone-900 tracking-tight">
                  Bellabeat Smart Wellness
                </h1>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200/60">
                  Executive Dashboard
                </span>
              </div>
              <p className="text-xs text-stone-500 font-medium">
                Fitbit Activity & Sleep Habits • Marketing Case Study Analysis
              </p>
            </div>
          </div>

          {/* Quick Global Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 self-end sm:self-center">
            <button
              id="benchmark-toggle-btn"
              onClick={onToggleBenchmark}
              className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-colors flex items-center gap-1.5 cursor-pointer ${
                showBenchmark 
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800' 
                  : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
              }`}
              title="Toggle WHO & CDC Health Target Benchmarks (10k steps, 7.5h sleep)"
            >
              <Activity className="w-3.5 h-3.5" />
              <span>{showBenchmark ? 'Targets: Active (10k / 7.5h)' : 'Show Health Targets'}</span>
            </button>

            <button
              id="export-csv-btn"
              onClick={handleExportAll}
              className="text-xs px-3 py-1.5 rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-stone-50 font-medium transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
              title="Download Data as CSV"
            >
              <Download className="w-3.5 h-3.5 text-stone-500" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs - Horizontal Scroll on Mobile */}
        <nav id="dashboard-navigation" className="flex space-x-1 overflow-x-auto py-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => onViewChange(item.id)}
                className={`flex items-center gap-2 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-rose-50 text-rose-900 shadow-2xs font-semibold'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/70'
                }`}
              >
                <span className={isActive ? 'text-rose-600' : 'text-stone-400'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-semibold ${
                    isActive 
                      ? 'bg-rose-200/70 text-rose-900' 
                      : 'bg-stone-100 text-stone-500'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
