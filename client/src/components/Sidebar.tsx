import { useEffect, useState } from "react";
import {
    useSearchParams,
    useNavigate,
    useLocation,
} from "react-router-dom";

import Calendar from "./Calendar";
import { taskService } from "../services/task.service";
import { TASK_CATEGORIES } from "../constants/task";

import {
    getTodayKey,
    getTaskDateKey,
} from "../utils/date";

import type { Task } from "../types";

export default function Sidebar({
    onNavigate,
}: {
    onNavigate?: () => void;
}) {
    const [tasks, setTasks] = useState<Task[]>([]);

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const location = useLocation();

    const activeCategory = searchParams.get("category");
    const activeDate = searchParams.get("date");

    const today = getTodayKey();

    useEffect(() => {
        let active = true;
        let requestId = 0;

        const loadTasks = async () => {
            const currentRequest = ++requestId;

            try {
                const data = await taskService.getAll();

                if (active && currentRequest === requestId) {
                    setTasks(data);
                }
            } catch {
                // Dashboard handles loading errors.
            }
        };

        void loadTasks();

        window.addEventListener("tasks:changed", loadTasks);

        return () => {
            active = false;

            window.removeEventListener(
                "tasks:changed",
                loadTasks
            );
        };
    }, [location.pathname]);

    // Default categories and user-created tags
    const categories = Array.from(
        new Set([
            ...TASK_CATEGORIES,
            ...tasks.map((task) => task.category),
        ])
    ).filter(Boolean);

    // Number of tasks due today
    const todayCount = tasks.filter(
        (task) => getTaskDateKey(task.dueDate) === today
    ).length;

    // Calendar indicators respect the selected category
    const taskDates = tasks
        .filter(
            (task) =>
                !activeCategory ||
                task.category === activeCategory
        )
        .map((task) => getTaskDateKey(task.dueDate))
        .filter((date): date is string => date !== null);

    // Navigate using URL-based filters
    const selectView = (
        filters: { category?: string; date?: string } = {}
    ) => {
        const params = new URLSearchParams();

        if (filters.category) {
            params.set("category", filters.category);
        }

        if (filters.date) {
            params.set("date", filters.date);
        }

        const query = params.toString();

        navigate(query ? `/?${query}` : "/");

        onNavigate?.();
    };

    const rowClass = (active: boolean) =>
        `flex w-full items-center justify-between gap-3 rounded-md px-5 py-4 text-left text-sm transition-colors ${active
            ? "bg-surface font-medium"
            : "hover:bg-surface/60"
        }`;

    return (
        <div className="space-y-10 px-5 py-6">
            {/* Calendar */}
            <Calendar
                key={activeCategory ?? "all"}
                selectedDate={activeDate}
                taskDates={taskDates}
                onSelectDate={(date) =>
                    selectView({
                        date,
                        category: activeCategory ?? undefined,
                    })
                }
            />

            {/* Task views */}
            <section>
                <h2 className="mb-2 text-sm font-semibold text-neutral-700">
                    Tasks
                </h2>

                <button
                    type="button"
                    className={rowClass(
                        !activeCategory && activeDate === today
                    )}
                    onClick={() => selectView({ date: today })}
                >
                    <span>Today</span>
                    <span>{todayCount}</span>
                </button>

                <button
                    type="button"
                    className={rowClass(
                        !activeCategory && !activeDate
                    )}
                    onClick={() => selectView()}
                >
                    <span>All Tasks</span>
                    <span>{tasks.length}</span>
                </button>
            </section>

            {/* Categories and custom tags */}
            <section>
                <h2 className="mb-3 text-sm font-semibold text-neutral-700">
                    Lists
                </h2>

                {categories.map((category) => (
                    <button
                        key={category}
                        type="button"
                        className={rowClass(
                            activeCategory === category
                        )}
                        onClick={() => selectView({ category })}
                    >
                        <span className="min-w-0 truncate">
                            {category}
                        </span>

                        <span className="shrink-0">
                            {
                                tasks.filter(
                                    (task) =>
                                        task.category === category
                                ).length
                            }
                        </span>
                    </button>
                ))}
            </section>
        </div>
    );
}