import { Router } from "express";
import { workflows } from "../data/workflows";
import { runWorkflow } from "../workflows/workflowEngine";
import db from "../db/sqlite";

const workflowRouter = Router();

// Trigger workflow
workflowRouter.post("/:name/run", async (req, res) => {
  const workflow = workflows.find(w => w.name === req.params.name);

  if (!workflow) return res.status(404).json({ error: "Workflow not found" });

  const runId = await runWorkflow(workflow);
  res.json({ message: "Workflow started", runId });
});

// Get all runs
workflowRouter.get("/runs", (req, res) => {
  const runs = db.prepare("SELECT * FROM workflow_runs ORDE§R BY created_at DESC").all();
  res.json(runs);
});

export default workflowRouter;