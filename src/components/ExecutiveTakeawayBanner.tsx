import React, { useState } from 'react';
import { Lightbulb, ChevronRight, ChevronDown, Sparkles, TrendingUp, Moon, Footprints } from 'lucide-react';
import { EXECUTIVE_SUMMARY_TEXT } from '../data/bellabeatData';
import { ViewMode } from '../types/data';

interface ExecutiveTakeawayBannerProps {
  onNavigate: (view: ViewMode) => void;
}

export const ExecutiveTakeawayBanner: React.FC<ExecutiveTakeawayBannerProps> = ({ onNavigate }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="executive-takeaway-banner" className="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 rounded-2xl text-white p-5 sm:p-6 shadow-md border border-stone-800 relative overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-8 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <Lightbulb className="w-4 h-4" />
            </span>
            <span className="text-xs font-semibold tracking-wide uppercase text-rose-400">
              Executive Takeaway & Strategic Synthesis
            </span>
          </div>

          <p className="text-sm sm:text-base text-stone-200 leading-relaxed font-normal">
            {EXECUTIVE_SUMMARY_TEXT}
          </p>

          {isExpanded && (
            <div className="pt-3 mt-3 border-t border-stone-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-stone-300">
              <div className="bg-stone-800/50 p-3 rounded-xl border border-stone-700/50 flex items-start gap-2.5">
                <Footprints className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Movement Deficit</span>
                  43.1% of days stay below 5k steps. Introduce beginner micro-goals rather than intimidating 10k demands.
                </div>
              </div>
              <div className="bg-stone-800/50 p-3 rounded-xl border border-stone-700/50 flex items-start gap-2.5">
                <TrendingUp className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Circadian Peaks</span>
                  Activity surges at 12 PM (521 steps) and 7 PM (529 steps). Synchronize Bellabeat push notifications to these moments.
                </div>
              </div>
              <div className="bg-stone-800/50 p-3 rounded-xl border border-stone-700/50 flex items-start gap-2.5">
                <Moon className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Sleep Opportunity</span>
                  Users sleep only 5.5h avg with 34.3% untracked. Bellabeat Ivy auto-sleep detection unlocks immediate retention value.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 shrink-0 w-full lg:w-auto pt-2 lg:pt-0 justify-between lg:justify-end border-t lg:border-t-0 border-stone-800">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs text-stone-400 hover:text-stone-200 py-1.5 px-2.5 rounded-lg hover:bg-stone-800/60 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span>{isExpanded ? 'Less Context' : '3 Key Drivers'}</span>
            {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>

          <button
            id="view-playbook-cta"
            onClick={() => onNavigate('marketing')}
            className="bg-rose-500 hover:bg-rose-600 active:scale-98 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open Marketing Playbook</span>
          </button>
        </div>
      </div>
    </section>
  );
};
