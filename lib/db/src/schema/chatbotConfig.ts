import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";

export const chatbotConfigTable = pgTable("chatbot_config", {
  id: serial("id").primaryKey(),
  systemPrompt: text("system_prompt").notNull().default(""),
  geminiApiKey: text("gemini_api_key"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export type ChatbotConfigRow = typeof chatbotConfigTable.$inferSelect;
