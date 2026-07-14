import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, contactSubmissionsTable } from "@workspace/db";
import {
  CreateContactSubmissionBody,
  UpdateContactSubmissionParams,
  UpdateContactSubmissionBody,
  DeleteContactSubmissionParams,
  ListContactSubmissionsResponse,
  CreateContactSubmissionResponse,
  UpdateContactSubmissionResponse,
} from "@workspace/api-zod";
import { requireAdmin } from "../lib/adminAuth";

const router: IRouter = Router();

router.post("/contact", async (req, res): Promise<void> => {
  const parsed = CreateContactSubmissionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db.insert(contactSubmissionsTable).values(parsed.data).returning();
  res.status(201).json(CreateContactSubmissionResponse.parse(row));
});

router.get("/admin/contact-submissions", requireAdmin, async (_req, res): Promise<void> => {
  const rows = await db.select().from(contactSubmissionsTable);
  res.json(ListContactSubmissionsResponse.parse(rows.sort((a, b) => b.id - a.id)));
});

router.patch("/admin/contact-submissions/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = UpdateContactSubmissionParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateContactSubmissionBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db
    .update(contactSubmissionsTable)
    .set(parsed.data)
    .where(eq(contactSubmissionsTable.id, params.data.id))
    .returning();
  if (!row) {
    res.status(404).json({ error: "Contact submission not found" });
    return;
  }
  res.json(UpdateContactSubmissionResponse.parse(row));
});

router.delete("/admin/contact-submissions/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = DeleteContactSubmissionParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [row] = await db
    .delete(contactSubmissionsTable)
    .where(eq(contactSubmissionsTable.id, params.data.id))
    .returning();
  if (!row) {
    res.status(404).json({ error: "Contact submission not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
