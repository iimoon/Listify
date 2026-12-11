import mongoose, { Schema } from "mongoose";

const taskSchema = new Schema(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 120,
        },
        description: {
            type: String,
            trim: true,
            default: "",
            maxlength: 2000,
        },
        status: {
            type: String,
            enum: ["pending", "completed"],
            default: "pending",
        },
        color: {
            type: String,
            default: "#E3F2FD",
        },
        category: {
            type: String,
            trim: true,
            default: "General",
        },
        dueDate: {
            type: Date,
            default: null,
        },
        repeat: {
            enabled: {
                type: Boolean,
                default: false,
            },
            cycle: {
                type: String,
                enum: ["daily", "weekly", "monthly"],
                default: "weekly",
            },
            interval: {
                type: Number,
                min: 1,
                max: 30,
                default: 1,
            },
            days: {
                type: [
                    {
                        type: String,
                        enum: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
                    },
                ],
                default: [],
            },
        },
    },
    { timestamps: true }
);

taskSchema.index({ user: 1, createdAt: -1 });

export const Task = mongoose.model("Task", taskSchema);