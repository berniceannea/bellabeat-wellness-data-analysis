import React, { useState } from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid 
} from 'recharts';
import { PieChart as PieIcon, Users, Target, CheckCircle, ShieldAlert, Award, ArrowRight, Sparkles } from 'lucide-react';
import { ACTIVITY_LEVELS } from '../data/bellabeatData';
import { formatPercent } from '../utils/formatters';
import { ActivityLevelTier } from '../types/data';

interface ActivityTiersViewProps {
  onSelectTier?: (tier: string) => void;
}

export const ActivityTiersView: React.FC<ActivityTiersViewProps> = () => {
  const [selectedTierId, setSelectedTierId] = useState<string>('under_5k');
  const [viewType, setViewType] = useState<'donut' | 'bars'>('donut');

  const activeTier = ACTIVITY_LEVELS.find(t => t.id === selectedTierId) || ACTIVITY_LEVELS[0];

  // Custom tooltip
  const CustomPieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data: ActivityLevelTier = payload[0].payload;
      return (
        <div className="bg-stone-900 text-white p-3 rounded-xl shadow-xl border border-stone-700 text-xs max-w-xs z-50">
          <div className="flex items-center justify-between gap-2 border-b border-stone-800 pb-1 mb-1.5">
            <span className="font-bold text-white flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: data.color }} />
              {data.label}
            </span>
            <span className="font-extrabold text-amber-400">{data.share}%</span>
          </div>
          <p className="text-stone-300 text-[11px] leading-relaxed">
            {data.description}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div id="activity-tiers-view" className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-50 text-amber-600">
              <PieIcon className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-stone-900">
              User Activity Segmentation & Cohort Profiling
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Analyzing the distribution of recorded daily step volumes across user behavior tiers.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center bg-stone-100 p-1 rounded-xl text-xs font-medium self-start md:self-auto">
          <button
            onClick={() => setViewType('donut')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              viewType === 'donut' ? 'bg-white text-stone-900 shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Donut Share
          </button>
          <button
            onClick={() => setViewType('bars')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              viewType === 'bars' ? 'bg-white text-stone-900 shadow-xs font-semibold' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Tier Bars
          </button>
        </div>
      </div>

      {/* Main Chart + Segment Deep Dive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Chart Area */}
        <div className="lg:col-span-6 bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="text-sm font-bold text-stone-900">
                Share of Recorded Days by Step Tier
              </h3>
              <span className="text-xs text-stone-400 font-medium">
                100% of Tracked Days
              </span>
            </div>

            {/* Chart */}
            <div className="w-full h-64 sm:h-72 mt-2">
              <ResponsiveContainer width="100%" height="100%">
                {viewType === 'donut' ? (
                  <PieChart>
                    <Pie
                      data={ACTIVITY_LEVELS}
                      dataKey="share"
                      nameKey="label"
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={95}
                      paddingAngle={3}
                      onClick={(data: any) => setSelectedTierId(data?.id || data?.payload?.id || 'under_5k')}
                      cursor="pointer"
                    >
                      {ACTIVITY_LEVELS.map((entry) => (
                        <Cell 
                          key={entry.id} 
                          fill={entry.color} 
                          stroke={selectedTierId === entry.id ? '#1c1917' : '#fff'}
                          strokeWidth={selectedTierId === entry.id ? 2.5 : 1}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomPieTooltip />} />
                  </PieChart>
                ) : (
                  <BarChart data={ACTIVITY_LEVELS} layout="vertical" margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f5f5f4" horizontal={false} />
                    <XAxis type="number" unit="%" domain={[0, 50]} tick={{ fontSize: 11, fill: '#78716c' }} />
                    <YAxis type="category" dataKey="label" tick={{ fontSize: 11, fill: '#44403c' }} width={120} />
                    <Tooltip content={<CustomPieTooltip />} />
                    <Bar 
                      dataKey="share" 
                      radius={[0, 6, 6, 0]}
                      onClick={(entry) => setSelectedTierId(entry.id)}
                    >
                      {ACTIVITY_LEVELS.map((entry) => (
                        <Cell key={`bar-${entry.id}`} fill={entry.color} cursor="pointer" />
                      ))}
                    </Bar>
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          {/* Tier Clickable Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-stone-100">
            {ACTIVITY_LEVELS.map((tier) => {
              const isSelected = selectedTierId === tier.id;
              return (
                <button
                  key={tier.id}
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected 
                      ? 'border-stone-900 bg-stone-50 ring-1 ring-stone-900' 
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: tier.color }} />
                    <span className="text-[11px] font-bold text-stone-900 truncate">{tier.range}</span>
                  </div>
                  <div className="text-base font-extrabold text-stone-900 mt-1">
                    {formatPercent(tier.share)}
                  </div>
                  <span className="text-[10px] text-stone-500 font-medium">
                    {tier.marketingCategory}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Deep-Dive Cohort Strategy Card */}
        <div className="lg:col-span-6 bg-gradient-to-br from-stone-50 via-white to-stone-50 p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: activeTier.color }} />
                Cohort Profile: {activeTier.marketingCategory}
              </span>
              <span className="text-xs font-extrabold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: activeTier.color }}>
                {activeTier.share}% of Total Days
              </span>
            </div>

            <h3 className="text-xl font-bold text-stone-900 mt-3">
              {activeTier.label} ({activeTier.range})
            </h3>
            
            <p className="text-sm text-stone-600 mt-2 leading-relaxed">
              {activeTier.description}
            </p>

            <div className="mt-5 p-4 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-2">
              <div className="flex items-center gap-2 text-rose-700 font-bold text-xs">
                <Sparkles className="w-4 h-4" />
                <span>Tailored Bellabeat Marketing Playbook:</span>
              </div>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                {activeTier.targetCohortAction}
              </p>
            </div>
          </div>

          {/* Strategic Takeaway for this tier */}
          <div className="pt-4 border-t border-stone-200/80 text-xs text-stone-500">
            {activeTier.id === 'under_5k' && (
              <div className="flex items-start gap-2 text-amber-800 bg-amber-50 p-3 rounded-xl border border-amber-200">
                <ShieldAlert className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
                <div>
                  <strong>Bimodal Challenge:</strong> 43.1% of users fail to cross 5k steps. Pitching aggressive fitness programs causes drop-off; promote gentle wellness micro-habits instead.
                </div>
              </div>
            )}
            {activeTier.id === '10k_plus' && (
              <div className="flex items-start gap-2 text-emerald-800 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                <Award className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
                <div>
                  <strong>High Value Power Cohort:</strong> 27.8% are already exceeding 10k steps. Upsell them on Bellabeat Ivy premium recovery analytics and menstrual cycle synergy.
                </div>
              </div>
            )}
            {(activeTier.id === '5k_75k' || activeTier.id === '75k_10k') && (
              <div className="flex items-start gap-2 text-sky-800 bg-sky-50 p-3 rounded-xl border border-sky-200">
                <Target className="w-4 h-4 shrink-0 text-sky-600 mt-0.5" />
                <div>
                  <strong>The Bridge Cohort:</strong> Combining these two tiers represents 29.1% of users. Small nudges (+1,500 steps) can elevate them directly into the 10k+ elite tier.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bimodal Distribution Educational Insight Banner */}
      <div className="bg-stone-900 text-stone-200 p-5 sm:p-6 rounded-2xl border border-stone-800 space-y-3">
        <div className="flex items-center gap-2">
          <span className="p-1 rounded-md bg-rose-500/20 text-rose-400">
            <Users className="w-4 h-4" />
          </span>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">
            Critical Executive Discovery: The Bimodal Activity Split
          </h4>
        </div>
        <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
          The dataset reveals a polarized user base: <strong>43.1%</strong> are highly sedentary (&lt;5k steps), while <strong>27.8%</strong> are highly active (10k+ steps). The middle cohort (5k–10k) represents only <strong>29.1%</strong> combined. A single uniform marketing message will alienate one side or the other. Bellabeat must segment marketing into two distinct funnels: <em>Habit Formation for Beginners</em> and <em>Holistic Performance & Recovery for Athletes</em>.
        </p>
      </div>
    </div>
  );
};
