import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const videoTestimonialsTable = pgTable("video_testimonials", {
  id: serial("id").primaryKey(),
  clientName: text("client_name").notNull(),
  clientCompany: text("client_company").notNull(),
  videoUrl: text("video_url").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertVideoTestimonialSchema = createInsertSchema(videoTestimonialsTable).omit({
  id: true,
  createdAt: true,
});
export type InsertVideoTestimonial = z.infer<typeof insertVideoTestimonialSchema>;
export type VideoTestimonial = typeof videoTestimonialsTable.$inferSelect;
