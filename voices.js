// Lists the ElevenLabs voices this account can use (for the comparison page) and the month's character usage.
import { checkCode, noStore } from "./_auth.js";

export default async function handler(req, res) {
  noStore(res);
  if (!checkCode(req)) return res.status(401).json({ error: "code" });
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) return res.status(503).json({ error: "not_configured" });
  const h = { "xi-api-key": key };
  try {
    const [vr, ur] = await Promise.all([
      fetch("https://api.elevenlabs.io/v2/voices?page_size=100&sort=name&sort_direction=asc", { headers: h }),
      fetch("https://api.elevenlabs.io/v1/user/subscription", { headers: h }).catch(() => null),
    ]);
    if (!vr.ok) return res.status(vr.status === 401 ? 402 : 502).json({ error: "voices_" + vr.status });
    const vj = await vr.json();
    const voices = (vj.voices || []).map((v) => ({
      id: v.voice_id,
      name: v.name,
      gender: (v.labels && v.labels.gender) || "",
      accent: (v.labels && v.labels.accent) || "",
      age: (v.labels && v.labels.age) || "",
      desc: String(v.description || (v.labels && (v.labels.descriptive || v.labels.description)) || "").slice(0, 160),
      preview: /^https:\/\//.test(v.preview_url || "") ? v.preview_url : "",
      category: v.category || "",
    }));
    let usage = null;
    if (ur && ur.ok) {
      const u = await ur.json();
      usage = { used: u.character_count, limit: u.character_limit, tier: u.tier, reset: u.next_character_count_reset_unix };
    }
    res.status(200).json({ voices, usage, model: process.env.ELEVENLABS_MODEL || "eleven_v3", defaultVoice: process.env.ELEVENLABS_VOICE_ID || "" });
  } catch (e) {
    res.status(502).json({ error: "unreachable" });
  }
}
