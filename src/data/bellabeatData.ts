import { 
  HeadlineMetrics, 
  ActivityLevelTier, 
  HourlyDataPoint, 
  WeekdayDataPoint, 
  MarketingStrategyCard 
} from '../types/data';

export const HEADLINE_METRICS: HeadlineMetrics = {
  avgDailySteps: 6547,
  daysUnder5kShare: 43.1,
  avgSleepPerLog: 5.5,
  sleepLogAdoptionRate: 65.7,
  whoStepTarget: 10000,
  recommendedSleep: 7.5, // Center of 7-8 hr CDC standard
};

export const ACTIVITY_LEVELS: ActivityLevelTier[] = [
  {
    id: 'under_5k',
    label: 'Under 5,000 steps',
    range: '< 5k steps/day',
    share: 43.1,
    color: '#E05D5D', // Coral Rose / Terracotta
    description: 'High sedentary behavior. Largest user cohort (nearly half of all recorded days).',
    marketingCategory: 'Sedentary',
    targetCohortAction: 'Micro-movement nudges (e.g. 5-min walk prompts, 2,500 step starter badges) to build confidence without intimidation.'
  },
  {
    id: '5k_75k',
    label: '5,000 – 7,500 steps',
    range: '5k - 7.5k steps/day',
    share: 18.2,
    color: '#E59866', // Warm Amber
    description: 'Lightly active. Regular baseline movement but falling short of optimal health thresholds.',
    marketingCategory: 'Lightly Active',
    targetCohortAction: 'Midday stretch notifications & post-dinner stroll goals to easily bridge to 8,000 steps.'
  },
  {
    id: '75k_10k',
    label: '7,500 – 10,000 steps',
    range: '7.5k - 10k steps/day',
    share: 10.9,
    color: '#5DADE2', // Sky Slate
    description: 'Moderately active. Approaching standard international wellness targets.',
    marketingCategory: 'Moderately Active',
    targetCohortAction: 'Streak maintenance challenges and daily goal celebration pushes.'
  },
  {
    id: '10k_plus',
    label: '10,000+ steps',
    range: '10k+ steps/day',
    share: 27.8,
    color: '#48C9B0', // Bellabeat Sage Green
    description: 'Highly active. Power users meeting or exceeding gold standard physical activity goals.',
    marketingCategory: 'Highly Active',
    targetCohortAction: 'Recovery tracking, sleep hygiene synchronization, and Bellabeat Leaf premium wellness insights.'
  }
];

const rawHourlySteps: { hour: number; steps: number }[] = [
  { hour: 0, steps: 44 },
  { hour: 1, steps: 20 },
  { hour: 2, steps: 11 },
  { hour: 3, steps: 7 },
  { hour: 4, steps: 10 },
  { hour: 5, steps: 26 },
  { hour: 6, steps: 120 },
  { hour: 7, steps: 267 },
  { hour: 8, steps: 366 },
  { hour: 9, steps: 430 },
  { hour: 10, steps: 437 },
  { hour: 11, steps: 453 },
  { hour: 12, steps: 521 },
  { hour: 13, steps: 458 },
  { hour: 14, steps: 474 },
  { hour: 15, steps: 390 },
  { hour: 16, steps: 447 },
  { hour: 17, steps: 454 },
  { hour: 18, steps: 506 },
  { hour: 19, steps: 529 },
  { hour: 20, steps: 399 },
  { hour: 21, steps: 261 },
  { hour: 22, steps: 173 },
  { hour: 23, steps: 103 },
];

const totalDailyHourlySum = rawHourlySteps.reduce((acc, curr) => acc + curr.steps, 0);

export const HOURLY_DATA: HourlyDataPoint[] = rawHourlySteps.map((item) => {
  const h = item.hour;
  const period = h >= 12 ? 'PM' : 'AM';
  const displayHour = h === 0 ? 12 : h > 12 ? h - 12 : h;
  const timeLabel = `${displayHour}:00 ${period}`;
  
  let timeOfDay: HourlyDataPoint['timeOfDay'] = 'Late Night';
  let recommendation = 'Deep rest phase; silent notifications.';
  
  if (h >= 5 && h < 8) {
    timeOfDay = 'Early Morning';
    recommendation = 'Morning hydration & gentle morning wake-up reminder.';
  } else if (h >= 8 && h < 12) {
    timeOfDay = 'Morning';
    recommendation = 'Desk break prompt: 250 steps/hr reminder during work focus.';
  } else if (h >= 12 && h < 14) {
    timeOfDay = 'Midday / Lunch';
    recommendation = 'Lunchtime walk booster: capitalize on natural lunch mobility surge.';
  } else if (h >= 14 && h < 17) {
    timeOfDay = 'Afternoon Slump';
    recommendation = 'Energy dip intervention: 3-min quick energizer stretch.';
  } else if (h >= 17 && h < 21) {
    timeOfDay = 'Evening Peak';
    recommendation = 'Peak workout window: optimal time for fitness classes and outdoor jogs.';
  } else if (h >= 21) {
    timeOfDay = 'Night Wind-down';
    recommendation = 'Evening wind-down routine & sleep readiness tracking prompt.';
  }

  const isPeak = item.steps >= 500;

  return {
    hour: h,
    timeLabel,
    steps: item.steps,
    percentageOfDailyTotal: Number(((item.steps / totalDailyHourlySum) * 100).toFixed(1)),
    timeOfDay,
    isPeak,
    marketingRecommendation: recommendation,
  };
});

export const WEEKDAY_DATA: WeekdayDataPoint[] = [
  {
    day: 'Monday',
    dayShort: 'Mon',
    order: 1,
    steps: 7119,
    sleepHours: 5.7,
    isWeekend: false,
    stepVarianceFromAvg: Number((((7119 - 6547) / 6547) * 100).toFixed(1)),
    sleepVarianceFromAvg: Number((5.7 - 5.5).toFixed(1)),
    stepStatus: 'High',
    sleepStatus: 'Average',
    marketingOpportunity: 'High "Fresh Start" motivation. Ideal day for launching weekly step challenges.'
  },
  {
    day: 'Tuesday',
    dayShort: 'Tue',
    order: 2,
    steps: 4915,
    sleepHours: 5.5,
    isWeekend: false,
    stepVarianceFromAvg: Number((((4915 - 6547) / 6547) * 100).toFixed(1)),
    sleepVarianceFromAvg: Number((5.5 - 5.5).toFixed(1)),
    stepStatus: 'Low',
    sleepStatus: 'Average',
    marketingOpportunity: 'Lowest activity day (falls under 5,000 threshold). Needs "Tuesday Reboot" encouragement notification.'
  },
  {
    day: 'Wednesday',
    dayShort: 'Wed',
    order: 3,
    steps: 7511,
    sleepHours: 5.2,
    isWeekend: false,
    stepVarianceFromAvg: Number((((7511 - 6547) / 6547) * 100).toFixed(1)),
    sleepVarianceFromAvg: Number((5.2 - 5.5).toFixed(1)),
    stepStatus: 'High',
    sleepStatus: 'Deficit',
    marketingOpportunity: 'Highest activity of the entire week, but sleep dips to 5.2 hrs. Remind users to prioritize sleep recovery.'
  },
  {
    day: 'Thursday',
    dayShort: 'Thu',
    order: 4,
    steps: 6847,
    sleepHours: 5.4,
    isWeekend: false,
    stepVarianceFromAvg: Number((((6847 - 6547) / 6547) * 100).toFixed(1)),
    sleepVarianceFromAvg: Number((5.4 - 5.5).toFixed(1)),
    stepStatus: 'Moderate',
    sleepStatus: 'Average',
    marketingOpportunity: 'Steady performance. Good day for community social leaderboard updates.'
  },
  {
    day: 'Friday',
    dayShort: 'Fri',
    order: 5,
    steps: 6738,
    sleepHours: 5.4,
    isWeekend: false,
    stepVarianceFromAvg: Number((((6738 - 6547) / 6547) * 100).toFixed(1)),
    sleepVarianceFromAvg: Number((5.4 - 5.5).toFixed(1)),
    stepStatus: 'Moderate',
    sleepStatus: 'Average',
    marketingOpportunity: 'Transition to weekend. Prompt users to log sleep and prepare active weekend plans.'
  },
  {
    day: 'Saturday',
    dayShort: 'Sat',
    order: 6,
    steps: 7090,
    sleepHours: 5.0,
    isWeekend: true,
    stepVarianceFromAvg: Number((((7090 - 6547) / 6547) * 100).toFixed(1)),
    sleepVarianceFromAvg: Number((5.0 - 5.5).toFixed(1)),
    stepStatus: 'High',
    sleepStatus: 'Deficit',
    marketingOpportunity: 'Active weekend outdoor surge (7,090 steps), but lowest sleep duration (5.0 hrs). Promote evening sleep meditation.'
  },
  {
    day: 'Sunday',
    dayShort: 'Sun',
    order: 7,
    steps: 6058,
    sleepHours: 6.3,
    isWeekend: true,
    stepVarianceFromAvg: Number((((6058 - 6547) / 6547) * 100).toFixed(1)),
    sleepVarianceFromAvg: Number((6.3 - 5.5).toFixed(1)),
    stepStatus: 'Low',
    sleepStatus: 'Optimal',
    marketingOpportunity: 'Highest sleep day (6.3 hrs) as users catch up on rest, but lower movement. Perfect for restorative yoga & weekly review.'
  }
];

export const MARKETING_PLAYBOOK: MarketingStrategyCard[] = [
  {
    id: 'strat_1',
    title: 'Personalized "Micro-Habit" Onboarding',
    targetMetric: '43.1% of days under 5k steps',
    dataEvidence: 'Nearly half of tracked days show low movement. A monolithic 10,000 step goal intimidates beginner users.',
    strategicAction: 'Replace one-size-fits-all 10k goals with progressive tiers (e.g., Level 1: 5k, Level 2: 7.5k). Provide instant positive reinforcement when crossing 5,000 steps.',
    bellabeatFeature: 'Bellabeat Coach Personalized Milestones',
    priority: 'Critical',
    icon: 'Footprints'
  },
  {
    id: 'strat_2',
    title: 'Circadian Peak Timed Push Notifications',
    targetMetric: 'Peak mobility at 12:00 PM & 7:00 PM',
    dataEvidence: 'Step volume clusters around lunch (521 steps at 12 PM) and evening (529 steps at 7 PM), while 2-4 PM suffers a 26% afternoon slump.',
    strategicAction: 'Schedule dynamic notifications: a 12:15 PM "Lunch Walk Challenge", an energizing 3:00 PM "Desk Break Reset", and a 6:45 PM "Evening Golden Hour Stroll".',
    bellabeatFeature: 'Bellabeat Leaf Smart Vibration Reminders',
    priority: 'High',
    icon: 'Clock'
  },
  {
    id: 'strat_3',
    title: 'Tuesday Activity Rescue & Midweek Boost',
    targetMetric: 'Tuesday drops to 4,915 steps (lowest day)',
    dataEvidence: 'Tuesday step volume plunges 31% below Monday (7,119 -> 4,915), creating a noticeable midweek slump.',
    strategicAction: 'Launch "Two-for-Tuesday" social buddy challenges or a 15-minute quick indoor audio workout within the app on Tuesday mornings.',
    bellabeatFeature: 'Bellabeat App Weekly Challenges',
    priority: 'High',
    icon: 'TrendingUp'
  },
  {
    id: 'strat_4',
    title: 'Sleep Tracking Adoption & Deficit Awareness',
    targetMetric: 'Only 65.7% log sleep; avg sleep is 5.5 hrs',
    dataEvidence: '34.3% of active device users do not track sleep. Those who do average only 5.5 hrs (2 hrs below recommended 7.5 hrs). Saturday sleep is dangerously low at 5.0 hrs.',
    strategicAction: 'Feature automatic bedtime detection and seamless morning sleep summaries. Integrate guided bedtime audio meditations on Friday and Saturday nights.',
    bellabeatFeature: 'Bellabeat Ivy Sleep & Recovery Index',
    priority: 'Critical',
    icon: 'Moon'
  },
  {
    id: 'strat_5',
    title: 'Holistic Activity-Sleep Synergy Campaign',
    targetMetric: 'High Wednesday steps (7,511) correlates with sleep drop (5.2h)',
    dataEvidence: 'High-exertion days are followed by shorter rest windows, indicating potential recovery debt and burnout risks.',
    strategicAction: 'Market Bellabeat as a holistic lifestyle companion rather than just a fitness tracker. Educate users that optimal recovery fuels better daily energy.',
    bellabeatFeature: 'Bellabeat Readiness Score & Cycle Tracking',
    priority: 'Medium',
    icon: 'HeartPulse'
  }
];

export const EXECUTIVE_SUMMARY_TEXT = `Users showed substantial room for more consistent movement: average daily steps were 6,547 and 43% of recorded days fell below 5,000 steps. Activity increased from midday and peaked in the early evening. Sleep was logged by fewer users than activity and averaged 5.5 hours per sleep log. Bellabeat app marketing should turn these patterns into personalized, achievable routines rather than one-size-fits-all wellness claims.`;
