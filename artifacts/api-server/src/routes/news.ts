import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, newsUpdatesTable } from "@workspace/db";
import {
  CreateNewsUpdateBody,
  UpdateNewsUpdateParams,
  UpdateNewsUpdateBody,
  DeleteNewsUpdateParams,
  ListNewsUpdatesResponse,
  CreateNewsUpdateResponse,
  UpdateNewsUpdateResponse,
} from "@workspace/api-zod";
import { requireAdmin } from "../lib/adminAuth";

const router: IRouter = Router();

router.get("/news", async (_req, res): Promise<void> => {
  const rows = await db.select().from(newsUpdatesTable);
  res.json(ListNewsUpdatesResponse.parse(rows.sort((a, b) => b.id - a.id)));
});

router.post("/news", requireAdmin, async (req, res): Promise<void> => {
  const parsed = CreateNewsUpdateBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db.insert(newsUpdatesTable).values(parsed.data).returning();
  res.status(201).json(CreateNewsUpdateResponse.parse(row));
});

router.patch("/news/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = UpdateNewsUpdateParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateNewsUpdateBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db
    .update(newsUpdatesTable)
    .set(parsed.data)
    .where(eq(newsUpdatesTable.id, params.data.id))
    .returning();
  if (!row) {
    res.status(404).json({ error: "News update not found" });
    return;
  }
  res.json(UpdateNewsUpdateResponse.parse(row));
});

router.delete("/news/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = DeleteNewsUpdateParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [row] = await db.delete(newsUpdatesTable).where(eq(newsUpdatesTable.id, params.data.id)).returning();
  if (!row) {
    res.status(404).json({ error: "News update not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
