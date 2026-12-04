// Shared helpers for the API routes (files starting with _ are not routes on Vercel).
import { createHash, timingSafeEqual } from "node:crypto";

const h = (s) => createHash("sha256").update(String(s)).digest();

/** True when the request carries the app passcode (or no passcode is configured). */
export function checkCode(req) {
  const want = process.env.APP_PASSCODE;
  if (!want) return true;
  const got = req.headers["x-app-code"] || "";
  return timingSafeEqual(h(got), h(want));
}

export function noStore(res) {
  res.setHeader("Cache-Control", "no-store");
}
