// Logs only the message and code of an error: axios and nodemailer errors carry
// the whole request, including the API key or the SMTP credentials
export function logError(context: string, error: unknown) {
  const { message, code } = (error ?? {}) as { message?: string; code?: string };
  console.error(`${context}:`, message ?? "Unknown error", code ?? "");
}
