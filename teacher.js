// The AI teacher: forwards the page's prompt to Claude through the official Anthropic SDK.
import Anthropic from "@anthropic-ai/sdk";
import { checkCode, noStore } from "./_auth.js";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment
const MODEL = process.env.CLAUDE_MODEL || "claude-opus-5-5";
// Server-side refusal fallbacks exist for these model families.
const HAS_FALLBACK = /^claude-(opus-5|fable-5|sonnet-5-5)/.test(MODEL);
const SYSTEM =
  "You are the teaching engine of a private English-learning app for an Arabic-speaking adult. " +
  "Follow the instructions inside the user's message exactly. When they ask for JSON, reply with only the JSON value, no code fences.";

function cleanMessages(m) {
  if (!Array.isArray(m) || !m.length || m.length > 40) return null;
  let total = 0;
  const out = [];
  for (const x of m) {
    if (!x || (x.role !== "user" && x.role !== "assistant") || typeof x.content !== "string") return null;
    total += x.content.length;
    out.push({ role: x.role, content: x.content });
  }
  if (total > 80000 || out[out.length - 1].role !== "user") return null;
  return out;
}

export default async function handler(req, res) {
  noStore(res);
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (!checkCode(req)) return res.status(401).json({ error: "code" });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: "not_configured" });
  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const messages = cleanMessages(body.messages);
  if (!messages) return res.status(400).json({ error: "bad_request" });
  const tier = body.tier === "complex" || body.tier === "quick" ? body.tier : "default";
  const params = {
    model: MODEL,
    max_tokens: tier === "complex" ? 16000 : 4000,
    output_config: { effort: tier === "complex" ? "high" : tier === "quick" ? "low" : "medium" },
    system: SYSTEM,
    messages,
  };
  try {
    const r = HAS_FALLBACK
      ? await client.beta.messages.create({ ...params, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" })
      : await client.messages.create(params);
    if (r.stop_reason === "refusal") return res.status(422).json({ error: "refusal" });
    const text = r.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    res.status(200).json({ text, truncated: r.stop_reason === "max_tokens" });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "rate_limited" });
    if (e instanceof Anthropic.AuthenticationError) return res.status(503).json({ error: "bad_key" });
    if (e instanceof Anthropic.APIConnectionError) return res.status(502).json({ error: "unreachable" });
    if (e instanceof Anthropic.APIError) return res.status(502).json({ error: "api_" + (e.status || "error") });
    res.status(500).json({ error: "server" });
  }
}
