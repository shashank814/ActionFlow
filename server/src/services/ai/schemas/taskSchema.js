
import { z } from "zod";


// structure of an individual task
export const taskSchema = z.object({
  title: z.string().min(1).max(200),

  description: z.string().default(""),

  priority: z.enum(["low", "medium", "high"]),

  dueDate: z.string().nullable().default(null),

  assignee: z.string().nullable().default(null),

  sourceExcerpt: z.string().default(""),
});


// overall AI extraction response
export const extractionSchema = z.object({
  summary: z.string(),

  tasks: z.array(taskSchema),

  executionNotes: z.array(z.string()),
});
