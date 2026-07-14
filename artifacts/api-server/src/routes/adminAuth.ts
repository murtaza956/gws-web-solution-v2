import { Router, type IRouter } from "express";
import { AdminLoginBody, AdminLoginResponse, GetAdminMeResponse } from "@workspace/api-zod";
import { ADMIN_EMAIL, clearAdminSessionCookie, getAdminSession, setAdminSessionCookie } from "../lib/adminAuth";

const router: IRouter = Router();

router.post("/admin/login", async (req, res): Promise<void> => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { name, email } = parsed.data;
  if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
    res.status(401).json({ error: "That email is not authorized to access the admin panel." });
    return;
  }

  setAdminSessionCookie(res, { name, email: ADMIN_EMAIL });
  res.json(AdminLoginResponse.parse({ name, email: ADMIN_EMAIL }));
});

router.post("/admin/logout", async (_req, res): Promise<void> => {
  clearAdminSessionCookie(res);
  res.status(204).end();
});

router.get("/admin/me", async (req, res): Promise<void> => {
  const session = getAdminSession(req);
  if (!session) {
    res.status(401).json({ error: "Not signed in" });
    return;
  }
  res.json(GetAdminMeResponse.parse(session));
});

export default router;
