/**
 * Mock data based on GanttActivityBus and GanttDependencyBus data models
 * from the original Timewax application
 */

// Activity data shape from GanttActivityBus
export interface GanttActivity {
  Id: string;
  leaf: boolean;
  Name: string;
  Code: string;
  activityOrder: number;
  activityStatusLabel: string;
  PercentDone: number | null;
  StartDate: string;
  Duration: number;
  expanded: boolean;
  activityParentId: string;
  planningId: number;
  projectId: string;
  firstDatePlanning: string;
  lastDatePlanning: string;
  totalHoursResourceBookings: number;
  totalHoursOpenRequests: number;
  managerName: string | null;
  budgetHours: number;
  usesResourceEntries: number;
  resourceNamesPlanned: string;
  hasGanttData: number;
  notes: string;
  externalBudgetHours: number;
  externalActivityName: string;
  isMilestone: boolean;
  brd_color: number;
  notifications: string[];
}

// Dependency data shape from GanttDependencyBus
export interface GanttDependency {
  Id: number;
  From: string;
  To: string;
  Type: number;
  Lag: number;
}

// Project A mock activities
export const projectAActivities: GanttActivity[] = [
  {
    Id: "project-a-phase-1",
    leaf: false,
    Name: "Project A - Phase 1",
    Code: "PA-PH1",
    activityOrder: 1,
    activityStatusLabel: "In Progress",
    PercentDone: 50,
    StartDate: "2025-01-06",
    Duration: 20,
    expanded: true,
    activityParentId: "",
    planningId: 1001,
    projectId: "project-a",
    firstDatePlanning: "2025-01-06",
    lastDatePlanning: "2025-01-31",
    totalHoursResourceBookings: 120,
    totalHoursOpenRequests: 30,
    managerName: "Alice Johnson",
    budgetHours: 160,
    usesResourceEntries: 1,
    resourceNamesPlanned: "Bob Smith, Carol White",
    hasGanttData: 1,
    notes: "Main development phase",
    externalBudgetHours: 140,
    externalActivityName: "Development Sprint 1",
    isMilestone: false,
    brd_color: 0,
    notifications: [],
  },
  {
    Id: "project-a-task-1",
    leaf: true,
    Name: "Design System Architecture",
    Code: "PA-T1",
    activityOrder: 2,
    activityStatusLabel: "Completed",
    PercentDone: 100,
    StartDate: "2025-01-06",
    Duration: 5,
    expanded: false,
    activityParentId: "project-a-phase-1",
    planningId: 1002,
    projectId: "project-a",
    firstDatePlanning: "2025-01-06",
    lastDatePlanning: "2025-01-10",
    totalHoursResourceBookings: 40,
    totalHoursOpenRequests: 0,
    managerName: "Alice Johnson",
    budgetHours: 40,
    usesResourceEntries: 1,
    resourceNamesPlanned: "Bob Smith",
    hasGanttData: 1,
    notes: "Architecture design completed",
    externalBudgetHours: 40,
    externalActivityName: "Architecture",
    isMilestone: false,
    brd_color: 65280, // Green
    notifications: [],
  },
  {
    Id: "project-a-task-2",
    leaf: true,
    Name: "Implement Core Features",
    Code: "PA-T2",
    activityOrder: 3,
    activityStatusLabel: "In Progress",
    PercentDone: 60,
    StartDate: "2025-01-13",
    Duration: 10,
    expanded: false,
    activityParentId: "project-a-phase-1",
    planningId: 1003,
    projectId: "project-a",
    firstDatePlanning: "2025-01-13",
    lastDatePlanning: "2025-01-24",
    totalHoursResourceBookings: 60,
    totalHoursOpenRequests: 20,
    managerName: "Alice Johnson",
    budgetHours: 80,
    usesResourceEntries: 1,
    resourceNamesPlanned: "Carol White",
    hasGanttData: 1,
    notes: "Core implementation ongoing",
    externalBudgetHours: 70,
    externalActivityName: "Core Dev",
    isMilestone: false,
    brd_color: 16776960, // Yellow
    notifications: [],
  },
  {
    Id: "project-a-milestone-1",
    leaf: true,
    Name: "Phase 1 Complete",
    Code: "PA-M1",
    activityOrder: 4,
    activityStatusLabel: "Pending",
    PercentDone: 0,
    StartDate: "2025-01-27",
    Duration: 0,
    expanded: false,
    activityParentId: "",
    planningId: 1004,
    projectId: "project-a",
    firstDatePlanning: "2025-01-27",
    lastDatePlanning: "2025-01-27",
    totalHoursResourceBookings: 0,
    totalHoursOpenRequests: 0,
    managerName: "Alice Johnson",
    budgetHours: 0,
    usesResourceEntries: 0,
    resourceNamesPlanned: "",
    hasGanttData: 1,
    notes: "Milestone for Phase 1 completion",
    externalBudgetHours: 0,
    externalActivityName: "Milestone",
    isMilestone: true,
    brd_color: 16711680, // Red
    notifications: [],
  },
];

// Project A mock dependencies
export const projectADependencies: GanttDependency[] = [
  {
    Id: 101,
    From: "project-a-task-1",
    To: "project-a-task-2",
    Type: 2, // finish-to-start
    Lag: 0,
  },
  {
    Id: 102,
    From: "project-a-task-2",
    To: "project-a-milestone-1",
    Type: 2, // finish-to-start
    Lag: 0,
  },
];

// Project B mock activities (for testing project switching)
export const projectBActivities: GanttActivity[] = [
  {
    Id: "project-b-phase-1",
    leaf: false,
    Name: "Project B - Initial Setup",
    Code: "PB-PH1",
    activityOrder: 1,
    activityStatusLabel: "Planning",
    PercentDone: 20,
    StartDate: "2025-02-03",
    Duration: 15,
    expanded: true,
    activityParentId: "",
    planningId: 2001,
    projectId: "project-b",
    firstDatePlanning: "2025-02-03",
    lastDatePlanning: "2025-02-21",
    totalHoursResourceBookings: 80,
    totalHoursOpenRequests: 40,
    managerName: "David Brown",
    budgetHours: 120,
    usesResourceEntries: 1,
    resourceNamesPlanned: "Eve Davis, Frank Miller",
    hasGanttData: 1,
    notes: "Initial project setup",
    externalBudgetHours: 100,
    externalActivityName: "Setup Phase",
    isMilestone: false,
    brd_color: 0,
    notifications: [],
  },
  {
    Id: "project-b-task-1",
    leaf: true,
    Name: "Requirements Gathering",
    Code: "PB-T1",
    activityOrder: 2,
    activityStatusLabel: "In Progress",
    PercentDone: 75,
    StartDate: "2025-02-03",
    Duration: 7,
    expanded: false,
    activityParentId: "project-b-phase-1",
    planningId: 2002,
    projectId: "project-b",
    firstDatePlanning: "2025-02-03",
    lastDatePlanning: "2025-02-12",
    totalHoursResourceBookings: 50,
    totalHoursOpenRequests: 6,
    managerName: "David Brown",
    budgetHours: 56,
    usesResourceEntries: 1,
    resourceNamesPlanned: "Eve Davis",
    hasGanttData: 1,
    notes: "Gathering requirements from stakeholders",
    externalBudgetHours: 50,
    externalActivityName: "Requirements",
    isMilestone: false,
    brd_color: 255, // Blue
    notifications: [],
  },
  {
    Id: "project-b-task-2",
    leaf: true,
    Name: "Technical Specification",
    Code: "PB-T2",
    activityOrder: 3,
    activityStatusLabel: "Pending",
    PercentDone: 0,
    StartDate: "2025-02-12",
    Duration: 8,
    expanded: false,
    activityParentId: "project-b-phase-1",
    planningId: 2003,
    projectId: "project-b",
    firstDatePlanning: "2025-02-12",
    lastDatePlanning: "2025-02-21",
    totalHoursResourceBookings: 30,
    totalHoursOpenRequests: 34,
    managerName: "David Brown",
    budgetHours: 64,
    usesResourceEntries: 1,
    resourceNamesPlanned: "Frank Miller",
    hasGanttData: 1,
    notes: "Write technical specifications",
    externalBudgetHours: 50,
    externalActivityName: "Tech Spec",
    isMilestone: false,
    brd_color: 0,
    notifications: [],
  },
];

// Project B mock dependencies
export const projectBDependencies: GanttDependency[] = [
  {
    Id: 201,
    From: "project-b-task-1",
    To: "project-b-task-2",
    Type: 2, // finish-to-start
    Lag: 0,
  },
];

// Helper to get activities by project ID
export const getActivitiesByProjectId = (
  projectId: string
): GanttActivity[] => {
  switch (projectId) {
    case "project-a":
      return projectAActivities;
    case "project-b":
      return projectBActivities;
    default:
      return [];
  }
};

// Helper to get dependencies by project ID
export const getDependenciesByProjectId = (
  projectId: string
): GanttDependency[] => {
  switch (projectId) {
    case "project-a":
      return projectADependencies;
    case "project-b":
      return projectBDependencies;
    default:
      return [];
  }
};

// Available projects
export const availableProjects = [
  { id: "project-a", name: "Project A - Web Application" },
  { id: "project-b", name: "Project B - Mobile App" },
];
