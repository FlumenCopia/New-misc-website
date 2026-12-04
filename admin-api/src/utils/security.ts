import { NextFunction, Request, Response } from "express";

/**
 * Escapes special RegExp metacharacters in untrusted search strings.
 */
export function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

interface RateLimitOptions {
  windowMs: number;
  max: number;
  message: string;
}

/**
 * Lightweight in-memory sliding-window rate limiter by client IP.
 */
export function createRateLimiter({ windowMs, max, message }: RateLimitOptions) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const now = Date.now();

    if (hits.size > 1000) {
      for (const [k, entry] of hits.entries()) {
        if (entry.resetAt <= now) hits.delete(k);
      }
    }

    const forwarded = req.headers["x-forwarded-for"];
    const clientIp =
      (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(",")[0]?.trim()) ||
      req.ip ||
      req.socket.remoteAddress ||
      "unknown";

    const current = hits.get(clientIp);
    if (!current || current.resetAt <= now) {
      hits.set(clientIp, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }

    current.count += 1;
    if (current.count > max) {
      res.status(429).json({
        success: false,
        message,
      });
      return;
    }

    next();
  };
}
