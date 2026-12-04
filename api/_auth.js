// Shared helpers for API routes
import { createHash, timingSafeEqual } from "node:crypto";

const h = (s) => createHash("sha256").update(String(s)).digest();

export function checkCode(req) {
  const want = process.env.APP_PASSCODE;
  if (!want) return true;
  const got = req.headers["x-app-code"] || "";
  return timingSafeEqual(h(got), h(want));
}

export function noStore(res) {
  res.setHeader("Cache-Control", "no-store");
}
