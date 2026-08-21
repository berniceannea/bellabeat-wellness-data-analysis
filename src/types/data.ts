export interface HeadlineMetrics {
  avgDailySteps: number;
  daysUnder5kShare: number; // percentage e.g. 43.1
  avgSleepPerLog: number; // hours e.g. 5.5
  sleepLogAdoptionRate: number; // percentage e.g. 65.7
  whoStepTarget: number; // 10000
  recommendedSleep: number; // 7.0 - 8.0
}

export interface ActivityLevelTier {
  id: string;
  label: string;
  range: string;
  share: number; // percentage e.g. 43.1
  color: string;
  description: string;
  marketingCategory: 'Sedentary' | 'Lightly Active' | 'Moderately Active' | 'Highly Active';
  targetCohortAction: string;
}

export interface HourlyDataPoint {
  hour: number;
  timeLabel: string; // e.g. "12:00 PM"
  steps: number;
  percentageOfDailyTotal: number;
  timeOfDay: 'Late Night' | 'Early Morning' | 'Morning' | 'Midday / Lunch' | 'Afternoon Slump' | 'Evening Peak' | 'Night Wind-down';
  isPeak: boolean;
  marketingRecommendation: string;
}

export interface WeekdayDataPoint {
  day: string;
  dayShort: string;
  order: number; // 1 for Mon, 7 for Sun
  steps: number;
  sleepHours: number;
  isWeekend: boolean;
  stepVarianceFromAvg: number; // percentage diff from 6547
  sleepVarianceFromAvg: number; // diff in hours from 5.5
  stepStatus: 'High' | 'Moderate' | 'Low';
  sleepStatus: 'Optimal' | 'Average' | 'Deficit';
  marketingOpportunity: string;
}

export interface MarketingStrategyCard {
  id: string;
  title: string;
  targetMetric: string;
  dataEvidence: string;
  strategicAction: string;
  bellabeatFeature: string;
  priority: 'High' | 'Critical' | 'Medium';
  icon: string;
}

export type ViewMode = 
  | 'overview' 
  | 'hourly' 
  | 'weekday' 
  | 'segmentation' 
  | 'simulator' 
  | 'marketing' 
  | 'table';

export type ChartType = 'bar' | 'line' | 'area' | 'radar' | 'composed';
export type FilterTimeOfDay = 'all' | 'morning' | 'afternoon' | 'evening' | 'night';
export type FilterDayType = 'all' | 'weekdays' | 'weekends';
