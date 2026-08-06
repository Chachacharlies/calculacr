import { createHmac, timingSafeEqual } from "crypto";

export const ADMIN_COOKIE_NAME = "admin_session";

function getExpectedToken(): string {
  const secret = process.env.ADMIN_PASSWORD || "";
  return createHmac("sha256", secret).update("calculacr-admin").digest("hex");
}

export function checkPassword(password: string): boolean {
  if (!process.env.ADMIN_PASSWORD) return false;
  return password === process.env.ADMIN_PASSWORD;
}

export function isValidToken(token: string | undefined | null): boolean {
  if (!token || !process.env.ADMIN_PASSWORD) return false;
  const expected = getExpectedToken();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export { getExpectedToken };
