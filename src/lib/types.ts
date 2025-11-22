export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  quitDate: string;
  bio: string;
  imageHint: string;
};

export type HealthMetric = {
  name: string;
  value: string;
  change: string;
  description: string;
};

export type TimeSeriesData = {
  date: string;
  value: number;
};

export type HealthMetricWithChart = HealthMetric & {
  data: TimeSeriesData[];
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  icon: string;
};

export type ProgressSummary = {
  daysQuit: number;
  cigarettesAvoided: number;
  moneySaved: number;
};
