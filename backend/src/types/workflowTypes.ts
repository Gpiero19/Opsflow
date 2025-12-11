// src/types/workflowTypes.ts
export interface WorkflowStep {
  name: string;
  run: () => Promise<string>;
}

export interface Workflow {
  name: string;
  steps: WorkflowStep[];
}
