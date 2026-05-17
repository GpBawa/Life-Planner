import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

app.use(express.json());

// API Routes
app.post("/api/generate-plan", async (req, res) => {
  try {
    const { goals, routine, habits, focus } = req.body;

    const prompt = `
      Create a personalized life plan based on the following:
      Goals: ${goals}
      Current Routine: ${routine}
      Habits to build: ${habits}
      Personal Growth Focus: ${focus}

      Return a JSON object that follows this structure:
      {
        "dailySchedule": [
          { "time": "6:00 AM", "activity": "Context-aware activity..." }
        ],
        "habitTracker": [
          { "habit": "Habit name", "why": "Explanation", "frequency": "Daily/Weekly" }
        ],
        "milestones": [
          { "period": "Week 1", "objective": "Specific milestone" }
        ],
        "weeklyFocus": "A theme for the week",
        "motivation": "A short, punchy motivational quote",
        "weeklyPlan": [
          { "day": "Monday", "task": "Primary objective for this day" },
          { "day": "Tuesday", "task": "Primary objective for this day" },
          { "day": "Wednesday", "task": "Primary objective for this day" },
          { "day": "Thursday", "task": "Primary objective for this day" },
          { "day": "Friday", "task": "Primary objective for this day" },
          { "day": "Saturday", "task": "Primary objective for this day" },
          { "day": "Sunday", "task": "Primary objective for this day" }
        ]
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            dailySchedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  time: { type: Type.STRING },
                  activity: { type: Type.STRING }
                },
                required: ["time", "activity"]
              }
            },
            habitTracker: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  habit: { type: Type.STRING },
                  why: { type: Type.STRING },
                  frequency: { type: Type.STRING }
                },
                required: ["habit", "why", "frequency"]
              }
            },
            milestones: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  period: { type: Type.STRING },
                  objective: { type: Type.STRING }
                },
                required: ["period", "objective"]
              }
            },
            weeklyFocus: { type: Type.STRING },
            motivation: { type: Type.STRING },
            weeklyPlan: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.STRING },
                  task: { type: Type.STRING }
                },
                required: ["day", "task"]
              }
            }
          },
          required: ["dailySchedule", "habitTracker", "milestones", "weeklyFocus", "motivation", "weeklyPlan"]
        }
      }
    });

    const plan = JSON.parse(response.text || "{}");
    res.json(plan);
  } catch (error: any) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate plan" });
  }
});

// Vite Middleware for Dev
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupVite();
