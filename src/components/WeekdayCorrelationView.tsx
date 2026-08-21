import React, { useState, useMemo } from 'react';
import { 
  ComposedChart, 
  Bar, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  ReferenceLine,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
  ZAxis
} from 'recharts';
import { Calendar, Moon, Footprints, AlertCircle, ArrowUpRight, ArrowDownRight, Sparkles, SlidersHorizontal, Scale } from 'lucide-react';
import { WEEKDAY_DATA, HEADLINE_METRICS } from '../data/bellabeatData';
import { formatNumber } from '../utils/formatters';
import { FilterDayType, WeekdayDataPoint } from '../types/data';

interface WeekdayCorrelationViewProps {
  showBenchmark: boolean;
}

export const WeekdayCorrelationView: React.FC<WeekdayCorrelationViewProps> = ({ showBenchmark }) => {
  const [dayFilter, setDayFilter] = useState<FilterDayType>('all');
  const [chartMode, setChartMode] = useState<'composed' | 'radar' | 'scatter'>('composed');
  const [selectedDay, setSelectedDay] = useState<string>('Wednesday');

  const filteredData = useMemo(() => {
    if (dayFilter === 'weekdays') return WEEKDAY_DATA.filter(d => !d.isWeekend);
    if (dayFilter === 'weekends') return WEEKDAY_DATA.filter(d => d.isWeekend);
    return WEEKDAY_DATA;
  }, [dayFilter]);

  const activeDayPoint = useMemo(() => {
    return WEEKDAY_DATA.find(d => d.day === selectedDay) || WEEKDAY_DATA[2];
  }, [selectedDay]);

  // Radar Normalized Data
  const radarData = useMemo(() => {
    return WEEKDAY_DATA.map(d => ({
      day: d.dayShort,
      // Scale steps to 0-100 where 10000 = 100
      stepsScore: Math.round((d.steps / 10000) * 100),
      // Scale sleep to 0-100 where 8 hours = 100
      sleepScore: Math.round((d.sleepHours / 8) * 100),
      actualSteps: d.steps,
      actualSleep: d.sleepHours,
    }));
  }, []);

  // Scatter plot data
  const scatterData = useMemo(() => {
    return WEEKDAY_DATA.map(d => ({
      day: d.day,
      dayShort: d.dayShort,
      steps: d.steps,
      sleepHours: d.sleepHours,
      isWeekend: d.isWeekend,
    }));
  }, []);

  // Tooltips
  const CustomComposedTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data: WeekdayDataPoint = payload[0].payload;
      return (
        <div className="bg-stone-900 text-white p-3.5 rounded-xl shadow-xl border border-stone-700 text-xs max-w-xs z-50">
          <div className="flex items-center justify-between border-b border-stone-800 pb-1.5 mb-2">
            <span className="font-bold text-rose-400 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {data.day}
            </span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${data.isWeekend ? 'bg-amber-900/60 text-amber-200' : 'bg-stone-800 text-stone-300'}`}>
              {data.isWeekend ? 'Weekend' : 'Weekday'}
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-stone-300 font-medium flex items-center gap-1">
                <Footprints className="w-3 h-3 text-rose-400" /> Daily Steps:
              </span>
              <span className="font-extrabold text-white">{formatNumber(data.steps)}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-stone-300 font-medium flex items-center gap-1">
                <Moon className="w-3 h-3 text-sky-400" /> Sleep Duration:
              </span>
              <span className="font-extrabold text-white">{data.sleepHours} hrs</span>
            </div>
            <div className="pt-2 border-t border-stone-800 text-[11px] text-stone-400">
              <strong className="text-stone-200">Variance from Avg:</strong>
              <div className="flex justify-between mt-0.5">
                <span>Steps: <span className={data.stepVarianceFromAvg >= 0 ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>{data.stepVarianceFromAvg >= 0 ? `+${data.stepVarianceFromAvg}%` : `${data.stepVarianceFromAvg}%`}</span></span>
                <span>Sleep: <span className={data.sleepVarianceFromAvg >= 0 ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>{data.sleepVarianceFromAvg >= 0 ? `+${data.sleepVarianceFromAvg}h` : `${data.sleepVarianceFromAvg}h`}</span></span>
              </div>
            </div>
            <div className="mt-2 text-[11px] text-amber-300 italic">
              {data.marketingOpportunity}
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div id="weekday-correlation-view" className="space-y-6">
      {/* View Header */}
      <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-sky-50 text-sky-600">
              <Scale className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-stone-900">
              Weekday Habit Patterns & Step-Sleep Interplay
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Analyzing movement output against rest durations across the 7 days of the week.
          </p>
        </div>

        {/* View and Day Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Day Segment */}
          <div className="flex items-center bg-stone-100 p-1 rounded-xl text-xs font-medium">
            <button
              onClick={() => setDayFilter('all')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                dayFilter === 'all' ? 'bg-white text-stone-900 shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All 7 Days
            </button>
            <button
              onClick={() => setDayFilter('weekdays')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                dayFilter === 'weekdays' ? 'bg-white text-stone-900 shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Mon - Fri
            </button>
            <button
              onClick={() => setDayFilter('weekends')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                dayFilter === 'weekends' ? 'bg-white text-stone-900 shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Weekends
            </button>
          </div>

          {/* Chart Mode */}
          <div className="flex items-center bg-stone-100 p-1 rounded-xl text-xs font-medium">
            <button
              onClick={() => setChartMode('composed')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                chartMode === 'composed' ? 'bg-rose-500 text-white shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Dual-Axis
            </button>
            <button
              onClick={() => setChartMode('radar')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                chartMode === 'radar' ? 'bg-rose-500 text-white shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Radar Balance
            </button>
            <button
              onClick={() => setChartMode('scatter')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                chartMode === 'scatter' ? 'bg-rose-500 text-white shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Correlation
            </button>
          </div>
        </div>
      </div>

      {/* Main Chart Container */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-4">
        {/* Chart Legend & Context */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs border-b border-stone-100 pb-3">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs bg-rose-500 inline-block" />
              <span className="text-stone-700 font-medium">Daily Steps (Left Axis)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-sky-500 inline-block rounded-full" />
              <span className="text-stone-700 font-medium">Sleep Hours (Right Axis)</span>
            </div>
            {showBenchmark && (
              <>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-rose-300 inline-block" />
                  <span className="text-stone-400">10k Steps Target</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-sky-300 inline-block" />
                  <span className="text-stone-400">7.5h Sleep Standard</span>
                </div>
              </>
            )}
          </div>

          <span className="text-stone-400 text-[11px] italic">
            Click any day bar to view dedicated strategic insight
          </span>
        </div>

        {/* Dynamic Chart Display */}
        <div className="w-full h-80 sm:h-96">
          <ResponsiveContainer width="100%" height="100%">
            {chartMode === 'composed' ? (
              <ComposedChart 
                data={filteredData}
                margin={{ top: 15, right: 10, left: -10, bottom: 0 }}
                onClick={(e: any) => {
                  if (e && e.activePayload && e.activePayload.length) {
                    setSelectedDay(e.activePayload[0].payload.day);
                  }
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" vertical={false} />
                <XAxis dataKey="dayShort" tick={{ fontSize: 12, fill: '#78716c' }} tickMargin={8} />
                <YAxis 
                  yAxisId="left" 
                  orientation="left" 
                  domain={[0, 9000]} 
                  tick={{ fontSize: 11, fill: '#78716c' }}
                  tickFormatter={(val) => `${val / 1000}k`}
                />
                <YAxis 
                  yAxisId="right" 
                  orientation="right" 
                  domain={[0, 8]} 
                  tick={{ fontSize: 11, fill: '#0284c7' }}
                  tickFormatter={(val) => `${val}h`}
                />
                <Tooltip content={<CustomComposedTooltip />} />
                <ReferenceLine yAxisId="left" y={6547} stroke="#f43f5e" strokeDasharray="4 4" label={{ value: 'Avg Steps (6,547)', position: 'left', fill: '#f43f5e', fontSize: 10 }} />
                <ReferenceLine yAxisId="right" y={5.5} stroke="#0284c7" strokeDasharray="4 4" label={{ value: 'Avg Sleep (5.5h)', position: 'right', fill: '#0284c7', fontSize: 10 }} />
                {showBenchmark && (
                  <>
                    <ReferenceLine yAxisId="left" y={10000} stroke="#10b981" strokeDasharray="2 2" />
                    <ReferenceLine yAxisId="right" y={7.5} stroke="#3b82f6" strokeDasharray="2 2" />
                  </>
                )}
                <Bar 
                  yAxisId="left" 
                  dataKey="steps" 
                  fill="#f43f5e" 
                  radius={[6, 6, 0, 0]} 
                  barSize={32}
                />
                <Line 
                  yAxisId="right" 
                  type="monotone" 
                  dataKey="sleepHours" 
                  stroke="#0284c7" 
                  strokeWidth={3}
                  dot={{ r: 5, fill: '#0284c7', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 8, fill: '#0369a1' }}
                />
              </ComposedChart>
            ) : chartMode === 'radar' ? (
              <RadarChart data={radarData} outerRadius="70%">
                <PolarGrid stroke="#e7e5e4" />
                <PolarAngleAxis dataKey="day" tick={{ fill: '#44403c', fontSize: 12, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10, fill: '#a8a29e' }} />
                <Radar name="Step Score (% of 10k target)" dataKey="stepsScore" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.4} />
                <Radar name="Sleep Score (% of 8h standard)" dataKey="sleepScore" stroke="#0284c7" fill="#0284c7" fillOpacity={0.3} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Tooltip 
                  formatter={(val: any, name: any, item: any) => [
                    `${val}% score (${name.includes('Step') ? `${item.payload.actualSteps} steps` : `${item.payload.actualSleep} hrs`})`,
                    name
                  ]}
                />
              </RadarChart>
            ) : (
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" />
                <XAxis 
                  type="number" 
                  dataKey="steps" 
                  name="Steps" 
                  domain={[4000, 8500]} 
                  unit=" steps" 
                  tick={{ fontSize: 11, fill: '#78716c' }}
                  label={{ value: 'Daily Steps', position: 'bottom', offset: 0, fill: '#78716c', fontSize: 12 }}
                />
                <YAxis 
                  type="number" 
                  dataKey="sleepHours" 
                  name="Sleep" 
                  domain={[4.5, 7.0]} 
                  unit="h" 
                  tick={{ fontSize: 11, fill: '#78716c' }}
                  label={{ value: 'Sleep (Hours)', angle: -90, position: 'left', fill: '#78716c', fontSize: 12 }}
                />
                <ZAxis type="category" dataKey="day" name="Day" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter name="Days" data={scatterData} fill="#f43f5e">
                  {scatterData.map((entry, index) => (
                    <circle 
                      key={`scatter-${index}`} 
                      cx="0" 
                      cy="0" 
                      r={entry.isWeekend ? 8 : 6} 
                      fill={entry.isWeekend ? '#d97706' : '#f43f5e'} 
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Day Selector Chips */}
        <div className="pt-2">
          <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
            <span className="font-semibold text-stone-700">Explore Day Insights:</span>
            <span>Inspecting: <strong className="text-stone-900">{activeDayPoint.day}</strong></span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {WEEKDAY_DATA.map((day) => {
              const isSelected = selectedDay === day.day;
              return (
                <button
                  key={day.day}
                  onClick={() => setSelectedDay(day.day)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-rose-500 bg-rose-50/50 shadow-xs ring-1 ring-rose-400'
                      : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-stone-900">{day.dayShort}</span>
                    <span className={`text-[10px] font-semibold px-1 rounded ${
                      day.stepVarianceFromAvg >= 0 ? 'text-emerald-700 bg-emerald-50' : 'text-rose-700 bg-rose-50'
                    }`}>
                      {day.stepVarianceFromAvg >= 0 ? `+${day.stepVarianceFromAvg}%` : `${day.stepVarianceFromAvg}%`}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-stone-600 font-semibold">
                    {formatNumber(day.steps)} <span className="text-[10px] font-normal text-stone-400">steps</span>
                  </div>
                  <div className="text-[11px] text-sky-600 flex items-center gap-1 font-medium">
                    <Moon className="w-2.5 h-2.5" />
                    <span>{day.sleepHours}h</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Deep-Dive Day Analysis & Behavioral Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Active Selected Day Card */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-rose-600 uppercase tracking-wider">
              {activeDayPoint.day} Analysis
            </span>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              activeDayPoint.isWeekend ? 'bg-amber-100 text-amber-800' : 'bg-stone-100 text-stone-700'
            }`}>
              {activeDayPoint.isWeekend ? 'Weekend Pattern' : 'Weekday Routine'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="bg-stone-50 p-3 rounded-xl">
              <span className="text-[11px] text-stone-500 font-medium block">Daily Steps</span>
              <span className="text-xl font-extrabold text-stone-900">{formatNumber(activeDayPoint.steps)}</span>
              <span className={`text-[10px] font-semibold block mt-0.5 ${
                activeDayPoint.stepVarianceFromAvg >= 0 ? 'text-emerald-600' : 'text-rose-600'
              }`}>
                {activeDayPoint.stepVarianceFromAvg >= 0 ? `+${activeDayPoint.stepVarianceFromAvg}% vs avg` : `${activeDayPoint.stepVarianceFromAvg}% vs avg`}
              </span>
            </div>

            <div className="bg-sky-50/60 p-3 rounded-xl">
              <span className="text-[11px] text-sky-700 font-medium block">Sleep Duration</span>
              <span className="text-xl font-extrabold text-sky-900">{activeDayPoint.sleepHours} hrs</span>
              <span className="text-[10px] text-sky-700 font-semibold block mt-0.5">
                {activeDayPoint.sleepVarianceFromAvg >= 0 ? `+${activeDayPoint.sleepVarianceFromAvg}h vs avg` : `${activeDayPoint.sleepVarianceFromAvg}h vs avg`}
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-stone-100 text-xs">
            <span className="font-semibold text-stone-800 block mb-1">Bellabeat Opportunity:</span>
            <p className="text-stone-600 leading-relaxed bg-stone-50 p-2.5 rounded-lg border border-stone-200/60">
              {activeDayPoint.marketingOpportunity}
            </p>
          </div>
        </div>

        {/* The Tuesday Anomaly */}
        <div className="bg-gradient-to-br from-amber-50/80 via-white to-white p-5 rounded-2xl border border-amber-200 shadow-2xs space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                Critical Slump Alert
              </span>
              <span className="text-[10px] bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded font-bold">
                -31% vs Monday
              </span>
            </div>
            <h4 className="text-base font-bold text-stone-900 mt-2">
              The "Tuesday Drop-off" (4,915 Steps)
            </h4>
            <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
              Tuesday is the only day falling beneath the 5,000-step baseline. After Monday’s high motivation (7,119 steps), users experience early-week fatigue and reduced movement.
            </p>
          </div>
          <div className="bg-amber-100/70 p-2.5 rounded-xl border border-amber-200/80 text-xs text-amber-900">
            <strong>Marketing Strategy:</strong> Launch a targeted "Tuesday Turnaround" push notification with short 10-minute micro-workouts.
          </div>
        </div>

        {/* Sunday Sleep Catch-up */}
        <div className="bg-gradient-to-br from-sky-50/80 via-white to-white p-5 rounded-2xl border border-sky-200 shadow-2xs space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-sky-800 uppercase tracking-wider flex items-center gap-1">
                <Moon className="w-3.5 h-3.5 text-sky-600" />
                Recovery Window
              </span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">
                +0.8h above avg
              </span>
            </div>
            <h4 className="text-base font-bold text-stone-900 mt-2">
              Sunday Sleep Surge (6.3 Hours)
            </h4>
            <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
              Sunday exhibits the longest sleep duration of the week (6.3 hrs), showing that users use Sunday to catch up after Saturday's 5.0h sleep deficit.
            </p>
          </div>
          <div className="bg-sky-100/70 p-2.5 rounded-xl border border-sky-200/80 text-xs text-sky-900">
            <strong>Marketing Strategy:</strong> Promote Sunday Evening Guided Meditation & Bedtime Wind-down routines to preserve sleep hygiene into Monday.
          </div>
        </div>
      </div>
    </div>
  );
};
