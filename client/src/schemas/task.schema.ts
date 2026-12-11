import { z } from "zod";

export const taskSchema = z.object({
    title: z
        .string()
        .trim()
        .min(1, "Task title is required")
        .max(120, "Title is too long"),

    description: z
        .string()
        .trim()
        .max(1000, "Description is too long"),

    color: z
        .string()
        .regex(/^#[0-9a-fA-F]{6}$/, "Invalid color"),

    category: z
        .string()
        .trim()
        .min(1, "Category is required")
        .max(50),

    status: z.enum(["pending", "completed"]),

    dueDate: z.union([
        z.literal(""),
        z.iso.date(),
    ]),

    repeat: z.object({
        enabled: z.boolean(),
        cycle: z.enum(["daily", "weekly", "monthly"]),
        interval: z.number().int().min(1).max(30),
        days: z
            .array(z.string().refine(
                (day) => ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].includes(day),
                "Invalid weekday"
            ))
            .max(7),
    }),
});

export type TaskFormValues = z.infer<typeof taskSchema>;