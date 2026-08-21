import React, { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { 
  Sliders, 
  RotateCcw, 
  Sparkles, 
  TrendingUp, 
  Footprints, 
  Moon, 
  UserCheck, 
  CheckCircle2, 
  Award, 
  ArrowRight,
  Zap,
  Layers
} from 'lucide-react';
import { HEADLINE_METRICS, WEEKDAY_DATA } from '../data/bellabeatData';
import { formatNumber, formatPercent } from '../utils/formatters';

export const ScenarioSimulator: React.FC = () => {
  // Simulator State
  const [sedentaryConversionPct, setSedentaryConversionPct] = useState<number>(15); // % of <5k users converted
  const [tuesdayBoost, setTuesdayBoost] = useState<number>(1200); // steps added to Tuesday
  const [notificationLift, setNotificationLift] = useState<number>(450); // steps added via midday/evening alerts
  const [sleepAdoptionTarget, setSleepAdoptionTarget] = useState<number>(80); // sleep adoption target %
  const [sleepHygieneImprovement, setSleepHygieneImprovement] = useState<number>(0.6); // +0.6 hrs sleep

  // Recalculate Metrics based on simulations
  const simulationResults = useMemo(() => {
    // 1. Sedentary reduction
    const baselineSedentary = HEADLINE_METRICS.daysUnder5kShare; // 43.1%
    const convertedShare = baselineSedentary * (sedentaryConversionPct / 100);
    const newSedentaryShare = Math.max(5, baselineSedentary - convertedShare);

    // 2. Daily step lift from conversion (converted users gain ~2500 steps)
    const conversionStepBonus = Math.round((convertedShare / 100) * 2500);

    // 3. Tuesday lift impact on weekly average (tuesday is 1/7 of week)
    const tuesdayWeeklyBonus = Math.round(tuesdayBoost / 7);

    // Total Projected Steps
    const projectedSteps = Math.round(
      HEADLINE_METRICS.avgDailySteps + conversionStepBonus + tuesdayWeeklyBonus + notificationLift
    );

    // Projected Sleep
    const projectedSleep = Number(
      Math.min(8.0, HEADLINE_METRICS.avgSleepPerLog + sleepHygieneImprovement).toFixed(1)
    );

    // Projected Sleep Adoption
    const projectedSleepAdoption = Math.min(100, Math.max(65.7, sleepAdoptionTarget));

    // Composite Wellness Health Index (0-100)
    // Steps component: 10k is 100%
    const stepScore = (projectedSteps / 10000) * 45;
    // Sleep score: 7.5h is 100%
    const sleepScore = (projectedSleep / 7.5) * 35;
    // Adoption score: 100% is 100%
    const adoptionScore = (projectedSleepAdoption / 100) * 20;
    const healthIndex = Math.min(100, Math.round(stepScore + sleepScore + adoptionScore));

    return {
      projectedSteps,
      stepDelta: projectedSteps - HEADLINE_METRICS.avgDailySteps,
      stepDeltaPct: Number((((projectedSteps - HEADLINE_METRICS.avgDailySteps) / HEADLINE_METRICS.avgDailySteps) * 100).toFixed(1)),
      newSedentaryShare: Number(newSedentaryShare.toFixed(1)),
      sedentaryDelta: Number((newSedentaryShare - baselineSedentary).toFixed(1)),
      projectedSleep,
      sleepDelta: Number((projectedSleep - HEADLINE_METRICS.avgSleepPerLog).toFixed(1)),
      projectedSleepAdoption,
      adoptionDelta: Number((projectedSleepAdoption - HEADLINE_METRICS.sleepLogAdoptionRate).toFixed(1)),
      healthIndex,
    };
  }, [sedentaryConversionPct, tuesdayBoost, notificationLift, sleepAdoptionTarget, sleepHygieneImprovement]);

  // Preset Handlers
  const applyPreset = (type: 'baseline' | 'conservative' | 'tuesday_sleep' | 'aggressive') => {
    if (type === 'baseline') {
      setSedentaryConversionPct(0);
      setTuesdayBoost(0);
      setNotificationLift(0);
      setSleepAdoptionTarget(65.7);
      setSleepHygieneImprovement(0);
    } else if (type === 'conservative') {
      setSedentaryConversionPct(10);
      setTuesdayBoost(800);
      setNotificationLift(300);
      setSleepAdoptionTarget(75);
      setSleepHygieneImprovement(0.4);
    } else if (type === 'tuesday_sleep') {
      setSedentaryConversionPct(20);
      setTuesdayBoost(2200);
      setNotificationLift(400);
      setSleepAdoptionTarget(85);
      setSleepHygieneImprovement(1.0);
    } else if (type === 'aggressive') {
      setSedentaryConversionPct(35);
      setTuesdayBoost(2500);
      setNotificationLift(800);
      setSleepAdoptionTarget(92);
      setSleepHygieneImprovement(1.4);
      // Trigger confetti on ambitious scenario
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div id="scenario-simulator-view" className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-50 text-rose-600">
              <Sliders className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-stone-900">
              Interactive Marketing Intervention & Scenario Modeler
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Simulate the impact of targeted Bellabeat marketing campaigns on daily step volume, habit consistency, and sleep tracking adoption.
          </p>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap items-center gap-1.5 self-start md:self-auto">
          <span className="text-xs text-stone-400 font-medium mr-1">Presets:</span>
          <button
            onClick={() => applyPreset('baseline')}
            className="text-xs px-2.5 py-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700 font-medium transition-colors cursor-pointer"
          >
            Actuals
          </button>
          <button
            onClick={() => applyPreset('conservative')}
            className="text-xs px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-800 font-medium transition-colors cursor-pointer"
          >
            Conservative
          </button>
          <button
            onClick={() => applyPreset('tuesday_sleep')}
            className="text-xs px-2.5 py-1.5 rounded-lg border border-sky-200 bg-sky-50 text-sky-800 font-semibold transition-colors cursor-pointer"
          >
            Tuesday + Sleep
          </button>
          <button
            onClick={() => applyPreset('aggressive')}
            className="text-xs px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-800 font-semibold transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Zap className="w-3 h-3 text-rose-600" />
            Ambitious Push
          </button>
        </div>
      </div>

      {/* Main Grid: Sliders on Left, Projected Outcomes on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Campaign Controls */}
        <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-stone-200 shadow-2xs space-y-6">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h3 className="text-sm font-bold text-stone-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-stone-500" />
              Adjust Marketing Campaign Levers
            </h3>
            <button
              onClick={() => applyPreset('baseline')}
              className="text-xs text-stone-500 hover:text-stone-800 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          {/* Lever 1: Sedentary Cohort Conversion */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label className="font-semibold text-stone-800">
                1. Sedentary Cohort Nudge (&lt;5k to 6.5k Steps)
              </label>
              <span className="font-bold text-rose-600">{sedentaryConversionPct}% converted</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              step="5"
              value={sedentaryConversionPct}
              onChange={(e) => setSedentaryConversionPct(Number(e.target.value))}
              className="w-full accent-rose-500 cursor-pointer"
            />
            <p className="text-[11px] text-stone-400">
              Converts {sedentaryConversionPct}% of the 43.1% sedentary cohort via personalized micro-goals.
            </p>
          </div>

          {/* Lever 2: Tuesday Slump Rescue */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label className="font-semibold text-stone-800">
                2. "Tuesday Rescue" Challenge Step Lift
              </label>
              <span className="font-bold text-amber-600">+{tuesdayBoost} steps on Tue</span>
            </div>
            <input
              type="range"
              min="0"
              max="3000"
              step="100"
              value={tuesdayBoost}
              onChange={(e) => setTuesdayBoost(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <p className="text-[11px] text-stone-400">
              Lifts Tuesday's baseline (4,915) to {formatNumber(4915 + tuesdayBoost)} steps through midday team challenges.
            </p>
          </div>

          {/* Lever 3: Circadian Notification Timing */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label className="font-semibold text-stone-800">
                3. Circadian Push Notification Step Lift
              </label>
              <span className="font-bold text-emerald-600">+{notificationLift} steps/day</span>
            </div>
            <input
              type="range"
              min="0"
              max="1200"
              step="50"
              value={notificationLift}
              onChange={(e) => setNotificationLift(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <p className="text-[11px] text-stone-400">
              Delivers 12:15 PM lunch and 6:45 PM evening vibration prompts on Bellabeat Leaf.
            </p>
          </div>

          {/* Lever 4: Sleep Log Adoption Campaign */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label className="font-semibold text-stone-800">
                4. Bellabeat Ivy Auto-Sleep Adoption Goal
              </label>
              <span className="font-bold text-sky-600">{sleepAdoptionTarget}% adoption</span>
            </div>
            <input
              type="range"
              min="65"
              max="95"
              step="1"
              value={sleepAdoptionTarget}
              onChange={(e) => setSleepAdoptionTarget(Number(e.target.value))}
              className="w-full accent-sky-500 cursor-pointer"
            />
            <p className="text-[11px] text-stone-400">
              Increases tracking rate from current 65.7% baseline by automating bedtime detection.
            </p>
          </div>

          {/* Lever 5: Bedtime Guided Routine Lift */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <label className="font-semibold text-stone-800">
                5. Guided Sleep Hygiene Routine Extension
              </label>
              <span className="font-bold text-indigo-600">+{sleepHygieneImprovement} hrs/night</span>
            </div>
            <input
              type="range"
              min="0"
              max="2.0"
              step="0.1"
              value={sleepHygieneImprovement}
              onChange={(e) => setSleepHygieneImprovement(Number(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
            <p className="text-[11px] text-stone-400">
              In-app bedtime meditation routines to lengthen average rest from 5.5h toward 7.0h.
            </p>
          </div>
        </div>

        {/* Right Column: Projected Impact Dashboard */}
        <div className="lg:col-span-6 space-y-4">
          {/* Overall Health Score Card */}
          <div className="bg-gradient-to-r from-stone-900 to-stone-850 p-6 rounded-2xl text-white shadow-md border border-stone-800 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-rose-400 uppercase tracking-wider block">
                Projected User Health Index
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-black tracking-tight text-white">
                  {simulationResults.healthIndex}
                </span>
                <span className="text-stone-400 text-xs font-medium">/ 100 pts</span>
              </div>
              <p className="text-xs text-stone-300 mt-1">
                Composite index balancing daily mobility, low-activity reduction, and sleep tracking.
              </p>
            </div>

            <div className="w-16 h-16 rounded-2xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
              <Award className="w-8 h-8" />
            </div>
          </div>

          {/* Projected KPI Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Steps Impact */}
            <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span className="font-semibold">Projected Daily Steps</span>
                <Footprints className="w-4 h-4 text-rose-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-stone-900">
                  {formatNumber(simulationResults.projectedSteps)}
                </span>
                <span className="text-xs font-bold text-emerald-600">
                  +{formatNumber(simulationResults.stepDelta)} ({simulationResults.stepDeltaPct > 0 ? `+${simulationResults.stepDeltaPct}%` : '0%'})
                </span>
              </div>
              <p className="text-[11px] text-stone-400">
                Baseline: {formatNumber(HEADLINE_METRICS.avgDailySteps)} steps/day
              </p>
            </div>

            {/* Sedentary Days Impact */}
            <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span className="font-semibold">Days &lt;5k Steps Share</span>
                <TrendingUp className="w-4 h-4 text-amber-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-amber-600">
                  {formatPercent(simulationResults.newSedentaryShare)}
                </span>
                <span className="text-xs font-bold text-emerald-600">
                  {simulationResults.sedentaryDelta}%
                </span>
              </div>
              <p className="text-[11px] text-stone-400">
                Baseline: {HEADLINE_METRICS.daysUnder5kShare}% of days
              </p>
            </div>

            {/* Projected Sleep Hours */}
            <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span className="font-semibold">Projected Average Sleep</span>
                <Moon className="w-4 h-4 text-sky-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-sky-900">
                  {simulationResults.projectedSleep} hrs
                </span>
                <span className="text-xs font-bold text-emerald-600">
                  +{simulationResults.sleepDelta}h
                </span>
              </div>
              <p className="text-[11px] text-stone-400">
                Baseline: {HEADLINE_METRICS.avgSleepPerLog} hrs/log
              </p>
            </div>

            {/* Projected Sleep Log Adoption */}
            <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span className="font-semibold">Sleep Log Adoption</span>
                <UserCheck className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-emerald-700">
                  {formatPercent(simulationResults.projectedSleepAdoption)}
                </span>
                <span className="text-xs font-bold text-emerald-600">
                  +{simulationResults.adoptionDelta}%
                </span>
              </div>
              <p className="text-[11px] text-stone-400">
                Baseline: {HEADLINE_METRICS.sleepLogAdoptionRate}% of active users
              </p>
            </div>
          </div>

          {/* Strategic Executive Takeaway Box */}
          <div className="bg-rose-50/80 p-4 rounded-xl border border-rose-200 text-xs text-rose-950 space-y-1.5">
            <div className="font-bold flex items-center gap-1.5 text-rose-800">
              <Sparkles className="w-4 h-4 text-rose-600" />
              <span>Simulation Takeaway for Marketing:</span>
            </div>
            <p className="leading-relaxed">
              Targeting the <strong>43.1% sedentary cohort</strong> with progressive 5,000-step badges combined with <strong>Tuesday motivation boosts</strong> produces an immediate +{formatNumber(simulationResults.stepDelta)} daily step elevation across the customer base without risking user churn.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
