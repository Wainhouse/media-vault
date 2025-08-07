// lib/jwt.ts
import jwt from "jsonwebtoken";

export function signToken(userId: string) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET!, {
    expiresIn: "1h",
  });
}

export function verifyToken(token: string): string | null {
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as {
      sub: string;
    };
    return payload.sub;
  } catch {
    return null;
  }
}
