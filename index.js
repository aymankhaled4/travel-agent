import "dotenv/config";
import express from "express";
import cors from "cors";
import { supervisorAgent } from "./agents/supervisorAgent.js";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/travel", (req, res) => {
  const { task } = req.body;
  if (!task) return res.status(400).json({ error: "task is required" });

  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });

  const emit = (event, data) => {
    res.write(`event: ${event}\ndata: ${JSON.stringify(data ?? {})}\n\n`);
  };

  supervisorAgent(task, emit)
    .then(() => res.end())
    .catch((err) => {
      emit("error", { message: err.message });
      res.end();
    });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
