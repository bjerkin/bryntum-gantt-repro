import { EventModel, Model, Store, TaskModel } from "@bryntum/gantt";
import { BryntumGantt, BryntumGanttProjectModel } from "@bryntum/gantt-react";
import { useCallback, useMemo, useRef } from "react";

import {
  GanttActivity,
  GanttDependency,
  getActivitiesByProjectId,
  getDependenciesByProjectId,
} from "./mockData";
import { formatDate, ganttConfig } from "./utils";

const DEFAULT_VERSION_ID = 1;

interface BryntumGanttComponentProps {
  projectId: string;
}

function BryntumGanttComponent({ projectId }: BryntumGanttComponentProps) {
  const projectRef = useRef<BryntumGanttProjectModel>(null);
  const versionId = DEFAULT_VERSION_ID;

  // Get activities and dependencies for the selected project
  const activities: GanttActivity[] = getActivitiesByProjectId(projectId);
  const dependencies: GanttDependency[] = getDependenciesByProjectId(projectId);

  // Store the project ID that these dependencies belong to
  // This is crucial for the bug fix - we need to know which project
  // the dependencies were loaded for
  const dependenciesProjectId = projectId;

  const tasksData = useMemo(() => {
    return activities
      .filter((activity) =>
        // Only include activities with valid StartDate and Duration
        Boolean(
          activity.StartDate &&
            activity.StartDate.trim() !== "" &&
            activity.Duration != null &&
            activity.Duration > 0,
        ),
      )
      .map((activity) => {
        const percentDone =
          activity.PercentDone === null ? 0 : activity.PercentDone;

        const startDate = new Date(activity.StartDate);
        const endDate = new Date(startDate);

        // For milestones, duration should be 0 and endDate equals startDate
        const { isMilestone } = activity;
        const duration = isMilestone ? 0 : activity.Duration;

        if (!isMilestone) {
          endDate.setDate(startDate.getDate() + activity.Duration - 1);
        }

        return {
          id: activity.Id,
          name: activity.Name,
          Code: activity.Code || "",
          budgetHours: activity.budgetHours || 0,
          managerName: activity.managerName || "",
          startDate: activity.StartDate,
          endDate: endDate.toISOString().split("T")[0],
          duration,
          manuallyScheduled: false,
          milestone: isMilestone,
          firstDatePlanning: activity.firstDatePlanning || "",
          lastDatePlanning: activity.lastDatePlanning || "",
          totalHoursResourceBookings: activity.totalHoursResourceBookings || 0,
          totalHoursOpenRequests: activity.totalHoursOpenRequests || 0,
          activityStatusLabel: activity.activityStatusLabel || "",
          externalBudgetHours: activity.externalBudgetHours || 0,
          externalActivityName: activity.externalActivityName || "",
          note: activity.notes || "",
          percentDone,
          planningId: activity.planningId,
          projectId: activity.projectId,
          versionId,
          activityColor: activity.brd_color,
        };
      });
  }, [activities, versionId]);

  const dependenciesData = useMemo(() => {
    return dependencies.map((dependency) => ({
      id: dependency.Id,
      from: dependency.From,
      to: dependency.To,
      type: dependency.Type,
      lag: dependency.Lag,
      // Store the project ID with each dependency
      // This is used to check if a delete should be processed
      projectId: dependenciesProjectId,
    }));
  }, [dependencies, dependenciesProjectId]);

  const updateActivity = useCallback(
    (taskRecord: TaskModel) => {
      if (!projectId) {
        return;
      }

      const id = String(taskRecord.id);
      const { startDate, endDate } = taskRecord;

      const notes = (taskRecord.get("note") as string) || "";
      const externalBudgetHours =
        (taskRecord.get("externalBudgetHours") as number) || 0;
      const externalActivityName =
        (taskRecord.get("externalActivityName") as string) || "";
      const planningId = (taskRecord.get("planningId") as number) || 0;

      // In the real app, this dispatches a Redux action
      // Here we just log for debugging
      console.log("UPDATE ACTIVITY:", {
        planningId,
        projectId,
        Id: id,
        versionId,
        StartDate: formatDate(startDate),
        EndDate: formatDate(endDate),
        notes,
        externalBudgetHours,
        externalActivityName,
      });
    },
    [projectId, versionId],
  );

  const handleAfterTaskEdit = useCallback(
    (event: { taskRecord: EventModel }) => {
      const { taskRecord } = event;

      const modifications = (
        taskRecord as EventModel & { modifications?: object }
      ).modifications;

      if (!modifications || Object.keys(modifications).length === 0) {
        return;
      }

      updateActivity(taskRecord as unknown as TaskModel);
    },
    [updateActivity],
  );

  const handleTaskDrop = useCallback(
    (event: { taskRecords: TaskModel[] }) => {
      const { taskRecords } = event;

      if (!taskRecords || taskRecords.length === 0) {
        return;
      }

      taskRecords.forEach((taskRecord) => {
        updateActivity(taskRecord);
      });
    },
    [updateActivity],
  );

  const handleTaskResizeEnd = useCallback(
    (event: { taskRecord: TaskModel }) => {
      const { taskRecord } = event;
      updateActivity(taskRecord);
    },
    [updateActivity],
  );

  const handleAfterDependencyCreateDrop = useCallback(
    (event: {
      source: { id: string | number };
      target: { id: string | number };
    }) => {
      const { source, target } = event;

      if (!source || !target || !projectId) {
        return;
      }

      // In the real app, this dispatches a Redux action to add a dependency
      console.log("ADD DEPENDENCY:", {
        versionId,
        projectIdStart: projectId,
        projectIdEnd: projectId,
        activityIdStart: String(source.id),
        activityIdEnd: String(target.id),
      });
    },
    [projectId, versionId],
  );

  const handleDataChange = useCallback(
    (event: { store: Store; action: string; records: Model[] }) => {
      const { store, action, records } = event;
      const storeName = store?.constructor?.name || "";

      console.log("DATA CHANGE EVENT:", {
        storeName,
        action,
        recordCount: records.length,
      });
    },
    [],
  );

  return (
    <div
      style={{ display: "flex", flexDirection: "column", height: "100%" }}
      key={projectId}
    >
      <BryntumGanttProjectModel
        dependencies={dependenciesData}
        ref={projectRef}
        tasks={tasksData}
        hoursPerDay={8}
        calendar="business"
      />
      <BryntumGantt
        {...ganttConfig}
        project={projectRef}
        onAfterDependencyCreateDrop={handleAfterDependencyCreateDrop}
        onAfterTaskEdit={handleAfterTaskEdit}
        onDataChange={handleDataChange}
        onTaskDrop={handleTaskDrop}
        onTaskResizeEnd={handleTaskResizeEnd}
      />
    </div>
  );
}

export default BryntumGanttComponent;
