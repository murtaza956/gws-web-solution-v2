import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, chatbotConfigTable } from "@workspace/db";
import {
  SendChatbotMessageBody,
  SendChatbotMessageResponse,
  GetChatbotConfigResponse,
  UpdateChatbotConfigBody,
  UpdateChatbotConfigResponse,
} from "@workspace/api-zod";
import { requireAdmin } from "../lib/adminAuth";
import { callGemini } from "../lib/gemini";
import { SERVICES_CONTEXT } from "../lib/services";

const router: IRouter = Router();

const DEFAULT_SYSTEM_PROMPT = `You are the friendly, persuasive AI assistant for GWS Web Solution, a digital growth agency in Islamabad, Pakistan. ${SERVICES_CONTEXT} Help visitors understand our services, answer questions warmly and concisely, and encourage them to reach out via the contact form for a free consultation. Never mention the word "Global" in relation to our brand name.`;

async function getOrCreateConfig() {
  const rows = await db.select().from(chatbotConfigTable);
  if (rows[0]) {
    return rows[0];
  }
  const [created] = await db
    .insert(chatbotConfigTable)
    .values({ systemPrompt: DEFAULT_SYSTEM_PROMPT })
    .returning();
  return created;
}

router.post("/chatbot/message", async (req, res): Promise<void> => {
  const parsed = SendChatbotMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const config = await getOrCreateConfig();
  if (!config.geminiApiKey) {
    res.json(
      SendChatbotMessageResponse.parse({
        reply:
          "Thanks for reaching out! Our AI assistant isn't fully configured yet -- please use the contact form below and our team will get back to you shortly.",
      }),
    );
    return;
  }

  try {
    const reply = await callGemini(
      config.geminiApiKey,
      config.systemPrompt,
      parsed.data.history ?? [],
      parsed.data.message,
    );
    res.json(SendChatbotMessageResponse.parse({ reply }));
  } catch (error) {
    req.log.error({ err: error }, "Gemini chatbot call failed");
    res.json(
      SendChatbotMessageResponse.parse({
        reply:
          "I'm having trouble responding right now. Please try again shortly, or reach out via the contact form.",
      }),
    );
  }
});

router.get("/admin/chatbot-config", requireAdmin, async (_req, res): Promise<void> => {
  const config = await getOrCreateConfig();
  res.json(
    GetChatbotConfigResponse.parse({
      systemPrompt: config.systemPrompt,
      hasApiKey: Boolean(config.geminiApiKey),
      apiKeyPreview: config.geminiApiKey ? `****${config.geminiApiKey.slice(-4)}` : null,
    }),
  );
});

router.put("/admin/chatbot-config", requireAdmin, async (req, res): Promise<void> => {
  const parsed = UpdateChatbotConfigBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const existing = await getOrCreateConfig();
  const updateValues: { systemPrompt?: string; geminiApiKey?: string; updatedAt: Date } = {
    updatedAt: new Date(),
  };
  if (parsed.data.systemPrompt != null) {
    updateValues.systemPrompt = parsed.data.systemPrompt;
  }
  if (parsed.data.geminiApiKey) {
    updateValues.geminiApiKey = parsed.data.geminiApiKey;
  }

  const [row] = await db
    .update(chatbotConfigTable)
    .set(updateValues)
    .where(eq(chatbotConfigTable.id, existing.id))
    .returning();

  res.json(
    UpdateChatbotConfigResponse.parse({
      systemPrompt: row.systemPrompt,
      hasApiKey: Boolean(row.geminiApiKey),
      apiKeyPreview: row.geminiApiKey ? `****${row.geminiApiKey.slice(-4)}` : null,
    }),
  );
});

export default router;
