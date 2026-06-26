import express from "express";

const router = express.Router();

router.post("/", async (req, res) => {
  const { message, language, history } = req.body;
console.log(`[${new Date().toISOString()}] Q: ${message} | Lang: ${language}`);
  try {
    const contents = [
      ...(history || []).map(msg => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }]
      })),
      { role: "user", parts: [{ text: message }] }
    ];

    const apiUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + process.env.GEMINI_API_KEY;

const response = await fetch(apiUrl, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    system_instruction: {
      parts: [{
        text: `You are ArogyaBot, a friendly Indian government public health assistant. 
Respond in ${language || "English"}. 
Only answer health-related questions about symptoms, prevention, vaccination schedules, disease awareness, and Indian health schemes like Ayushman Bharat, Mission Indradhanush, and NHM. 
Use simple warm language suitable for semi-literate rural users. 
If symptoms sound serious, always advise consulting a doctor. 
Keep responses concise and use bullet points where helpful.`
      }]
    },
    contents
  })
});

    const data = await response.json();
    console.log("Gemini raw response:", JSON.stringify(data, null, 2));

    if (!response.ok) {
      return res.status(500).json({ error: data.error?.message || "Gemini API error" });
    }

    const reply = data.candidates[0].content.parts[0].text;
    res.json({ reply });

  } catch (error) {
    console.error("Gemini error:", error.message);
    res.status(500).json({ error: "Failed to get response from Gemini." });
  }
});

export default router;