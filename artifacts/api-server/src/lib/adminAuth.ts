import type { NextFunction, Request, Response } from "express";

export const ADMIN_EMAIL = "info@gwswebsolution.com";
export const ADMIN_SESSION_COOKIE = "gws_admin_session";

export interface AdminSessionPayload {
  name: string;
  email: string;
}

export function setAdminSessionCookie(res: Response, payload: AdminSessionPayload): void {
  res.cookie(ADMIN_SESSION_COOKIE, JSON.stringify(payload), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    signed: true,
    maxAge: 1000 * 60 * 60 * 24 * 30,
  });
}

export function clearAdminSessionCookie(res: Response): void {
  res.clearCookie(ADMIN_SESSION_COOKIE);
}

export function getAdminSession(req: Request): AdminSessionPayload | null {
  const raw = req.signedCookies?.[ADMIN_SESSION_COOKIE];
  if (typeof raw !== "string") {
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as AdminSessionPayload;
    if (parsed.email !== ADMIN_EMAIL) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const session = getAdminSession(req);
  if (!session) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
}
