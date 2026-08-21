import React from 'react';
import { 
  Footprints, 
  AlertTriangle, 
  Moon, 
  UserCheck, 
  ArrowUpRight, 
  TrendingDown, 
  TrendingUp, 
  Info,
  CheckCircle2
} from 'lucide-react';
import { HEADLINE_METRICS } from '../data/bellabeatData';
import { formatNumber, formatPercent } from '../utils/formatters';
import { ViewMode } from '../types/data';

interface MetricCardsProps {
  onCardClick: (view: ViewMode) => void;
  showBenchmark: boolean;
}

export const MetricCards: React.FC<MetricCardsProps> = ({ onCardClick, showBenchmark }) => {
  const stepGoalProgress = Math.min(100, Math.round((HEADLINE_METRICS.avgDailySteps / HEADLINE_METRICS.whoStepTarget) * 100));
  const sleepDeficit = (HEADLINE_METRICS.recommendedSleep - HEADLINE_METRICS.avgSleepPerLog).toFixed(1);

  return (
    <div id="headline-metrics-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Average Daily Steps */}
      <div 
        id="metric-card-steps"
        onClick={() => onCardClick('hourly')}
        className="group bg-white p-5 rounded-2xl border border-stone-200/80 shadow-2xs hover:shadow-md hover:border-rose-300 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between"
      >
        <div className="flex items-start justify-between">
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center font-bold">
            <Footprints className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-stone-400 group-hover:text-rose-600 flex items-center gap-0.5 transition-colors">
            Hourly Details <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="mt-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
            Average Daily Steps
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-extrabold text-stone-900 tracking-tight">
              {formatNumber(HEADLINE_METRICS.avgDailySteps)}
            </span>
            <span className="text-xs text-stone-500 font-medium">steps/day</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-stone-100 space-y-2">
          {showBenchmark ? (
            <div>
              <div className="flex justify-between text-xs text-stone-600 font-medium mb-1">
                <span>WHO Target (10,000)</span>
                <span className="text-rose-600 font-semibold">{stepGoalProgress}% achieved</span>
              </div>
              <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-rose-500 rounded-full transition-all duration-700" 
                  style={{ width: `${stepGoalProgress}%` }}
                />
              </div>
              <p className="text-[11px] text-stone-400 mt-1">
                Deficit: <span className="font-semibold text-rose-600">-3,453 steps/day</span> below standard
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-stone-600">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Peaked at Wednesday (7,511)</span>
            </div>
          )}
        </div>
      </div>

      {/* 2. Days Under 5,000 Steps */}
      <div 
        id="metric-card-sedentary"
        onClick={() => onCardClick('segmentation')}
        className="group bg-white p-5 rounded-2xl border border-stone-200/80 shadow-2xs hover:shadow-md hover:border-amber-300 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between"
      >
        <div className="flex items-start justify-between">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center font-bold">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-stone-400 group-hover:text-amber-600 flex items-center gap-0.5 transition-colors">
            Tier Breakdown <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="mt-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
            Days Under 5,000 Steps
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-extrabold text-stone-900 tracking-tight text-amber-600">
              {formatPercent(HEADLINE_METRICS.daysUnder5kShare)}
            </span>
            <span className="text-xs font-medium text-stone-500">of total days</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-stone-100">
          <div className="flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50/70 px-2.5 py-1.5 rounded-lg border border-amber-200/60">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span className="font-medium">Largest single activity cohort</span>
          </div>
          <p className="text-[11px] text-stone-500 mt-1.5">
            Key retention opportunity for personalized beginner micro-goals.
          </p>
        </div>
      </div>

      {/* 3. Average Sleep Per Log */}
      <div 
        id="metric-card-sleep"
        onClick={() => onCardClick('weekday')}
        className="group bg-white p-5 rounded-2xl border border-stone-200/80 shadow-2xs hover:shadow-md hover:border-sky-300 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between"
      >
        <div className="flex items-start justify-between">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center font-bold">
            <Moon className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-stone-400 group-hover:text-sky-600 flex items-center gap-0.5 transition-colors">
            Sleep Details <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="mt-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
            Average Sleep Per Log
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-extrabold text-stone-900 tracking-tight text-sky-900">
              {HEADLINE_METRICS.avgSleepPerLog}
            </span>
            <span className="text-xs text-stone-500 font-medium">hrs / night</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-stone-100">
          {showBenchmark ? (
            <div className="flex items-center gap-1.5 text-xs text-rose-700 bg-rose-50/70 px-2.5 py-1.5 rounded-lg border border-rose-200/60">
              <TrendingDown className="w-3.5 h-3.5 shrink-0" />
              <span className="font-semibold">-{sleepDeficit} hrs vs 7.5h CDC goal</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-stone-600">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span>Sunday high: 6.3h | Saturday low: 5.0h</span>
            </div>
          )}
          <p className="text-[11px] text-stone-500 mt-1.5">
            Chronic sleep deficit impairs physical recovery.
          </p>
        </div>
      </div>

      {/* 4. Activity IDs with Sleep Logs */}
      <div 
        id="metric-card-adoption"
        onClick={() => onCardClick('marketing')}
        className="group bg-white p-5 rounded-2xl border border-stone-200/80 shadow-2xs hover:shadow-md hover:border-emerald-300 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between"
      >
        <div className="flex items-start justify-between">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center font-bold">
            <UserCheck className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-stone-400 group-hover:text-emerald-600 flex items-center gap-0.5 transition-colors">
            Adoption Growth <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="mt-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
            Sleep Log Adoption
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-extrabold text-stone-900 tracking-tight text-emerald-700">
              {formatPercent(HEADLINE_METRICS.sleepLogAdoptionRate)}
            </span>
            <span className="text-xs text-stone-500 font-medium">of active users</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-stone-100">
          <div className="flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50/70 px-2.5 py-1.5 rounded-lg border border-emerald-200/60">
            <TrendingUp className="w-3.5 h-3.5 shrink-0" />
            <span className="font-semibold">+34.3% untracked headroom</span>
          </div>
          <p className="text-[11px] text-stone-500 mt-1.5">
            Bellabeat Ivy auto-sleep logging can capture the 34.3% dormant cohort.
          </p>
        </div>
      </div>
    </div>
  );
};
