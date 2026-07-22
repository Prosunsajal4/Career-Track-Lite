const { Router } = require("express");
const auth = require("../middleware/auth");

const router = Router();
router.use(auth);

router.post("/analyze", async (req, res) => {
  try {
    const { jobDescription } = req.body;

    if (!jobDescription) {
      return res.status(400).json({ error: "Job description is required" });
    }

    const apiKey = process.env.AI_API_KEY;

    if (!apiKey) {
      return res.status(503).json({ error: "AI service not configured" });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a career assistant. Analyze job descriptions and provide helpful insights.",
          },
          {
            role: "user",
            content: `Analyze this job description and provide:
1. A brief summary (2-3 sentences)
2. Key required skills (bullet list)
3. Preparation topics for interview (bullet list)
4. Important keywords to include in resume
5. Three possible interview questions

Job Description:
${jobDescription}`,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      return res.status(502).json({ error: "AI service error" });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return res.status(502).json({ error: "Empty response from AI" });
    }

    res.json({ analysis: content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to analyze job description" });
  }
});

module.exports = router;
