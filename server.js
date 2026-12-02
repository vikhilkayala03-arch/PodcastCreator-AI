require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/generate", async (req, res) => {
  const { topic, tone = "Conversational", duration = "5 minutes", hosts = "Two hosts" } = req.body || {};
  if (!topic || !String(topic).trim()) return res.status(400).json({ error: "Please enter a podcast topic." });

  if (!process.env.GEMINI_API_KEY) {
    return res.json({
      mode: "demo",
      script: makeDemoScript(String(topic).trim(), tone, duration, hosts)
    });
  }

  try {
    const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
    const prompt = `Create a polished podcast episode script. Topic: ${topic}. Tone: ${tone}. Target duration: ${duration}. Format: ${hosts}. Include an engaging title, short intro, natural host dialogue, 3 useful key points, and a concise outro. Make it speakable and avoid fabricated statistics. Return plain text with speaker labels.`;
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || "AI provider request failed");
    const script = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("\\n").trim();
    if (!script) throw new Error("The AI provider returned an empty response.");
    res.json({ mode: "ai", script });
  } catch (err) {
    res.status(502).json({ error: err.message || "Could not generate the script." });
  }
});

function makeDemoScript(topic, tone, duration, hosts) {
  return `EPISODE: ${topic}\\nTone: ${tone} • Target length: ${duration}\\n\\n[INTRO MUSIC]\\n\\nHOST 1: Welcome to PodcastCreator AI. Today, we're exploring ${topic}. Whether you're hearing about this for the first time or looking for a fresh perspective, you're in the right place.\\n\\nHOST 2: Absolutely. Let's make this topic simple, useful, and interesting. First, let's understand the big picture: what makes ${topic} worth paying attention to right now?\\n\\nHOST 1: The first important idea is context. Before jumping into details, think about the problem this topic is trying to solve and who it affects.\\n\\nHOST 2: The second idea is practical impact. A good way to understand ${topic} is to connect it to everyday decisions, real projects, and the questions people commonly ask.\\n\\nHOST 1: And our third takeaway is to stay curious. Explore reliable sources, test what you learn, and be open to changing your perspective when new evidence appears.\\n\\nHOST 2: Let's recap: understand the context, look for practical impact, and keep learning. Those three steps give you a strong starting point with ${topic}.\\n\\nHOST 1: Thanks for listening. If you enjoyed this episode, save it, share it, and join us for the next conversation.\\n\\nHOST 2: Until next time, keep asking better questions.\\n\\n[OUTRO MUSIC]`;
}

app.listen(PORT, () => console.log(`PodcastCreator AI running at http://localhost:${PORT}`));
