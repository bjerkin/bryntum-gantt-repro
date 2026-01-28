import { TaskModel } from "@bryntum/gantt";
import { BryntumGanttProps } from "@bryntum/gantt-react";
import { format } from "date-fns";

import { BarColor, BarTextOption, GanttChartSettings } from "./types";

const ISO_DATETIME_FORMAT = "yyyy-MM-dd'T'HH:mm:ss";

/**
 * Settings object - matches the structure from the original application
 */
export const ganttChartSettings: GanttChartSettings = {
  settingsId: "1ac6d018-aa93-11f0-bc1a-42010a060002",
  projectId: "project-a",
  barTextLeft: "none",
  barTextRight: "none",
  barTextTop: "Name",
  barTextBottom: "activityStatusLabel",
  timeScale: "",
  showProgress: 1,
  showNotifications: 1,
  showCriticalPath: 1,
  activityTreeWidth: 551,
  columnOrder:
    "notificationsColumn,nameColumn,startDateColumn,endDateColumn,codeColumn,budgetHoursColumn,managerNameColumn,firstDatePlanningColumn,lastDatePlanningColumn,totalHoursResourceBookingsColumn,totalHoursOpenRequestsColumn,activityStatusColumn,externalBudgetHoursColumn,externalActivityNameColumn,notesColumn",
  columnWidth:
    "notificationsColumn:30,nameColumn:200,codeColumn:150,budgetHoursColumn:120,managerNameColumn:150,startDateColumn:105,endDateColumn:241,firstDatePlanningColumn:212,lastDatePlanningColumn:193,totalHoursResourceBookingsColumn:150,totalHoursOpenRequestsColumn:237,activityStatusColumn:150,externalBudgetHoursColumn:150,externalActivityNameColumn:150,notesColumn:150",
  barColor: 0,
};

/**
 * Convert an integer color value to a hex color string
 */
export const intToHexColor = (colorInt: number): string => {
  const hex = colorInt.toString(16).padStart(6, "0");
  return `#${hex}`;
};

/**
 * Get the event color for a task based on barColor setting
 */
const getTaskBarColor = (
  taskRecord: TaskModel,
  barColor: BarColor
): string | undefined => {
  switch (barColor) {
    case 0:
      return undefined;
    case 1:
      return undefined;
    case 2: {
      const activityColor = taskRecord.get("activityColor") as number;
      if (activityColor) {
        return intToHexColor(activityColor);
      }
      return undefined;
    }
    default:
      return undefined;
  }
};

/**
 * Get the label text for a task based on the field option
 */
const getBarLabelText = (taskRecord: TaskModel, field: BarTextOption): string => {
  if (field === "none") {
    return "";
  }

  const fieldMap: Record<string, string> = {
    Name: "name",
    PercentDone: "percentDone",
    Duration: "duration",
    activityStatusLabel: "activityStatusLabel",
    externalActivityName: "externalActivityName",
    managerName: "managerName",
    notes: "note",
    externalBudgetHours: "externalBudgetHours",
    budgetHours: "budgetHours",
    totalHoursResourceBookings: "totalHoursResourceBookings",
    totalHoursOpenRequests: "totalHoursOpenRequests",
    resourceNamesPlanned: "resourceNamesPlanned",
  };

  const propertyName = fieldMap[field] || field;
  const value = taskRecord.get(propertyName) ?? "";

  if (field === "PercentDone" && value !== "") {
    return `${value}%`;
  }

  return String(value);
};

/**
 * Create a label renderer function for a given field
 */
const createLabelRenderer =
  (field: BarTextOption) =>
  ({ taskRecord }: { taskRecord: TaskModel }): string =>
    getBarLabelText(taskRecord, field);

/**
 * Format dates to ISO datetime format
 */
export const formatDate = (date: string | Date, isEndDate = false): string => {
  const dateObj = date instanceof Date ? date : new Date(date);
  if (isEndDate) {
    dateObj.setHours(23, 59, 0, 0);
  }
  return format(dateObj, ISO_DATETIME_FORMAT);
};

/**
 * Numeric formatter for columns
 */
const numeric = ({
  value,
}: {
  value: number | string | null | undefined;
}): string => {
  if (value === null || value === undefined || value === "") {
    return "";
  }
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(num)) {
    return "";
  }
  return num.toLocaleString();
};

/**
 * Gantt chart configuration
 */
export const ganttConfig: Partial<BryntumGanttProps> = {
  rowHeight: 80,
  percentBarFeature: Boolean(ganttChartSettings.showProgress),
  criticalPathsFeature: false,

  taskRenderer: ({
    taskRecord,
    renderData,
  }: {
    taskRecord: TaskModel;
    renderData: { style: string | Record<string, string> };
  }) => {
    const color = getTaskBarColor(taskRecord, ganttChartSettings.barColor);
    if (color) {
      if (typeof renderData.style === "string") {
        renderData.style += `; background-color: ${color}`;
      } else {
        renderData.style = { ...renderData.style, backgroundColor: color };
      }
    }
    return "";
  },

  labelsFeature: {
    labelLayoutMode: "measure",
    left: {
      renderer: createLabelRenderer(ganttChartSettings.barTextLeft),
    },
    right: {
      renderer: createLabelRenderer(ganttChartSettings.barTextRight),
    },
    top: {
      renderer: createLabelRenderer(ganttChartSettings.barTextTop),
    },
    bottom: {
      renderer: createLabelRenderer(ganttChartSettings.barTextBottom),
    },
  },

  taskEditFeature: {
    items: {
      generalTab: {
        items: {
          name: { readOnly: true },
          effort: false,
          percentDone: false,
        },
      },
      resourcesTab: null,
      advancedTab: null,
    },
  },

  columns: [
    { type: "name", text: "Name", width: 200, editor: false },
    { field: "Code", text: "Code", width: 70, editor: false },
    {
      field: "budgetHours",
      text: "Budget Hours",
      width: 125,
      renderer: numeric,
      align: "right" as const,
      editor: false,
    },
    { field: "managerName", text: "Team Manager", width: 100, editor: false },
    {
      type: "startdate",
      text: "Start Date",
      width: 100,
      format: "DD-MM-YYYY",
      editor: false,
    },
    {
      type: "enddate",
      text: "End Date",
      width: 100,
      format: "DD-MM-YYYY",
      editor: false,
    },
    {
      field: "firstDatePlanning",
      text: "Start Date Bookings",
      width: 160,
      editor: false,
    },
    {
      field: "lastDatePlanning",
      text: "End Date Bookings",
      width: 120,
      editor: false,
    },
    {
      field: "totalHoursResourceBookings",
      text: "Planned Hours",
      width: 90,
      renderer: numeric,
      align: "right" as const,
      editor: false,
    },
    {
      field: "totalHoursOpenRequests",
      text: "Open Requests",
      width: 100,
      renderer: numeric,
      align: "right" as const,
      editor: false,
    },
    { field: "activityStatusLabel", text: "Status", width: 100, editor: false },
    {
      field: "externalBudgetHours",
      text: "Estimate",
      width: 90,
      renderer: numeric,
      align: "right" as const,
      editor: false,
    },
    { field: "externalActivityName", text: "Label", width: 90, editor: false },
    { field: "notes", text: "Comments", width: 100, editor: false },
  ],

  viewPreset: "weekAndDayLetter",

  subGridConfigs: {
    locked: {
      width: 600,
    },
  },
};
