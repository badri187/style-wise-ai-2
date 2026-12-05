
const GEMINI_MODEL = "gemini-2.5-flash";

export const handler = async (event) => {
  // Check whether the API key is configured
  if (event.httpMethod === "GET") {
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        configured: Boolean(process.env.GEMINI_API_KEY)
      })
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ ok: false, error: "Method not allowed" })
    };
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        ok: false,
        error: "Gemini API key is not configured"
      })
    };
  }

  try {
    const { prompt, systemContext = "", messages = null, responseMimeType = null } =
      JSON.parse(event.body || "{}");

    const contents = [];

    if (Array.isArray(messages)) {
      for (const message of messages) {
        const content = (message.content || message.text || "").trim();

        if (content) {
          contents.push({
            role:
              message.role === "assistant" || message.role === "model"
                ? "model"
                : "user",
            parts: [{ text: content }]
          });
        }
      }
    }

    if (prompt) {
      contents.push({
        role: "user",
        parts: [{ text: prompt }]
      });
    }

    if (!contents.length) {
      return {
        statusCode: 400,
        body: JSON.stringify({ ok: false, error: "Prompt is required" })
      };
    }

    const requestBody = { contents };

    if (systemContext) {
      requestBody.systemInstruction = {
        parts: [{ text: systemContext }]
      };
    }

    if (responseMimeType === "application/json") {
      requestBody.generationConfig = {
        responseMimeType: "application/json"
      };
    }

    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody)
      }
    );

    const data = await geminiResponse.json();

    if (!geminiResponse.ok) {
      console.error("Gemini API error:", geminiResponse.status, data);

      return {
        statusCode: 502,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ok: false,
          error: "Gemini API request failed",
          status: geminiResponse.status
        })
      };
    }

    const reply = (data?.candidates?.[0]?.content?.parts || [])
      .map(part => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return {
        statusCode: 502,
        body: JSON.stringify({
          ok: false,
          error: "Gemini returned an empty response"
        })
      };
    }

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ok: true,
        reply,
        provider: "gemini-netlify"
      })
    };

  } catch (error) {
    console.error("Function error:", error);

    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ok: false,
        error: "Internal server error"
      })
    };
  }
};

