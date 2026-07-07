import express from "express";
import twilio from "twilio";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();

router.post("/", async (req, res) => {
  const incomingMsg = req.body.Body;
  const from = req.body.From;

  try {
    const apiUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + process.env.GEMINI_API_KEY;

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: `You are ArogyaBot, a friendly Indian government public health assistant. Only answer health-related questions. Use simple language. Keep responses short and concise — under 150 words. If symptoms sound serious, advise consulting a doctor.` }]
        },
        contents: [{ role: "user", parts: [{ text: incomingMsg }] }]
      })
    });

    const data = await response.json();
    const reply = data.candidates[0].content.parts[0].text;

    const twiml = new twilio.twiml.MessagingResponse();
    twiml.message(reply);

    res.type("text/xml").send(twiml.toString());
  } catch (error) {
    console.error("WhatsApp error:", error.message);
    const twiml = new twilio.twiml.MessagingResponse();
    twiml.message("Sorry, I couldn't process your request. Please try again.");
    res.type("text/xml").send(twiml.toString());
  }
});

export default router;