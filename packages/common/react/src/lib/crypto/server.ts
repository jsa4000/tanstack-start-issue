import crypto from "node:crypto";

const TOKEN_LENGTH = 64;

export function generateToken(size = TOKEN_LENGTH): string {
  return crypto.randomBytes(size).toString("hex").normalize();
}
