import { Workflow } from "@/types/workflowTypes.js";
import db from "@/db/sqlite.js";

export async function runWorkflow(workflow: Workflow) {
  let logs: string[] = [];
  
  const runId = db
    .prepare("INSERT INTO workflow_runs (workflow_name, status, logs) VALUES (?, ?, ?)")
    .run(workflow.name, "running", "");

  for (const step of workflow.steps) {
    logs.push(`Starting step: ${step.name}`);
    const result = await step.run();
    logs.push(result);
  }

  db.prepare("UPDATE workflow_runs SET status = ?, logs = ? WHERE id = ?")
    .run("completed", logs.join("\n"), runId.lastInsertRowid);

  return runId.lastInsertRowid;
}
