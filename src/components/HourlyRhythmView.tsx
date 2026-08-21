import React, { useState, useMemo } from 'react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  ReferenceLine
} from 'recharts';
import { Clock, TrendingUp, Sun, Moon, Sparkles, Filter, Info, Flame, AlertCircle } from 'lucide-react';
import { HOURLY_DATA } from '../data/bellabeatData';
import { formatNumber } from '../utils/formatters';
import { ChartType, FilterTimeOfDay, HourlyDataPoint } from '../types/data';

interface HourlyRhythmViewProps {
  showBenchmark: boolean;
}

export const HourlyRhythmView: React.FC<HourlyRhythmViewProps> = ({ showBenchmark }) => {
  const [chartType, setChartType] = useState<ChartType>('area');
  const [timeFilter, setTimeFilter] = useState<FilterTimeOfDay>('all');
  const [selectedHour, setSelectedHour] = useState<number | null>(19); // default to 7pm peak

  const filteredData = useMemo(() => {
    if (timeFilter === 'all') return HOURLY_DATA;
    if (timeFilter === 'morning') return HOURLY_DATA.filter(d => d.hour >= 5 && d.hour < 12);
    if (timeFilter === 'afternoon') return HOURLY_DATA.filter(d => d.hour >= 12 && d.hour < 17);
    if (timeFilter === 'evening') return HOURLY_DATA.filter(d => d.hour >= 17 && d.hour < 21);
    if (timeFilter === 'night') return HOURLY_DATA.filter(d => d.hour >= 21 || d.hour < 5);
    return HOURLY_DATA;
  }, [timeFilter]);

  const activeHourPoint = useMemo(() => {
    if (selectedHour === null) return HOURLY_DATA[19];
    return HOURLY_DATA.find(d => d.hour === selectedHour) || HOURLY_DATA[19];
  }, [selectedHour]);

  // Statistics
  const peakHour = useMemo(() => {
    return [...HOURLY_DATA].sort((a, b) => b.steps - a.steps)[0];
  }, []);

  const lowestHour = useMemo(() => {
    return [...HOURLY_DATA].sort((a, b) => a.steps - b.steps)[0];
  }, []);

  const averageHourlySteps = useMemo(() => {
    const total = HOURLY_DATA.reduce((acc, curr) => acc + curr.steps, 0);
    return Math.round(total / HOURLY_DATA.length);
  }, []);

  // Custom Recharts Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data: HourlyDataPoint = payload[0].payload;
      return (
        <div className="bg-stone-900 text-white p-3 rounded-xl shadow-xl border border-stone-700 text-xs max-w-xs z-50">
          <div className="flex items-center justify-between border-b border-stone-800 pb-1.5 mb-2">
            <span className="font-bold text-rose-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {data.timeLabel} ({data.hour}:00)
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-800 text-stone-300 font-medium">
              {data.timeOfDay}
            </span>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between items-center text-sm">
              <span className="text-stone-300 font-medium">Average Steps:</span>
              <span className="font-extrabold text-white">{formatNumber(data.steps)}</span>
            </div>
            <div className="flex justify-between items-center text-stone-400 text-[11px]">
              <span>% of Daily Movement:</span>
              <span className="font-semibold text-rose-300">{data.percentageOfDailyTotal}%</span>
            </div>
            {data.isPeak && (
              <div className="mt-2 pt-1.5 border-t border-stone-800 flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                <Flame className="w-3 h-3" />
                <span>Major Activity Peak Window</span>
              </div>
            )}
            <div className="mt-1 text-[11px] text-stone-400 italic">
              Strategy: {data.marketingRecommendation}
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div id="hourly-rhythm-view" className="space-y-6">
      {/* Top Controls & Insight Header */}
      <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-50 text-rose-600">
              <Clock className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-stone-900">
              24-Hour Circadian Activity Rhythm
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Granular hour-by-hour step distribution reveals pronounced midday (12:00 PM) and evening (7:00 PM) mobility surges.
          </p>
        </div>

        {/* Filter & View Mode Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Time of Day Segment */}
          <div className="flex items-center bg-stone-100 p-1 rounded-xl text-xs font-medium">
            <button
              onClick={() => setTimeFilter('all')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                timeFilter === 'all' ? 'bg-white text-stone-900 shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All 24h
            </button>
            <button
              onClick={() => setTimeFilter('morning')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                timeFilter === 'morning' ? 'bg-white text-stone-900 shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Morning
            </button>
            <button
              onClick={() => setTimeFilter('afternoon')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                timeFilter === 'afternoon' ? 'bg-white text-stone-900 shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Afternoon
            </button>
            <button
              onClick={() => setTimeFilter('evening')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                timeFilter === 'evening' ? 'bg-white text-stone-900 shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Evening
            </button>
            <button
              onClick={() => setTimeFilter('night')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                timeFilter === 'night' ? 'bg-white text-stone-900 shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Night
            </button>
          </div>

          {/* Chart Type Toggle */}
          <div className="flex items-center bg-stone-100 p-1 rounded-xl text-xs font-medium">
            <button
              onClick={() => setChartType('area')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                chartType === 'area' ? 'bg-rose-500 text-white shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Area
            </button>
            <button
              onClick={() => setChartType('bar')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                chartType === 'bar' ? 'bg-rose-500 text-white shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Bar
            </button>
            <button
              onClick={() => setChartType('line')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                chartType === 'line' ? 'bg-rose-500 text-white shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Line
            </button>
          </div>
        </div>
      </div>

      {/* Main Chart Card */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-4">
        {/* Chart Header Highlights */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs border-b border-stone-100 pb-3">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
              <span className="text-stone-600 font-medium">Hourly Steps</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-stone-400 inline-block" />
              <span className="text-stone-500">24h Average ({averageHourlySteps} steps/hr)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs bg-rose-100 border border-rose-300 inline-block" />
              <span className="text-rose-700 font-medium">Peak Window (500+ steps)</span>
            </div>
          </div>

          <div className="text-stone-500 text-[11px] italic">
            Click on any hour bar or marker to inspect marketing strategy
          </div>
        </div>

        {/* Interactive Chart Canvas */}
        <div className="w-full h-72 sm:h-80 lg:h-96">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'area' ? (
              <AreaChart 
                data={filteredData} 
                margin={{ top: 15, right: 10, left: -20, bottom: 0 }}
                onClick={(e: any) => {
                  if (e && e.activePayload && e.activePayload.length) {
                    setSelectedHour(e.activePayload[0].payload.hour);
                  }
                }}
              >
                <defs>
                  <linearGradient id="hourlyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" vertical={false} />
                <XAxis 
                  dataKey="timeLabel" 
                  tick={{ fontSize: 11, fill: '#78716c' }}
                  tickMargin={8}
                />
                <YAxis 
                  tick={{ fontSize: 11, fill: '#78716c' }}
                  domain={[0, 600]}
                />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine 
                  y={averageHourlySteps} 
                  stroke="#a8a29e" 
                  strokeDasharray="4 4" 
                  label={{ value: `Avg (${averageHourlySteps})`, position: 'right', fill: '#78716c', fontSize: 10 }} 
                />
                <ReferenceLine 
                  x="12:00 PM" 
                  stroke="#fb7185" 
                  strokeDasharray="2 2" 
                  label={{ value: 'Lunch Surge', position: 'top', fill: '#e11d48', fontSize: 10 }} 
                />
                <ReferenceLine 
                  x="7:00 PM" 
                  stroke="#e11d48" 
                  strokeDasharray="2 2" 
                  label={{ value: 'Day High Peak', position: 'top', fill: '#be123c', fontSize: 10 }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="steps" 
                  stroke="#e11d48" 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#hourlyGradient)" 
                  activeDot={{ r: 7, fill: '#be123c', stroke: '#fff', strokeWidth: 2 }}
                />
              </AreaChart>
            ) : chartType === 'bar' ? (
              <BarChart 
                data={filteredData}
                margin={{ top: 15, right: 10, left: -20, bottom: 0 }}
                onClick={(e: any) => {
                  if (e && e.activePayload && e.activePayload.length) {
                    setSelectedHour(e.activePayload[0].payload.hour);
                  }
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" vertical={false} />
                <XAxis dataKey="timeLabel" tick={{ fontSize: 11, fill: '#78716c' }} tickMargin={8} />
                <YAxis tick={{ fontSize: 11, fill: '#78716c' }} domain={[0, 600]} />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine y={averageHourlySteps} stroke="#a8a29e" strokeDasharray="4 4" />
                <Bar 
                  dataKey="steps" 
                  fill="#f43f5e" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            ) : (
              <LineChart 
                data={filteredData}
                margin={{ top: 15, right: 10, left: -20, bottom: 0 }}
                onClick={(e: any) => {
                  if (e && e.activePayload && e.activePayload.length) {
                    setSelectedHour(e.activePayload[0].payload.hour);
                  }
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" vertical={false} />
                <XAxis dataKey="timeLabel" tick={{ fontSize: 11, fill: '#78716c' }} tickMargin={8} />
                <YAxis tick={{ fontSize: 11, fill: '#78716c' }} domain={[0, 600]} />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine y={averageHourlySteps} stroke="#a8a29e" strokeDasharray="4 4" />
                <Line 
                  type="monotone" 
                  dataKey="steps" 
                  stroke="#e11d48" 
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: '#e11d48' }}
                  activeDot={{ r: 7, fill: '#be123c', stroke: '#fff', strokeWidth: 2 }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Quick Hour Scrubber / Selector */}
        <div className="pt-2">
          <div className="flex items-center justify-between text-xs text-stone-500 mb-1.5">
            <span className="font-semibold text-stone-700">Quick Hour Selector:</span>
            <span>Selected: <strong className="text-rose-600">{activeHourPoint.timeLabel}</strong> ({activeHourPoint.steps} steps)</span>
          </div>
          <div className="grid grid-cols-6 sm:grid-cols-12 gap-1">
            {HOURLY_DATA.map((item) => {
              const isSelected = selectedHour === item.hour;
              const isTopPeak = item.steps >= 500;
              return (
                <button
                  key={item.hour}
                  onClick={() => setSelectedHour(item.hour)}
                  className={`py-1.5 px-1 text-[11px] rounded-lg text-center font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-stone-900 text-white shadow-xs ring-2 ring-rose-400'
                      : isTopPeak
                      ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                      : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                  }`}
                  title={`${item.timeLabel}: ${item.steps} steps`}
                >
                  <span className="block text-[9px] text-stone-400">{item.hour}:00</span>
                  <span className="font-bold">{item.steps}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Deep-Dive Analysis for Selected Hour & Time-of-Day Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Selected Hour Card */}
        <div className="bg-gradient-to-br from-rose-50 via-white to-stone-50 p-5 rounded-2xl border border-rose-200/80 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-rose-700 uppercase tracking-wider">
              Selected Time Block
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">
              {activeHourPoint.timeOfDay}
            </span>
          </div>

          <div className="flex items-baseline justify-between">
            <div>
              <h3 className="text-2xl font-black text-stone-900">
                {activeHourPoint.timeLabel}
              </h3>
              <p className="text-xs text-stone-500 mt-0.5">
                Hour {activeHourPoint.hour}:00 of 24
              </p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-extrabold text-rose-600">
                {formatNumber(activeHourPoint.steps)}
              </span>
              <span className="block text-[11px] text-stone-500 font-medium">
                {activeHourPoint.percentageOfDailyTotal}% of daily steps
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-rose-100/80 text-xs space-y-2">
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-stone-800 block">Bellabeat Marketing Trigger:</span>
                <p className="text-stone-600 leading-relaxed">
                  {activeHourPoint.marketingRecommendation}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Midday Peak Snapshot */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-md bg-amber-50 text-amber-600">
                <Sun className="w-4 h-4" />
              </span>
              <h4 className="text-sm font-bold text-stone-900">Lunch Mobility Surge (12:00 PM)</h4>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-stone-900">521</span>
              <span className="text-xs text-stone-500 font-medium">steps / hr (1st Peak)</span>
            </div>
            <p className="text-xs text-stone-600 mt-2 leading-relaxed">
              Users naturally leave desks during the noon lunch hour. This provides a prime receptive window for Bellabeat Leaf vibration alerts encouraging a 10-minute post-meal walk.
            </p>
          </div>
          <div className="text-[11px] text-amber-700 bg-amber-50 px-2.5 py-1.5 rounded-lg border border-amber-200">
            <strong>Key Insight:</strong> 12:00 PM is 34% higher than the 3:00 PM afternoon slump (390 steps).
          </div>
        </div>

        {/* Evening Peak Snapshot */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1 rounded-md bg-rose-50 text-rose-600">
                <Flame className="w-4 h-4" />
              </span>
              <h4 className="text-sm font-bold text-stone-900">Day Peak Window (7:00 PM)</h4>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-rose-600">529</span>
              <span className="text-xs text-stone-500 font-medium">steps / hr (Highest Peak)</span>
            </div>
            <p className="text-xs text-stone-600 mt-2 leading-relaxed">
              Evening hours (5:00 PM - 8:00 PM) generate over 2,000 steps (~30% of total daily movement). Prime marketing timing for gym routines and evening wellness content.
            </p>
          </div>
          <div className="text-[11px] text-rose-700 bg-rose-50 px-2.5 py-1.5 rounded-lg border border-rose-200">
            <strong>Action:</strong> Promote evening stress-relief workouts inside the Bellabeat app at 6:45 PM.
          </div>
        </div>
      </div>
    </div>
  );
};
