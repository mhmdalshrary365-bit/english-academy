// Exchanges the secret Azure Speech key for a short-lived (10 minute) token for the browser.
import { checkCode, noStore } from "./_auth.js";

export default async function handler(req, res) {
  noStore(res);
  if (!checkCode(req)) return res.status(401).json({ error: "code" });
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;
  if (!key || !region) return res.status(503).json({ error: "not_configured" });
  try {
    const r = await fetch(`https://${region}.api.cognitive.microsoft.com/sts/v1.0/issueToken`, {
      method: "POST",
      headers: { "Ocp-Apim-Subscription-Key": key, "Content-Length": "0" },
    });
    if (!r.ok) return res.status(502).json({ error: "azure_" + r.status });
    const token = await r.text();
    res.status(200).json({ token, region });
  } catch (e) {
    res.status(502).json({ error: "azure_unreachable" });
  }
}
