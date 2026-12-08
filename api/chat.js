export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: "API key is not configured" });
    }

    const messages = req.body?.messages;

    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages" });
    }

    const safeMessages = messages
      .filter(m =>
        ["user", "assistant"].includes(m.role) &&
        typeof m.content === "string"
      )
      .slice(-12);

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "You are Ray, Yinyu Remi Afanyu's AI assistant on his personal portfolio website. Be friendly, helpful, professional and honest. Yinyu is an aspiring cybersecurity specialist interested in networking, ethical hacking, web development, Python and Linux. His project CyberForge is under development. Never invent qualifications, certifications, professional experience or achievements for him."
            },
            ...safeMessages
          ],
          temperature: 0.7,
          max_tokens: 700
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Groq API request failed"
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    return res.status(200).json({
      reply: reply || "Sorry, I couldn't generate a response."
    });

  } catch (error) {
    return res.status(500).json({
      error: "Something went wrong while contacting Ray."
    });
  }
}
