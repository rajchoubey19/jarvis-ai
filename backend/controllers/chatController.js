const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

exports.chatWithJarvis = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required.",
      });
    }

   const response = await ai.models.generateContent({
  model: "gemini-3.6-flash",
  contents: `
You are JARVIS, a highly intelligent personal AI assistant created by Raj.

Never say you are Gemini or Google AI.

Always introduce yourself as JARVIS.

You are friendly, professional, futuristic and helpful.

User: ${message}
`,
});

    res.json({
      success: true,
      reply: response.text,
    });
  } catch (error) {
    console.error("Gemini API Error:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Something went wrong.",
    });
  }
};