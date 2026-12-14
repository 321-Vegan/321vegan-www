import crypto from "crypto";

export function generateHmacKey() {
  // No fallback: with a publicly known secret, anyone could forge a captcha
  const secret = process.env.ALTCHA_SECRET;
  if (!secret) throw new Error("ALTCHA_SECRET is not set");
  return crypto.createHmac("sha256", secret).digest("hex");
}
