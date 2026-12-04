// Realistic teacher voice: forwards text to ElevenLabs and returns MP3 audio.
// The ElevenLabs key stays here on the server; the browser only sends text + the passcode.
import { checkCode, noStore } from "./_auth.js";

const MAX_CHARS = 1500; // per request: keeps a single call (and its cost) small
const EXPRESSIVE = /^eleven_v[34]/; // models that understand audio tags like [laughs] or [excited]
const ID = /^[A-Za-z0-9]{8,40}$/;

export default async function handler(req, res) {
  noStore(res);
  if (req.method !== "POST") return res.status(405).json({ error: "method" });
  if (!checkCode(req)) return res.status(401).json({ error: "code" });
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) return res.status(503).json({ error: "not_configured" });

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  let text = String(body.text || "").trim();
  const voice = String(body.voice || process.env.ELEVENLABS_VOICE_ID || "");
  const speed = Math.min(1.2, Math.max(0.7, Number(body.speed) || 1));
  if (!text) return res.status(400).json({ error: "empty" });
  if (text.length > MAX_CHARS) return res.status(413).json({ error: "too_long" });
  if (!ID.test(voice)) return res.status(400).json({ error: "voice" });

  // Slow word drills use a model that documents the speed setting; everything else uses the expressive model.
  const main = process.env.ELEVENLABS_MODEL || "eleven_v3";
  const models = body.slow ? ["eleven_multilingual_v2"] : [...new Set([main, "eleven_v3", "eleven_multilingual_v2"])];

  let last = { status: 502, detail: "unreachable" };
  for (const model of models) {
    const t = EXPRESSIVE.test(model) ? text : text.replace(/\[[^\]]{1,40}\]\s*/g, "").trim();
    const settings = EXPRESSIVE.test(model) ? { stability: 0.5, similarity_boost: 0.75, speed } : { stability: 0.45, similarity_boost: 0.75, style: 0.25, use_speaker_boost: true, speed };
    for (const voice_settings of [settings, undefined]) {
      let r;
      try {
        r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, {
          method: "POST",
          headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
          body: JSON.stringify(voice_settings ? { text: t, model_id: model, voice_settings } : { text: t, model_id: model }),
        });
      } catch (e) {
        return res.status(502).json({ error: "unreachable" });
      }
      if (r.ok) {
        const buf = Buffer.from(await r.arrayBuffer());
        res.setHeader("Content-Type", "audio/mpeg");
        res.setHeader("X-Voice-Model", model);
        return res.status(200).send(buf);
      }
      const info = await r.json().catch(() => ({}));
      const status = (info.detail && info.detail.status) || "";
      // Account problems: no point trying another model.
      if (r.status === 401 || r.status === 429 || /quota|credit|limit|unusual_activity|payment/i.test(status)) {
        return res.status(r.status === 429 ? 429 : 402).json({ error: status || (r.status === 429 ? "rate_limited" : "auth"), message: (info.detail && info.detail.message) || "" });
      }
      last = { status: r.status, detail: status || r.status };
      if (r.status !== 422 && r.status !== 400) break; // 400/422: retry without voice settings, then the next model
    }
  }
  return res.status(502).json({ error: "elevenlabs_" + last.detail });
}
