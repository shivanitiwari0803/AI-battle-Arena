import express from "express";
import useGraph from "./services/graph.ai.service.js"
import fs from "fs";
import path from "path";
import cors from "cors";

const app = express()
app.use(express.json())

app.use(cors({
  origin: (origin, callback) => {
    // Allow any origin to connect, which is safer for debugging deployment
    // but correctly handles the credentials requirement.
    callback(null, true);
  },
  credentials: true
}));

const HISTORY_FILE = path.join(process.cwd(), "history.json");

const getHistory = () => {
  try {
    if (!fs.existsSync(HISTORY_FILE)) return [];
    return JSON.parse(fs.readFileSync(HISTORY_FILE, "utf-8"));
  } catch (e) {
    console.error("Failed to read history:", e);
    return [];
  }
};

const saveHistory = (record: any) => {
  try {
    const history = getHistory();
    history.unshift(record);
    fs.writeFileSync(HISTORY_FILE, JSON.stringify(history, null, 2));
  } catch (e) {
    console.error("Failed to save history (environment might be read-only):", e);
  }
};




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
    res.status(500).json({ error: (error as Error).message });
  }
});

export default app 