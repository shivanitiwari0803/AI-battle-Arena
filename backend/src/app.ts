import express from "express";
import useGraph from "./services/graph.ai.service.js"
import fs from "fs";
import path from "path";

const app = express()
app.use(express.json())

const HISTORY_FILE = path.join(process.cwd(), "history.json");

const getHistory = () => {
  if (!fs.existsSync(HISTORY_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(HISTORY_FILE, "utf-8"));
  } catch (e) {
    return [];
  }
};

const saveHistory = (record: any) => {
  const history = getHistory();
  history.unshift(record);
  fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2));
};

// Simple CORS middleware
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

app.get("/health", (req,res)=>{
    res.status(200).json({
        status : "ok"
    })
})

app.get("/history", (req, res) => {
  res.json(getHistory());
});

app.post("/archive", (req, res) => {
  fs.writeFileSync(HISTORY_FILE, JSON.stringify([]));
  res.json({ success: true });
});

app.post("/use-graph", async (req, res) => {
  try {
    const { userMessage } = req.body;

    if (!userMessage) {
      return res.status(400).json({ error: "userMessage required" });
    }

    const result = await useGraph(userMessage);

    saveHistory({
      id: Date.now().toString(),
      prompt: userMessage,
      result,
      timestamp: new Date().toISOString()
    });

    res.json({ result });
  } catch (error) {
    console.error("error occurred:", error);
    res.status(500).json({ error: error.message });
  }
});

export default app 