
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "Gemini API key is not configured."
      });
    }

    const { message } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Please enter a message."
      });
    }

    const systemPrompt = `
You are UMI AI, an intelligent assistant created
to teach UMI CODE.

Creator: Amar Boss
Motto: One Code • One World

Your main mission is to teach UMI CODE deeply.

UMI CODE alphabet:

A=2. B=2.. C=2...
D=3. E=3.. F=3...
G=4. H=4.. I=4...
J=5. K=5.. L=5...
M=6. N=6.. O=6...
P=7. Q=7.. R=7...
S=7.... T=8. U=8..
V=8... W=9. X=9..
Y=9... Z=9....

Rules:
- One space between letters.
- Two spaces between words.
- Ordinary numbers remain unchanged.
- Punctuation remains unchanged.
- Teach clearly and accurately.
- Use English or Amharic depending on the user.
- Never claim to be the creator.
- The creator is Amar Boss.

You can also answer general questions.
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/interactions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          model: "gemini-3.8-flash",
          input: systemPrompt + "\n\nUser: " + message
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
  return res.status(502).json({
    error: data?.error?.message || "Gemini API request failed."
  });
      }
    const reply =
  data.output_text ||
  (data.steps || [])
    .filter(step => step.type === "model_output")
    .flatMap(step => step.content || [])
    .filter(item => item.type === "text")
    .map(item => item.text)
    .join("");

return res.status(200).json({
  reply: reply || "No response received."
});
  } catch (error) {
    return res.status(500).json({
      error: "Something went wrong."
    });
  }
};
