import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Plus, Search, ListTodo, LoaderCircle } from "lucide-react";
import { toast } from "react-toastify";

import TaskCard from "../components/TaskCard";
import { taskService } from "../services/task.service";
import { getErrorMessage } from "../services/api";

import {
    getTodayKey,
    getTaskDateKey,
    formatDateLabel,
} from "../utils/date";

import type { Task, TaskStatus } from "../types";

export default function Dashboard() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState<TaskStatus | "all">("all");
    const [busyId, setBusyId] = useState<string | null>(null);
    const [retry, setRetry] = useState(0);

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const category = searchParams.get("category");
    const selectedDate = searchParams.get("date");

    const today = getTodayKey();

    const heading = category
        ? category
        : selectedDate === today
            ? "Today"
            : selectedDate
                ? formatDateLabel(selectedDate)
                : "All Tasks";

    useEffect(() => {
        let active = true;

        taskService
            .getAll()
            .then((data) => {
                if (active) setTasks(data);
            })
            .catch((err) => {
                if (active) setError(getErrorMessage(err));
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [retry]);

    const filteredTasks = tasks.filter((task) => {
        const query = search.trim().toLowerCase();

        const matchesSearch =
            task.title.toLowerCase().includes(query) ||
            (task.description ?? "").toLowerCase().includes(query);

        const matchesStatus =
            status === "all" || task.status === status;

        const matchesCategory =
            !category || task.category === category;

        const matchesDate =
            !selectedDate ||
            getTaskDateKey(task.dueDate) === selectedDate;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesCategory &&
            matchesDate
        );
    });

    const openEditor = (id?: string) => {
        const params = new URLSearchParams();

        if (category) params.set("category", category);
        if (selectedDate) params.set("date", selectedDate);

        const query = params.toString();

        const path = id
            ? `/tasks/${id}/edit`
            : "/tasks/new";

        navigate(query ? `${path}?${query}` : path);
    };

    const toggleTask = async (task: Task) => {
        if (busyId) return;

        setBusyId(task._id);

        try {
            const updated = await taskService.update(task._id, {
                status:
                    task.status === "completed"
                        ? "pending"
                        : "completed",
            });

            setTasks((current) =>
                current.map((item) =>
                    item._id === updated._id ? updated : item
                )
            );

            window.dispatchEvent(new Event("tasks:changed"));

            toast.success(
                updated.status === "completed"
                    ? "Task completed"
                    : "Task marked as pending"
            );
        } catch (err) {
            toast.error(getErrorMessage(err));
        } finally {
            setBusyId(null);
        }
    };

    const deleteTask = async (task: Task) => {
        if (busyId) return;

        if (!window.confirm(`Delete "${task.title}"?`)) return;

        setBusyId(task._id);

        try {
            await taskService.remove(task._id);

            setTasks((current) =>
                current.filter((item) => item._id !== task._id)
            );

            window.dispatchEvent(new Event("tasks:changed"));

            toast.success("Task deleted");
        } catch (err) {
            toast.error(getErrorMessage(err));
        } finally {
            setBusyId(null);
        }
    };

    return (
        <div className="pb-24">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0">
                    <h1 className="break-words text-2xl font-bold md:text-3xl">
                        {heading}
                    </h1>

                    {!loading && !error && (
                        <p className="mt-1 text-xs text-neutral-500">
                            {filteredTasks.length}{" "}
                            {filteredTasks.length === 1 ? "task" : "tasks"}
                        </p>
                    )}
                </div>

                <div className="flex w-full flex-wrap gap-3 sm:w-auto">
                    <div className="flex flex-1 items-center gap-2 rounded-lg border border-neutral-200 px-3">
                        <Search
                            size={17}
                            className="shrink-0 text-neutral-400"
                        />

                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search tasks..."
                            aria-label="Search tasks"
                            className="w-full min-w-0 bg-transparent py-2 text-sm outline-none sm:w-40"
                        />
                    </div>

                    <select
                        value={status}
                        onChange={(e) =>
                            setStatus(
                                e.target.value as TaskStatus | "all"
                            )
                        }
                        aria-label="Filter by status"
                        className="rounded-lg border border-neutral-200 bg-transparent px-3 py-2 text-sm"
                    >
                        <option value="all">All statuses</option>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <LoaderCircle className="animate-spin text-brand" />
                </div>
            ) : error ? (
                <div className="py-20 text-center">
                    <p className="text-sm text-red-600">
                        {error}
                    </p>

                    <button
                        type="button"
                        className="mt-4 text-sm text-brand"
                        onClick={() => {
                            setError("");
                            setLoading(true);
                            setRetry((value) => value + 1);
                        }}
                    >
                        Try again
                    </button>
                </div>
            ) : filteredTasks.length === 0 ? (
                <div className="flex flex-col items-center gap-3 py-24 text-neutral-500">
                    <ListTodo size={40} strokeWidth={1.4} />

                    <h2 className="font-medium text-neutral-800">
                        {search || status !== "all"
                            ? "No matching tasks"
                            : selectedDate
                                ? "Nothing scheduled"
                                : "No tasks yet"}
                    </h2>

                    <p className="text-center text-sm">
                        {search || status !== "all"
                            ? "Try changing your search or filters."
                            : selectedDate
                                ? "You have no tasks scheduled for this day."
                                : "Create a task to get started."}
                    </p>

                    {search || status !== "all" ? (
                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setStatus("all");
                            }}
                            className="mt-2 text-sm font-medium text-brand"
                        >
                            Clear filters
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => openEditor()}
                            className="mt-2 text-sm font-medium text-brand"
                        >
                            Create a task
                        </button>
                    )}
                </div>
            ) : (
                <div className="space-y-2">
                    {filteredTasks.map((task) => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            busy={busyId !== null}
                            onToggle={toggleTask}
                            onEdit={(item) => openEditor(item._id)}
                            onDelete={deleteTask}
                        />
                    ))}
                </div>
            )}

            <button
                type="button"
                onClick={() => openEditor()}
                aria-label="Create task"
                title="Create task"
                className="fixed bottom-8 right-8 flex size-14 items-center justify-center rounded-full bg-surface shadow-md transition hover:bg-neutral-200 active:scale-95 md:bottom-14 md:right-16"
            >
                <Plus size={25} strokeWidth={3} />
            </button>
        </div>
    );
}