import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, portfolioProjectsTable } from "@workspace/db";
import {
  CreatePortfolioProjectBody,
  UpdatePortfolioProjectParams,
  UpdatePortfolioProjectBody,
  DeletePortfolioProjectParams,
  ListPortfolioProjectsResponse,
  CreatePortfolioProjectResponse,
  UpdatePortfolioProjectResponse,
} from "@workspace/api-zod";
import { requireAdmin } from "../lib/adminAuth";

const router: IRouter = Router();

router.get("/portfolio", async (_req, res): Promise<void> => {
  const rows = await db
    .select()
    .from(portfolioProjectsTable)
    .orderBy(portfolioProjectsTable.sortOrder, portfolioProjectsTable.id);
  res.json(ListPortfolioProjectsResponse.parse(rows));
});

router.post("/portfolio", requireAdmin, async (req, res): Promise<void> => {
  const parsed = CreatePortfolioProjectBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db.insert(portfolioProjectsTable).values(parsed.data).returning();
  res.status(201).json(CreatePortfolioProjectResponse.parse(row));
});

router.patch("/portfolio/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = UpdatePortfolioProjectParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdatePortfolioProjectBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db
    .update(portfolioProjectsTable)
    .set(parsed.data)
    .where(eq(portfolioProjectsTable.id, params.data.id))
    .returning();
  if (!row) {
    res.status(404).json({ error: "Portfolio project not found" });
    return;
  }
  res.json(UpdatePortfolioProjectResponse.parse(row));
});

router.delete("/portfolio/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = DeletePortfolioProjectParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [row] = await db
    .delete(portfolioProjectsTable)
    .where(eq(portfolioProjectsTable.id, params.data.id))
    .returning();
  if (!row) {
    res.status(404).json({ error: "Portfolio project not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
