import { extractParams, verifySolution } from "altcha-lib";
import type { Payload } from "altcha-lib/types";
import { generateHmacKey } from "@/app/utils/hmac-key";

// Signatures already used, with their expiry. In memory: enough for a single
// instance, to be moved to a shared store if the site ever runs on several.
const usedSignatures = new Map<string, number>();

// True only once per solved challenge, so that it can't be replayed
export async function verifyCaptchaToken(captcha: string) {
  if (!(await verifySolution(captcha, generateHmacKey()))) return false;

  const { signature } = JSON.parse(atob(captcha)) as Payload;
  const expires = Number(extractParams(captcha).expires) * 1000;
  if (!expires) return false;

  const now = Date.now();
  for (const [used, usedExpires] of usedSignatures)
    if (usedExpires < now) usedSignatures.delete(used);

  if (usedSignatures.has(signature)) return false;
  usedSignatures.set(signature, expires);
  return true;
}
