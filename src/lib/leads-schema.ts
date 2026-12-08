import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const leads = pgTable("leads", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull(),
  source: text("source").notNull(),
  tier: text("tier"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;

const baseInsertSchema = createInsertSchema(leads, {
  email: z.string().trim().email("Enter a valid email address").max(320),
  source: z.enum(["hero", "demo", "pricing", "final-cta"]),
  tier: z
    .enum(["One-Time Audit", "Monitoring", "Portfolio"])
    .nullish(),
});

export const leadInsertSchema = baseInsertSchema
  .extend({
    hp: z.string().max(0).optional(),
  })
  .omit({ hp: true });
