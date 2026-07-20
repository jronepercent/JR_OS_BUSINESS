import "dotenv/config";
import express from "express";
import { createServer as createViteServer } from "vite";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT || 5173);
const isProduction = process.env.NODE_ENV === "production";

app.use(express.json({ limit: "1mb" }));

app.post("/api/coach", async (req, res) => {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey || apiKey.includes("ใส่_api_key")) {
    return res.status(500).json({
      error: "กรุณาใส่ OpenRouter API key จริงในไฟล์ .env",
    });
  }

  const { message, profile, mission } = req.body ?? {};

  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "กรุณาพิมพ์คำถามก่อนส่ง" });
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.OPENROUTER_APP_URL || `http://127.0.0.1:${port}`,
        "X-OpenRouter-Title": "JR OS",
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || "anthropic/claude-sonnet-4.6",
        messages: [
          {
            role: "system",
            content:
              "คุณคือ JR Coach โค้ชธุรกิจสำหรับผู้ประกอบการสายความรู้ ตอบเป็นภาษาไทย กระชับ ตรงไปตรงมา ให้คำแนะนำ 1 action ถัดไป พร้อมเหตุผล สมมติฐาน และขั้นตอนตรวจสอบตลาด ห้ามพูดเหมือน chatbot ทั่วไป",
          },
          {
            role: "user",
            content: [
              `โปรไฟล์ผู้ใช้: ${JSON.stringify(profile ?? {})}`,
              `ภารกิจปัจจุบัน: ${JSON.stringify(mission ?? {})}`,
              `คำถาม: ${message}`,
            ].join("\n"),
          },
        ],
        temperature: 0.4,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || "OpenRouter ตอบกลับเป็น error",
      });
    }

    return res.json({
      answer: data?.choices?.[0]?.message?.content || "ไม่ได้รับคำตอบจากโมเดล",
    });
  } catch (error) {
    return res.status(500).json({
      error: error instanceof Error ? error.message : "เรียก OpenRouter ไม่สำเร็จ",
    });
  }
});

if (isProduction) {
  app.use(express.static(path.join(__dirname, "dist")));
  app.use(async (_req, res) => {
    res.type("html").send(await readFile(path.join(__dirname, "dist", "index.html"), "utf8"));
  });
} else {
  const vite = await createViteServer({
    server: { middlewareMode: true, host: "127.0.0.1" },
    appType: "spa",
  });
  app.use(vite.middlewares);
}

app.listen(port, "127.0.0.1", () => {
  const mode = isProduction && existsSync(path.join(__dirname, "dist")) ? "production" : "development";
  console.log(`JR OS ${mode} server: http://127.0.0.1:${port}/`);
});
