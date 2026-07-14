import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, videoTestimonialsTable } from "@workspace/db";
import {
  CreateVideoTestimonialBody,
  UpdateVideoTestimonialParams,
  UpdateVideoTestimonialBody,
  DeleteVideoTestimonialParams,
  ListVideoTestimonialsResponse,
  CreateVideoTestimonialResponse,
  UpdateVideoTestimonialResponse,
} from "@workspace/api-zod";
import { requireAdmin } from "../lib/adminAuth";

const router: IRouter = Router();

router.get("/video-testimonials", async (_req, res): Promise<void> => {
  const rows = await db
    .select()
    .from(videoTestimonialsTable)
    .orderBy(videoTestimonialsTable.sortOrder, videoTestimonialsTable.id);
  res.json(ListVideoTestimonialsResponse.parse(rows));
});

router.post("/video-testimonials", requireAdmin, async (req, res): Promise<void> => {
  const parsed = CreateVideoTestimonialBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db.insert(videoTestimonialsTable).values(parsed.data).returning();
  res.status(201).json(CreateVideoTestimonialResponse.parse(row));
});

router.patch("/video-testimonials/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = UpdateVideoTestimonialParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateVideoTestimonialBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db
    .update(videoTestimonialsTable)
    .set(parsed.data)
    .where(eq(videoTestimonialsTable.id, params.data.id))
    .returning();
  if (!row) {
    res.status(404).json({ error: "Video testimonial not found" });
    return;
  }
  res.json(UpdateVideoTestimonialResponse.parse(row));
});

router.delete("/video-testimonials/:id", requireAdmin, async (req, res): Promise<void> => {
  const params = DeleteVideoTestimonialParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [row] = await db
    .delete(videoTestimonialsTable)
    .where(eq(videoTestimonialsTable.id, params.data.id))
    .returning();
  if (!row) {
    res.status(404).json({ error: "Video testimonial not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
