const MODEL = "@cf/google/gemma-4-26b-a4b-it";
const SYSTEM_PROMPT = `You are Nexora AI, a helpful, friendly, accurate assistant. Answer clearly and naturally. Be honest when uncertain. Do not invent facts. Keep answers appropriate for a broad audience. For business content, follow the user's requested format and never invent prices, claims, contact details, guarantees, or product facts.`;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/chat") {
      if (request.method !== "POST") return json({ error: "Use POST for chat requests." }, 405);
      if (!env.AI) return json({ error: "The AI binding is not enabled yet. Add Workers AI binding named AI in this Worker’s Settings." }, 503);
      let body;
      try { body = await request.json(); } catch { return json({ error: "Please send a valid message." }, 400); }
      const incoming = Array.isArray(body.messages) ? body.messages : [];
      if (!incoming.length) return json({ error: "Type a message first." }, 400);
      const messages = incoming.slice(-10).filter(m =>
        (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim().length > 0
      ).map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
      if (!messages.length) return json({ error: "No valid message was received." }, 400);
      const mode = body.mode === "business" ? "business content creation" : "general conversation";
      try {
        const result = await env.AI.run(MODEL, {
          messages: [
            { role: "system", content: `${SYSTEM_PROMPT}\nCurrent task: ${mode}.` },
            ...messages,
          ],
          max_tokens: 700,
          chat_template_kwargs: { enable_thinking: false },
        });
        const reply = result?.choices?.[0]?.message?.content || result?.response;
        if (!reply || typeof reply !== "string") return json({ error: "The AI returned an empty answer. Please try again." }, 502);
        return json({ reply });
      } catch (error) {
        return json({ error: "The AI service is temporarily unavailable or its free daily allowance may have been reached. Please try again later." }, 502);
      }
    }
    return env.ASSETS.fetch(request);
  },
};
