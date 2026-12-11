import type { Request, Response } from "express";
import mongoose from "mongoose";
import { Task } from "../models/task.models.js";
import {
    createTaskSchema,
    updateTaskSchema,
    taskQuerySchema,
} from "../schemas/task.schema.js";

export const getTasks = async (req: Request, res: Response) => {
    const result = taskQuerySchema.safeParse(req.query);

    if (!result.success) {
        res.status(400).json({ message: "Invalid filters" });
        return;
    }

    const { search, status, category } = result.data;

    try {
        const filter: Record<string, unknown> = {
            user: res.locals.userId,
        };

        if (status) filter.status = status;
        if (category) filter.category = category;

        if (search) {
            const escaped = search.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            filter.$or = [
                { title: { $regex: escaped, $options: "i" } },
                { description: { $regex: escaped, $options: "i" } },
            ];
        }

        const tasks = await Task.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json({ tasks });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to retrieve tasks" });
    }
};

export const createTask = async (req: Request, res: Response) => {
    const result = createTaskSchema.safeParse(req.body);

    if (!result.success) {
        res.status(400).json({
            message: "Invalid task details",
            errors: result.error.issues,
        });
        return;
    }

    try {
        const task = await Task.create({
            ...result.data,
            user: res.locals.userId,
        });

        res.status(201).json({
            message: "Task created successfully",
            task,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to create task" });
    }
};

export const getTask = async (req: Request, res: Response) => {
    const { id } = req.params;

    if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
        res.status(400).json({ message: "Invalid task ID" });
        return;
    }

    try {
        const task = await Task.findOne({
            _id: id,
            user: res.locals.userId,
        });

        if (!task) {
            res.status(404).json({ message: "Task not found" });
            return;
        }

        res.status(200).json({ task });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to retrieve task" });
    }
};

export const updateTask = async (req: Request, res: Response) => {
    const { id } = req.params;

    if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
        res.status(400).json({ message: "Invalid task ID" });
        return;
    }

    const result = updateTaskSchema.safeParse(req.body);

    if (!result.success) {
        res.status(400).json({
            message: "Invalid task details",
            errors: result.error.issues,
        });
        return;
    }

    try {
        const task = await Task.findOneAndUpdate(
            {
                _id: id,
                user: res.locals.userId,
            },
            { $set: result.data },
            { new: true, runValidators: true }
        );

        if (!task) {
            res.status(404).json({ message: "Task not found" });
            return;
        }

        res.status(200).json({
            message: "Task updated successfully",
            task,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to update task" });
    }
};

export const deleteTask = async (req: Request, res: Response) => {
    const { id } = req.params;

    if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
        res.status(400).json({ message: "Invalid task ID" });
        return;
    }

    try {
        const task = await Task.findOneAndDelete({
            _id: id,
            user: res.locals.userId,
        });

        if (!task) {
            res.status(404).json({ message: "Task not found" });
            return;
        }

        res.status(200).json({
            message: "Task deleted successfully",
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to delete task" });
    }
};