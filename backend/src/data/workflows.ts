import { Workflow } from "../types/workflowTypes";

export const workflows: Workflow[] = [
  {
    name: "Data Sync Automation",
    steps: [
      {
        name: "Fetch sample data",
        run: async () => {
          const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
          const data = await res.json();
          return "Fetched data: " + JSON.stringify(data).slice(0, 50);
        }
      },
      {
        name: "Transform data",
        run: async () => "Transformed data successfully"
      },
      {
        name: "Save to DB",
        run: async () => "Data saved successfully"
      }
    ]
  }
];
