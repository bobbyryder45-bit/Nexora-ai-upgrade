const MODEL = "@cf/google/gemma-4-26b-a4b-it";
const SYSTEM_PROMPT = `You are Nexora AI, a helpful, friendly, accurate assistant. Answer clearly and naturally. Be honest when uncertain. Do not invent facts. Keep answers appropriate for a broad audience. For business content, follow the user's requested format and never invent prices, claims, contact details, guarantees, or product facts.`;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return json({ ok: true, aiConfigured: Boolean(env.AI) });
    }

    if (url.pathname === "/api/chat") {
      if (request.method !== "POST") return json({ error: "Use POST for chat requests." }, 405);
      if (!env.AI) return json({ error: "Workers AI is not configured. Add a Workers AI binding named AI in this Worker and redeploy." }, 503);

      const contentLength = Number(request.headers.get("content-length") || 0);
      if (contentLength > 30000) return json({ error: "That message is too large. Please shorten it and try again." }, 413);

      let body;
      try { body = await request.json(); }
      catch { return json({ error: "Please send a valid message." }, 400); }

      const incoming = Array.isArray(body.messages) ? body.messages : [];
      if (!incoming.length) return json({ error: "Type a message first." }, 400);

      const messages = incoming.slice(-10).filter(m =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" && m.content.trim().length > 0
      ).map(m => ({ role: m.role, content: m.content.trim().slice(0, 2000) }));

      if (!messages.length || messages[messages.length - 1].role !== "user") {
        return json({ error: "Please send a new message to Nexora AI." }, 400);
      }

      const mode = body.mode === "business" ? "business content creation" : "general conversation";
      try {
        const result = await env.AI.run(MODEL, {
          messages: [
            { role: "system", content: `${SYSTEM_PROMPT}\nCurrent task: ${mode}.` },
            ...messages,
          ],
          max_tokens: 700,
        });
        const reply = result?.choices?.[0]?.message?.content || result?.response;
        if (!reply || typeof reply !== "string") {
          return json({ error: "The AI returned an empty answer. Please try again." }, 502);
        }
        return json({ reply });
      } catch (error) {
        return json({ error: "The AI service is temporarily unavailable or its usage limit may have been reached. Please try again later." }, 502);
      }
    }

    return env.ASSETS.fetch(request);
  },
};
