export type BarTextOption =
  | "Name"
  | "activityStatusLabel"
  | "none"
  | "externalActivityName"
  | "managerName"
  | "PercentDone"
  | "notes"
  | "Duration"
  | "externalBudgetHours"
  | "budgetHours"
  | "totalHoursResourceBookings"
  | "totalHoursOpenRequests"
  | "resourceNamesPlanned";

export type BarColor = 0 | 1 | 2;

export type GanttChartSettings = {
  settingsId: string;
  projectId: string;
  barTextLeft: BarTextOption;
  barTextRight: BarTextOption;
  barTextTop: BarTextOption;
  barTextBottom: BarTextOption;
  timeScale: string;
  showProgress: number;
  showNotifications: number;
  showCriticalPath: number;
  activityTreeWidth: number;
  columnOrder: string;
  columnWidth: string;
  barColor: BarColor;
};
