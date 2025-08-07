import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
// Extend Express's Request type
export interface AuthenticatedRequest extends Request {
  userId?: string;
}

function decodeAuthToken(token: string): string | null {
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as {
      sub: string;
    };
    return payload.sub;
  } catch {
    return null;
  }
}

export function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Missing Authorization header" });
  }

  const token = authHeader.split(" ")[1]; // e.g., "Bearer test-token-user-123"

  const userId = decodeAuthToken(token);

  if (!userId) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }

  req.userId = userId;
  next();
}
