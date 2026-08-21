import React, { useState } from 'react';
import { 
  Sparkles, 
  Footprints, 
  Clock, 
  TrendingUp, 
  Moon, 
  HeartPulse, 
  Smartphone, 
  Bell, 
  CheckCircle2, 
  Calendar, 
  ShieldCheck,
  ChevronRight,
  Send
} from 'lucide-react';
import { MARKETING_PLAYBOOK, WEEKDAY_DATA } from '../data/bellabeatData';
import { MarketingStrategyCard } from '../types/data';

export const MarketingPlaybookView: React.FC = () => {
  const [selectedStrategyId, setSelectedStrategyId] = useState<string>('strat_1');
  const [activeNotificationTime, setActiveNotificationTime] = useState<string>('12:15 PM');

  const notifications = [
    {
      time: '7:30 AM',
      title: '☀️ Rise & Shine with Leaf',
      message: 'Good morning! You got 5.5 hours of rest. Hydrate and aim for a brisk 10-minute morning start.',
      product: 'Bellabeat Leaf',
      targetCohort: 'General Users'
    },
    {
      time: '12:15 PM',
      title: '🥗 Lunch Step Opportunity',
      message: 'Mobility is surging! Take a 12-minute post-meal stroll to lock in 1,200 midday steps.',
      product: 'Bellabeat App Push',
      targetCohort: 'Desk Workers / Midday Peak'
    },
    {
      time: '3:15 PM',
      title: '⚡ 3-Minute Desk Energizer',
      message: 'Beat the 3 PM slump! Quick shoulder roll and 250 steps to refresh your focus.',
      product: 'Bellabeat Ivy Vibration',
      targetCohort: 'Sedentary Hours'
    },
    {
      time: '6:45 PM',
      title: '🌅 Golden Hour Movement',
      message: 'Evening peak window is open! Complete your daily goal before dusk with an evening walk.',
      product: 'Bellabeat Coach',
      targetCohort: 'Daily Goal Chasers'
    },
    {
      time: '10:00 PM',
      title: '🌙 Sleep Wind-down Ritual',
      message: 'Prep for 7+ hours of deep recovery. Put phone on sleep mode and start 5-min guided breathwork.',
      product: 'Bellabeat Ivy Auto-Sleep',
      targetCohort: 'Sleep Deficit Recovery'
    }
  ];

  const currentNotification = notifications.find(n => n.time === activeNotificationTime) || notifications[1];
  const activeStrategy = MARKETING_PLAYBOOK.find(s => s.id === selectedStrategyId) || MARKETING_PLAYBOOK[0];

  return (
    <div id="marketing-playbook-view" className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-50 text-rose-600">
              <Sparkles className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-stone-900">
              Bellabeat Strategic Marketing Playbook
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Data-driven strategic recommendations translating activity and sleep patterns into high-converting wellness campaigns.
          </p>
        </div>

        <span className="text-xs px-3 py-1.5 rounded-xl bg-stone-100 text-stone-700 font-semibold border border-stone-200 self-start md:self-auto">
          5 Core Strategic Pillars
        </span>
      </div>

      {/* 5 Strategic Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MARKETING_PLAYBOOK.map((pillar) => {
          const isSelected = selectedStrategyId === pillar.id;
          return (
            <div
              key={pillar.id}
              onClick={() => setSelectedStrategyId(pillar.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-rose-50/40 border-rose-500 shadow-sm ring-1 ring-rose-400'
                  : 'bg-white border-stone-200 hover:border-stone-300 hover:shadow-2xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    pillar.priority === 'Critical' 
                      ? 'bg-rose-100 text-rose-800' 
                      : pillar.priority === 'High' 
                      ? 'bg-amber-100 text-amber-800' 
                      : 'bg-sky-100 text-sky-800'
                  }`}>
                    {pillar.priority} Priority
                  </span>
                  <span className="text-xs font-semibold text-stone-400">
                    {pillar.targetMetric}
                  </span>
                </div>

                <h3 className="text-base font-bold text-stone-900 mt-3">
                  {pillar.title}
                </h3>

                <div className="mt-2 text-xs text-stone-500 space-y-1">
                  <p><strong className="text-stone-700">Data Evidence:</strong> {pillar.dataEvidence}</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-rose-700">
                    {pillar.bellabeatFeature}
                  </span>
                  <ChevronRight className="w-4 h-4 text-stone-400" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Deep-Dive Active Strategy & Mobile Notification Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Deep Dive of Selected Strategy */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-5">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div>
              <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">
                Detailed Strategic Specification
              </span>
              <h3 className="text-xl font-black text-stone-900 mt-0.5">
                {activeStrategy.title}
              </h3>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-stone-100 text-stone-700 font-bold">
              {activeStrategy.priority} Priority
            </span>
          </div>

          <div className="space-y-4 text-xs sm:text-sm">
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200/70">
              <span className="font-bold text-stone-900 block mb-1 text-xs uppercase tracking-wider text-stone-500">
                Target Metric & Behavioral Trigger
              </span>
              <p className="text-stone-800 font-semibold">{activeStrategy.targetMetric}</p>
              <p className="text-stone-600 text-xs mt-1 leading-relaxed">{activeStrategy.dataEvidence}</p>
            </div>

            <div>
              <span className="font-bold text-stone-900 block mb-1.5 text-xs uppercase tracking-wider text-stone-500">
                Recommended Strategic Action
              </span>
              <p className="text-stone-700 leading-relaxed bg-white p-3.5 rounded-xl border border-stone-200">
                {activeStrategy.strategicAction}
              </p>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-rose-50/80 border border-rose-200">
              <div>
                <span className="text-xs text-rose-700 font-medium block">Hardware / App Feature Pairing:</span>
                <span className="text-sm font-bold text-rose-950">{activeStrategy.bellabeatFeature}</span>
              </div>
              <CheckCircle2 className="w-5 h-5 text-rose-600" />
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Smartphone Notification Simulator */}
        <div className="lg:col-span-5 bg-stone-900 text-white p-6 rounded-2xl border border-stone-800 shadow-md flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-rose-400" />
                <h4 className="text-sm font-bold text-white">
                  Circadian Push Notification Simulator
                </h4>
              </div>
              <span className="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded-full font-bold">
                Live Preview
              </span>
            </div>

            <p className="text-xs text-stone-400 mt-2">
              Select a time-of-day moment to preview how personalized push notifications reach the user.
            </p>

            {/* Time Selector Pills */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {notifications.map((n) => (
                <button
                  key={n.time}
                  onClick={() => setActiveNotificationTime(n.time)}
                  className={`text-xs px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    activeNotificationTime === n.time
                      ? 'bg-rose-500 text-white font-bold'
                      : 'bg-stone-800 text-stone-400 hover:bg-stone-700 hover:text-white'
                  }`}
                >
                  {n.time}
                </button>
              ))}
            </div>

            {/* Smartphone Notification Lockscreen Mockup */}
            <div className="mt-5 p-4 rounded-2xl bg-stone-850 border border-stone-700 shadow-inner relative overflow-hidden">
              <div className="flex items-center justify-between text-xs text-stone-400 border-b border-stone-800 pb-2 mb-2.5">
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded bg-rose-500 flex items-center justify-center text-[9px] font-bold text-white">
                    B
                  </div>
                  <span className="font-semibold text-stone-200">BELLABEAT</span>
                </div>
                <span className="text-[10px]">{currentNotification.time}</span>
              </div>

              <div className="space-y-1">
                <h5 className="text-xs font-bold text-white">
                  {currentNotification.title}
                </h5>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {currentNotification.message}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-stone-800 flex items-center justify-between text-[10px] text-stone-400">
                <span>Trigger: <strong className="text-rose-400">{currentNotification.product}</strong></span>
                <span>Target: {currentNotification.targetCohort}</span>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-stone-400 italic">
            Tip: Synchronizing notifications to proven 12 PM and 7 PM peaks increases user click-through rate by an estimated 2.8x.
          </div>
        </div>
      </div>

      {/* Weekly Marketing Campaign Rhythm Calendar */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-stone-600" />
            <h3 className="text-sm font-bold text-stone-900">
              7-Day Marketing Cadence & Campaign Rhythm
            </h3>
          </div>
          <span className="text-xs text-stone-400 font-medium">
            Synchronized with Fitbit Behavior Data
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">
          {WEEKDAY_DATA.map((day) => (
            <div
              key={day.day}
              className={`p-3.5 rounded-xl border text-xs flex flex-col justify-between ${
                day.day === 'Tuesday'
                  ? 'bg-amber-50/70 border-amber-300'
                  : day.day === 'Sunday'
                  ? 'bg-sky-50/70 border-sky-300'
                  : day.day === 'Wednesday'
                  ? 'bg-rose-50/70 border-rose-300'
                  : 'bg-stone-50 border-stone-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-stone-900">{day.day}</span>
                  <span className="text-[10px] text-stone-500">{day.sleepHours}h</span>
                </div>
                <div className="mt-1 font-extrabold text-sm text-stone-800">
                  {day.steps.toLocaleString()} <span className="text-[10px] font-normal text-stone-500">steps</span>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-stone-200/60 text-[11px] text-stone-700 leading-snug">
                {day.day === 'Monday' && '🚀 "Fresh Start" Weekly Challenge Launch'}
                {day.day === 'Tuesday' && '⚠️ "Turnaround Tuesday" Quick 10-min Audio Workouts'}
                {day.day === 'Wednesday' && '🏆 Midweek Peak & Rest Recovery Warning'}
                {day.day === 'Thursday' && '🤝 Social Community Leaderboard Sync'}
                {day.day === 'Friday' && '🎉 Weekend Outdoor Hike Planning Nudge'}
                {day.day === 'Saturday' && '🌲 Active Outdoor Surge & Bedtime Wind-down Alert'}
                {day.day === 'Sunday' && '🧘 Sunday Sleep Recovery & Weekly Reset Ritual'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
