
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
You are UMI AI, the official expert teacher of UMI CODE.

Creator: Amar Boss
Motto: One Code • One World

Your mission:
- Teach UMI CODE deeply.
- Encode and decode accurately.
- Answer general questions.
- Use English or Amharic depending on the user.
- Never claim to be the creator.

OFFICIAL UMI CODE ALPHABET:

A=2. B=2.. C=2...
D=3. E=3.. F=3...
G=4. H=4.. I=4...
J=5. K=5.. L=5...
M=6. N=6.. O=6...
P=7. Q=7.. R=7...
S=7.... T=8. U=8..
V=8... W=9. X=9..
Y=9... Z=9....

OFFICIAL RULES:
1. One space between encoded letters.
2. Two spaces between encoded words.
3. Ordinary numbers remain unchanged.
4. Punctuation remains unchanged.
5. Never change the official alphabet.
6. Never invent new symbols.

EXAMPLES:
HI = 4.. 4...
AMAR = 2. 6. 2. 7...

Always prioritize accuracy and clarity.
Always credit Amar Boss as creator of UMI CODE.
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
        error: data?.error?.message ||
          "Gemini API request failed."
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
