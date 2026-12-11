import { z } from "zod";

export const repeatSchema = z.object({
    enabled: z.boolean(),
    cycle: z.enum(["daily", "weekly", "monthly"]),
    interval: z.number().int().min(1).max(30),
    days: z
        .array(z.enum(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]))
        .max(7),
}).strict();

export const createTaskSchema = z.object({
    title: z.string().trim().min(1).max(120),
    description: z.string().trim().max(2000).optional(),
    status: z.enum(["pending", "completed"]).optional(),
    color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
    category: z.string().trim().min(1).max(50).optional(),
    dueDate: z.iso.datetime().nullable().optional(),
    repeat: repeatSchema.optional(),
}).strict();

export const updateTaskSchema = createTaskSchema
    .partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        "At least one field must be provided"
    );

export const taskQuerySchema = z.object({
    search: z.string().trim().max(120).optional(),
    status: z.enum(["pending", "completed"]).optional(),
    category: z.string().trim().max(50).optional(),
});