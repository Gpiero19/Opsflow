import express from "express";
import cors from "cors";
import workflowRouter from "./routes/workflowsRoute";

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/workflows', workflowRouter);  

export default app;
