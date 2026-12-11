import { Pencil, Trash2 } from "lucide-react";
import type { Task } from "../types";

interface TaskCardProps {
    task: Task;
    onToggle: (task: Task) => void;
    onEdit: (task: Task) => void;
    onDelete: (task: Task) => void;
    busy?: boolean;
}

function getContrastColor(hex: string) {
    if (!/^#[0-9a-f]{6}$/i.test(hex)) {
        return "#000000";
    }

    const channels = [
        parseInt(hex.slice(1, 3), 16),
        parseInt(hex.slice(3, 5), 16),
        parseInt(hex.slice(5, 7), 16),
    ].map((channel) => {
        const value = channel / 255;

        return value <= 0.04045
            ? value / 12.92
            : Math.pow((value + 0.055) / 1.055, 2.4);
    });

    const luminance =
        channels[0] * 0.2126 +
        channels[1] * 0.7152 +
        channels[2] * 0.0722;

    return luminance > 0.179 ? "#000000" : "#ffffff";
}

export default function TaskCard({
    task,
    onToggle,
    onEdit,
    onDelete,
    busy = false,
}: TaskCardProps) {
    const completed = task.status === "completed";
    const textColor = getContrastColor(task.color);

    return (
        <article
            style={{
                backgroundColor: task.color,
                color: textColor,
            }}
            className="task-card flex items-center gap-4 rounded-lg px-4 py-4"
        >
            <input
                type="checkbox"
                checked={completed}
                disabled={busy}
                aria-label={`Mark ${task.title} as ${completed ? "pending" : "completed"
                    }`}
                onChange={() => onToggle(task)}
                style={{ accentColor: textColor }}
                className="size-5 shrink-0 cursor-pointer"
            />

            <div className="min-w-0 flex-1">
                <h3
                    className={`break-words text-sm font-medium md:text-base ${completed ? "line-through" : ""
                        }`}
                >
                    {task.title}
                </h3>

                {task.description && (
                    <p className="mt-1 break-words text-xs">
                        {task.description}
                    </p>
                )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
                <button
                    type="button"
                    aria-label={`Edit ${task.title}`}
                    disabled={busy}
                    onClick={() => onEdit(task)}
                    className="rounded-md p-2 transition hover:bg-current/10"
                >
                    <Pencil size={16} />
                </button>

                <button
                    type="button"
                    aria-label={`Delete ${task.title}`}
                    disabled={busy}
                    onClick={() => onDelete(task)}
                    className="rounded-md p-2 transition hover:bg-current/10"
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </article>
    );
}