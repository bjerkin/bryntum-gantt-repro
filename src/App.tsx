import { useState } from "react";

import BryntumGanttComponent from "./BryntumGanttComponent";
import { availableProjects } from "./mockData";

function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    availableProjects[0].id
  );

  const handleProjectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newProjectId = event.target.value;
    console.log("=".repeat(50));
    console.log("PROJECT CHANGED:", {
      from: selectedProjectId,
      to: newProjectId,
    });
    console.log("=".repeat(50));
    setSelectedProjectId(newProjectId);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Header with project selector */}
      <div
        style={{
          padding: "16px",
          backgroundColor: "#f5f5f5",
          borderBottom: "1px solid #ddd",
          display: "flex",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "18px" }}>
          Bryntum Gantt Issue Reproduction
        </h1>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <label htmlFor="project-select" style={{ fontWeight: "bold" }}>
            Select Project:
          </label>
          <select
            id="project-select"
            value={selectedProjectId}
            onChange={handleProjectChange}
            style={{
              padding: "8px 12px",
              fontSize: "14px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          >
            {availableProjects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Gantt Chart */}
      <div style={{ flex: 1, overflow: "hidden" }}>
        <BryntumGanttComponent projectId={selectedProjectId} />
      </div>
    </div>
  );
}

export default App;
