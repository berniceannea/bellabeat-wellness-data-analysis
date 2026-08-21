import React from 'react';
import { 
  AreaChart, 
  Area, 
  ComposedChart, 
  Bar, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  ReferenceLine 
} from 'recharts';
import { 
  ArrowUpRight, 
  Clock, 
  Calendar, 
  PieChart as PieIcon, 
  Sparkles, 
  TrendingUp, 
  Moon, 
  Footprints, 
  AlertTriangle,
  Flame,
  CheckCircle2,
  Sun
} from 'lucide-react';
import { HOURLY_DATA, WEEKDAY_DATA, ACTIVITY_LEVELS, HEADLINE_METRICS } from '../data/bellabeatData';
import { ViewMode } from '../types/data';
import { formatNumber, formatPercent } from '../utils/formatters';

interface OverviewDashboardProps {
  onNavigate: (view: ViewMode) => void;
  showBenchmark: boolean;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({ onNavigate, showBenchmark }) => {
  return (
    <div id="executive-overview-dashboard" className="space-y-6">
      {/* 2-Column Summary Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart 1: 24h Hourly Step Curve Snapshot */}
        <div 
          id="overview-hourly-widget"
          className="lg:col-span-7 bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-2xs hover:border-rose-300 transition-all flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-md bg-rose-50 text-rose-600">
                  <Clock className="w-4 h-4" />
                </span>
                <h3 className="text-sm font-bold text-stone-900">
                  24-Hour Circadian Movement Cadence
                </h3>
              </div>
              <button
                onClick={() => onNavigate('hourly')}
                className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-0.5 cursor-pointer"
              >
                Deep-Dive <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="w-full h-56 mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={HOURLY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="overviewHourlyGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" vertical={false} />
                  <XAxis dataKey="timeLabel" tick={{ fontSize: 10, fill: '#78716c' }} interval={3} />
                  <YAxis tick={{ fontSize: 10, fill: '#78716c' }} domain={[0, 600]} />
                  <Tooltip 
                    formatter={(val: any) => [`${formatNumber(val)} steps`, 'Steps']}
                    labelFormatter={(label) => `Time: ${label}`}
                  />
                  <ReferenceLine y={273} stroke="#a8a29e" strokeDasharray="3 3" />
                  <Area type="monotone" dataKey="steps" stroke="#e11d48" strokeWidth={2} fill="url(#overviewHourlyGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 mt-2 border-t border-stone-100 text-xs">
            <div className="flex items-center gap-2 bg-stone-50 p-2.5 rounded-xl">
              <Sun className="w-4 h-4 text-amber-500 shrink-0" />
              <div>
                <span className="text-[10px] text-stone-500 font-medium block">Lunch Peak</span>
                <span className="font-bold text-stone-900">12:00 PM (521 steps)</span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-rose-50/70 p-2.5 rounded-xl border border-rose-100">
              <Flame className="w-4 h-4 text-rose-600 shrink-0" />
              <div>
                <span className="text-[10px] text-rose-700 font-medium block">Day High Peak</span>
                <span className="font-bold text-rose-950">7:00 PM (529 steps)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chart 2: Activity Tiers Donut Breakdown */}
        <div 
          id="overview-tiers-widget"
          className="lg:col-span-5 bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-2xs hover:border-amber-300 transition-all flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-md bg-amber-50 text-amber-600">
                  <PieIcon className="w-4 h-4" />
                </span>
                <h3 className="text-sm font-bold text-stone-900">
                  Activity Cohort Split (% of Days)
                </h3>
              </div>
              <button
                onClick={() => onNavigate('segmentation')}
                className="text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-0.5 cursor-pointer"
              >
                Inspect <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="w-full h-44 mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ACTIVITY_LEVELS}
                    dataKey="share"
                    nameKey="label"
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={3}
                  >
                    {ACTIVITY_LEVELS.map((entry) => (
                      <Cell key={entry.id} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val: any, name: any) => [`${val}%`, name]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-stone-100 text-[11px]">
            {ACTIVITY_LEVELS.map((tier) => (
              <div key={tier.id} className="flex items-center justify-between p-1.5 rounded-lg bg-stone-50">
                <span className="flex items-center gap-1 text-stone-600 truncate">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: tier.color }} />
                  {tier.label.split(' ')[0]}
                </span>
                <strong className="text-stone-900">{tier.share}%</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekday Steps vs Sleep Composed Chart Overview */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-md bg-sky-50 text-sky-600">
                <Calendar className="w-4 h-4" />
              </span>
              <h3 className="text-sm font-bold text-stone-900">
                Weekly Activity & Sleep Correlation (Mon - Sun)
              </h3>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              Notice the contrast between Wednesday step peak (7,511) and Tuesday step slump (4,915).
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-xs bg-rose-500" />
              <span className="text-stone-600 font-medium">Steps</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-1 bg-sky-500 rounded-full" />
              <span className="text-stone-600 font-medium">Sleep (h)</span>
            </div>
            <button
              onClick={() => onNavigate('weekday')}
              className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-0.5 ml-2 cursor-pointer"
            >
              Full Analysis <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="w-full h-64 sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={WEEKDAY_DATA} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" vertical={false} />
              <XAxis dataKey="dayShort" tick={{ fontSize: 11, fill: '#78716c' }} />
              <YAxis yAxisId="left" domain={[0, 8500]} tick={{ fontSize: 10, fill: '#78716c' }} tickFormatter={(v) => `${v/1000}k`} />
              <YAxis yAxisId="right" orientation="right" domain={[0, 8]} tick={{ fontSize: 10, fill: '#0284c7' }} tickFormatter={(v) => `${v}h`} />
              <Tooltip 
                formatter={(val: any, name: string) => [
                  name === 'steps' ? `${formatNumber(val)} steps` : `${val} hrs`,
                  name === 'steps' ? 'Daily Steps' : 'Sleep Duration'
                ]}
              />
              <ReferenceLine yAxisId="left" y={6547} stroke="#f43f5e" strokeDasharray="3 3" />
              <ReferenceLine yAxisId="right" y={5.5} stroke="#0284c7" strokeDasharray="3 3" />
              <Bar yAxisId="left" dataKey="steps" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={28} />
              <Line yAxisId="right" type="monotone" dataKey="sleepHours" stroke="#0284c7" strokeWidth={2.5} dot={{ r: 4, fill: '#0284c7' }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 4 Key Executive Insights Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Finding 1 */}
        <div className="bg-stone-50 p-4 rounded-xl border border-stone-200/80 space-y-2">
          <div className="flex items-center gap-2 text-rose-700 font-bold text-xs">
            <AlertTriangle className="w-4 h-4" />
            <span>1. 43.1% Sedentary Risk</span>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed">
            Almost half of tracked days register under 5k steps. Bellabeat must emphasize beginner-friendly starter goals.
          </p>
        </div>

        {/* Finding 2 */}
        <div className="bg-stone-50 p-4 rounded-xl border border-stone-200/80 space-y-2">
          <div className="flex items-center gap-2 text-amber-700 font-bold text-xs">
            <Clock className="w-4 h-4" />
            <span>2. Circadian Peaks (12 & 7 PM)</span>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed">
            Movement is concentrated at lunch (521) and evening (529). Tailor Bellabeat Leaf vibration nudges to these exact hours.
          </p>
        </div>

        {/* Finding 3 */}
        <div className="bg-stone-50 p-4 rounded-xl border border-stone-200/80 space-y-2">
          <div className="flex items-center gap-2 text-sky-700 font-bold text-xs">
            <Moon className="w-4 h-4" />
            <span>3. Chronic Sleep Deficit</span>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed">
            Average sleep is 5.5 hours (2.0 hours below standard). Sunday shows recovery surge (6.3h) after Saturday low (5.0h).
          </p>
        </div>

        {/* Finding 4 */}
        <div className="bg-stone-50 p-4 rounded-xl border border-stone-200/80 space-y-2">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs">
            <Sparkles className="w-4 h-4" />
            <span>4. 34.3% Sleep Untracked</span>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed">
            1 in 3 active users do not log sleep. Bellabeat Ivy automatic sleep detection can seamlessly capture this retention cohort.
          </p>
        </div>
      </div>
    </div>
  );
};
