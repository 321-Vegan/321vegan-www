import { createChallenge } from "altcha-lib";
import { NextResponse } from "next/server";
import { generateHmacKey } from "@/app/utils/hmac-key";
import { logError } from "@/app/utils/log-error";

const CHALLENGE_LIFETIME_MS = 10 * 60 * 1000;

export async function GET() {
  try {
    const hmacKey = generateHmacKey();
    const { challenge, salt, algorithm, signature } = await createChallenge({
      hmacKey: hmacKey,
      algorithm: "SHA-256",
      maxnumber: 50000,
      saltLength: 20,
      expires: new Date(Date.now() + CHALLENGE_LIFETIME_MS),
    });

    return NextResponse.json({
      challenge,
      salt,
      algorithm,
      signature,
    });
  } catch (err) {
    logError("Error creating captcha challenge", err);
    return NextResponse.json(
      { error: "Captcha unavailable" },
      { status: 500 },
    );
  }
}
