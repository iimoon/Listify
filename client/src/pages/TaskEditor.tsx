import { useEffect, useState } from "react";
import {
    useNavigate,
    useParams,
    useSearchParams,
} from "react-router-dom";

import {
    Controller,
    useForm,
    useWatch,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import {
    Check,
    SmilePlus,
    LoaderCircle,
    X,
} from "lucide-react";

import { toast } from "react-toastify";

import ColorPicker from "../components/ColorPicker";
import TaskSettings from "../components/TaskSettings";

import {
    DEFAULT_REPEAT,
    TASK_COLORS,
} from "../constants/task";

import {
    taskSchema,
    type TaskFormValues,
} from "../schemas/task.schema";

import { taskService } from "../services/task.service";
import { getErrorMessage } from "../services/api";

export default function TaskEditor() {
    const { id } = useParams<{ id: string }>();

    return <TaskEditorForm key={id ?? "new"} id={id} />;
}

function TaskEditorForm({ id }: { id?: string }) {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const isEditing = Boolean(id);

    const returnQuery = searchParams.toString();
    const returnPath = returnQuery ? `/?${returnQuery}` : "/";

    const [loading, setLoading] = useState(isEditing);
    const [loadError, setLoadError] = useState("");
    const [categories, setCategories] = useState<string[]>([]);

    const {
        register,
        control,
        reset,
        setValue,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<TaskFormValues>({
        resolver: zodResolver(taskSchema),

        defaultValues: {
            title: "",
            description: "",
            color: TASK_COLORS[0],
            category: searchParams.get("category") || "General",
            status: "pending",
            dueDate: searchParams.get("date") || "",
            repeat: {
                ...DEFAULT_REPEAT,
                days: [],
            },
        },
    });

    const repeat = useWatch({
        control,
        name: "repeat",
    });

    const category = useWatch({
        control,
        name: "category",
    });

    // Load existing categories
    useEffect(() => {
        let active = true;

        taskService
            .getAll()
            .then((tasks) => {
                if (!active) return;

                setCategories(
                    Array.from(
                        new Set(
                            tasks
                                .map((task) => task.category)
                                .filter(Boolean)
                        )
                    )
                );
            })
            .catch(() => {
                // Default categories remain available.
            });

        return () => {
            active = false;
        };
    }, []);

    // Load existing task when editing
    useEffect(() => {
        if (!id) return;

        let active = true;

        taskService
            .getById(id)
            .then((task) => {
                if (!active) return;

                reset({
                    title: task.title,
                    description: task.description ?? "",
                    color: task.color ?? TASK_COLORS[0],
                    category: task.category ?? "General",
                    status: task.status,

                    dueDate: task.dueDate
                        ? task.dueDate.slice(0, 10)
                        : "",

                    repeat: {
                        ...DEFAULT_REPEAT,
                        ...task.repeat,
                        days: task.repeat?.days ?? [],
                    },
                });
            })
            .catch((error) => {
                if (active) {
                    setLoadError(getErrorMessage(error));
                }
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [id, reset]);

    const onSubmit = async (values: TaskFormValues) => {
        try {
            const payload = {
                ...values,

                dueDate: values.dueDate
                    ? new Date(values.dueDate).toISOString()
                    : null,
            };

            if (id) {
                await taskService.update(id, payload);
                toast.success("Task updated successfully");
            } else {
                await taskService.create(payload);
                toast.success("Task created successfully");
            }

            window.dispatchEvent(new Event("tasks:changed"));

            navigate(returnPath);
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center py-24">
                <LoaderCircle
                    size={28}
                    className="animate-spin text-brand"
                />
            </div>
        );
    }

    if (loadError) {
        return (
            <div className="py-20 text-center">
                <p className="text-sm text-red-600">
                    {loadError}
                </p>

                <button
                    type="button"
                    onClick={() => navigate(returnPath)}
                    className="mt-4 text-sm text-brand hover:underline"
                >
                    Back to tasks
                </button>
            </div>
        );
    }

    return (
        <div className="pb-28">
            {/* Page heading */}
            <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <h1 className="text-2xl font-bold md:text-3xl">
                        {isEditing ? "Edit Task" : "New Task"}
                    </h1>

                    <SmilePlus
                        size={27}
                        strokeWidth={2.5}
                        aria-hidden="true"
                    />
                </div>

                <button
                    type="button"
                    aria-label="Cancel editing"
                    title="Cancel"
                    onClick={() => navigate(returnPath)}
                    className="rounded-full p-2 text-muted transition hover:bg-surface hover:text-foreground"
                >
                    <X size={21} />
                </button>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-8"
            >
                {/* Task title and description */}
                <div className="space-y-4">
                    <div>
                        <label
                            htmlFor="task-title"
                            className="sr-only"
                        >
                            Task title
                        </label>

                        <input
                            id="task-title"
                            placeholder="Name your new task"
                            {...register("title")}
                            aria-invalid={!!errors.title}
                            className="w-full rounded-t-md border-b border-border bg-surface px-4 py-3 text-sm outline-none transition focus:border-brand md:text-base"
                        />

                        {errors.title && (
                            <p className="mt-2 text-xs text-red-500">
                                {errors.title.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="task-description"
                            className="sr-only"
                        >
                            Task description
                        </label>

                        <textarea
                            id="task-description"
                            placeholder="Describe your new task"
                            rows={1}
                            {...register("description")}
                            className="block w-full resize-y rounded-t-md border-b border-border bg-surface px-4 py-3 text-sm outline-none transition focus:border-brand md:text-base"
                        />

                        {errors.description && (
                            <p className="mt-2 text-xs text-red-500">
                                {errors.description.message}
                            </p>
                        )}
                    </div>
                </div>

                {/* Card color */}
                <section className="space-y-5">
                    <h2 className="text-sm font-medium md:text-base">
                        Card Color
                    </h2>

                    <Controller
                        name="color"
                        control={control}
                        render={({ field }) => (
                            <ColorPicker
                                value={field.value}
                                onChange={field.onChange}
                            />
                        )}
                    />

                    {errors.color && (
                        <p className="text-xs text-red-500">
                            {errors.color.message}
                        </p>
                    )}
                </section>

                {/* Repeat and tag settings */}
                <TaskSettings
                    repeat={repeat}
                    category={category}
                    categories={categories}
                    onRepeatChange={(value) =>
                        setValue("repeat", value, {
                            shouldDirty: true,
                            shouldValidate: true,
                        })
                    }
                    onCategoryChange={(value) =>
                        setValue("category", value, {
                            shouldDirty: true,
                            shouldValidate: true,
                        })
                    }
                />

                {errors.category && (
                    <p className="text-xs text-red-500">
                        {errors.category.message}
                    </p>
                )}

                {errors.repeat && (
                    <p className="text-xs text-red-500">
                        Please check your repeat settings.
                    </p>
                )}

                {/* Additional task properties */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                        <label
                            htmlFor="task-date"
                            className="text-sm text-muted"
                        >
                            Due date
                        </label>

                        <input
                            id="task-date"
                            type="date"
                            {...register("dueDate")}
                            className="block w-full rounded-t-md border-b border-border bg-surface px-4 py-3 text-sm outline-none focus:border-brand"
                        />

                        {errors.dueDate && (
                            <p className="text-xs text-red-500">
                                Enter a valid date.
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="task-status"
                            className="text-sm text-muted"
                        >
                            Status
                        </label>

                        <select
                            id="task-status"
                            {...register("status")}
                            className="block w-full rounded-t-md border-b border-border bg-surface px-4 py-3 text-sm outline-none focus:border-brand"
                        >
                            <option value="pending">
                                Pending
                            </option>

                            <option value="completed">
                                Completed
                            </option>
                        </select>
                    </div>
                </div>

                {/* Floating save button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-label={
                        isEditing ? "Save changes" : "Create task"
                    }
                    title={
                        isEditing ? "Save changes" : "Create task"
                    }
                    className="fixed bottom-6 right-6 z-10 flex size-14 items-center justify-center rounded-full bg-surface shadow-md transition hover:bg-neutral-200 active:scale-95 disabled:opacity-50 md:bottom-14 md:right-16"
                >
                    {isSubmitting ? (
                        <LoaderCircle
                            size={25}
                            className="animate-spin"
                        />
                    ) : (
                        <Check size={28} strokeWidth={3} />
                    )}
                </button>
            </form>
        </div>
    );
}