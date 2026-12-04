// Tells the page which services are configured. Never returns secrets.
import { noStore } from "./_auth.js";

export default function handler(req, res) {
  noStore(res);
  res.status(200).json({
    passcode: !!process.env.APP_PASSCODE,
    azure: !!(process.env.AZURE_SPEECH_KEY && process.env.AZURE_SPEECH_REGION),
    teacher: !!process.env.ANTHROPIC_API_KEY,
    eleven: !!process.env.ELEVENLABS_API_KEY,
    voice: process.env.AZURE_TTS_VOICE || "en-US-AvaMultilingualNeural",
  });
}
