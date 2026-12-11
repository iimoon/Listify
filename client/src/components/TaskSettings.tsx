import { useState } from "react";
import { Plus, Check, ChevronDown } from "lucide-react";

import {
    TASK_CATEGORIES,
    WEEKDAYS,
} from "../constants/task";

import type { TaskRepeat } from "../types";

interface TaskSettingsProps {
    repeat: TaskRepeat;
    onRepeatChange: (repeat: TaskRepeat) => void;
    category: string;
    onCategoryChange: (category: string) => void;
    categories?: string[];
}

const CYCLES = ["daily", "weekly", "monthly"] as const;

export default function TaskSettings({
    repeat,
    onRepeatChange,
    category,
    onCategoryChange,
    categories = [],
}: TaskSettingsProps) {
    const [customTags, setCustomTags] = useState<string[]>([]);
    const [addingTag, setAddingTag] = useState(false);
    const [newTag, setNewTag] = useState("");

    const tags = Array.from(
        new Set([
            ...TASK_CATEGORIES,
            ...categories,
            ...customTags,
            category,
        ].filter(Boolean))
    );

    const updateRepeat = (changes: Partial<TaskRepeat>) => {
        onRepeatChange({
            ...repeat,
            ...changes,
        });
    };

    const toggleDay = (day: string) => {
        updateRepeat({
            days: repeat.days.includes(day)
                ? repeat.days.filter((item) => item !== day)
                : [...repeat.days, day],
        });
    };

    const addTag = () => {
        const value = newTag.trim();

        if (!value || value.length > 50) return;

        setCustomTags((previous) =>
            Array.from(new Set([...previous, value]))
        );

        onCategoryChange(value);
        setNewTag("");
        setAddingTag(false);
    };

    const unit =
        repeat.cycle === "daily"
            ? "day"
            : repeat.cycle === "weekly"
                ? "week"
                : "month";

    return (
        <section className="rounded-md bg-surface px-5 py-6 shadow-md md:px-8 md:py-8">
            <h2 className="mb-4 text-base font-semibold">
                Repeat
            </h2>

            <div className="grid grid-cols-1 gap-8 xl:grid-cols-2 xl:gap-16">
                {/* Repeat settings */}
                <div className="min-w-0 space-y-4">
                    <div className="flex items-center justify-between gap-3 border-b border-neutral-300 pb-2">
                        <span className="text-sm text-neutral-600">
                            Set a cycle for your task
                        </span>

                        <button
                            type="button"
                            role="switch"
                            aria-label="Enable repeat"
                            aria-checked={repeat.enabled}
                            onClick={() =>
                                updateRepeat({ enabled: !repeat.enabled })
                            }
                            className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${repeat.enabled
                                    ? "bg-neutral-900"
                                    : "bg-neutral-300"
                                }`}
                        >
                            <span
                                className={`absolute left-0.5 top-0.5 size-4 rounded-full bg-white shadow-sm transition-transform ${repeat.enabled
                                        ? "translate-x-4"
                                        : "translate-x-0"
                                    }`}
                            />
                        </button>
                    </div>

                    <fieldset
                        disabled={!repeat.enabled}
                        className="min-w-0 space-y-4 transition-opacity disabled:opacity-40"
                    >
                        {/* Daily / Weekly / Monthly */}
                        <div className="grid grid-cols-3 rounded-full bg-neutral-200/80 p-1">
                            {CYCLES.map((cycle) => (
                                <button
                                    key={cycle}
                                    type="button"
                                    aria-pressed={repeat.cycle === cycle}
                                    onClick={() => updateRepeat({ cycle })}
                                    className={`rounded-full px-2 py-2 text-xs capitalize transition md:text-sm ${repeat.cycle === cycle
                                            ? "bg-white font-medium shadow-sm"
                                            : "text-neutral-500 hover:text-neutral-900"
                                        }`}
                                >
                                    {cycle}
                                </button>
                            ))}
                        </div>

                        {/* Weekdays */}
                        {repeat.cycle === "weekly" && (
                            <div className="grid grid-cols-7 gap-1 border-y border-neutral-300 py-3">
                                {WEEKDAYS.map((day) => (
                                    <button
                                        key={day}
                                        type="button"
                                        aria-pressed={repeat.days.includes(day)}
                                        onClick={() => toggleDay(day)}
                                        className={`mx-auto flex size-8 items-center justify-center rounded-full text-[10px] transition sm:size-9 sm:text-xs ${repeat.days.includes(day)
                                                ? "bg-neutral-800 text-white"
                                                : "text-neutral-500 hover:bg-neutral-200"
                                            }`}
                                    >
                                        {day}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Frequency */}
                        <div className="flex items-center justify-between gap-3 border-b border-neutral-300 pb-3">
                            <label
                                htmlFor="repeat-interval"
                                className="text-sm text-neutral-600"
                            >
                                Repeat
                            </label>

                            <div className="relative">
                                <select
                                    id="repeat-interval"
                                    value={repeat.interval}
                                    onChange={(event) =>
                                        updateRepeat({
                                            interval: Number(event.target.value),
                                        })
                                    }
                                    className="appearance-none bg-transparent py-2 pr-6 text-sm outline-none"
                                >
                                    {Array.from({ length: 30 }, (_, index) => {
                                        const interval = index + 1;

                                        return (
                                            <option key={interval} value={interval}>
                                                {interval === 1
                                                    ? `Every ${unit}`
                                                    : `Every ${interval} ${unit}s`}
                                            </option>
                                        );
                                    })}
                                </select>

                                <ChevronDown
                                    size={14}
                                    className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2"
                                />
                            </div>
                        </div>
                    </fieldset>
                </div>

                {/* Tags */}
                <div className="min-w-0 space-y-4">
                    <p className="border-b border-neutral-300 pb-2 text-sm text-neutral-600">
                        Set a tag for your task
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                        {tags.map((tag) => (
                            <button
                                key={tag}
                                type="button"
                                aria-pressed={category === tag}
                                onClick={() => onCategoryChange(tag)}
                                className={`rounded-full border px-4 py-2 text-xs transition ${category === tag
                                        ? "border-neutral-800 bg-neutral-800 text-white"
                                        : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100"
                                    }`}
                            >
                                {tag}
                            </button>
                        ))}

                        <button
                            type="button"
                            onClick={() => setAddingTag(!addingTag)}
                            className="flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs transition hover:bg-neutral-100"
                        >
                            Add More
                            <Plus size={13} />
                        </button>
                    </div>

                    {addingTag && (
                        <div className="flex items-center gap-2">
                            <input
                                autoFocus
                                value={newTag}
                                maxLength={50}
                                placeholder="Enter a new tag"
                                aria-label="New tag"
                                onChange={(event) =>
                                    setNewTag(event.target.value)
                                }
                                onKeyDown={(event) => {
                                    if (event.key === "Enter") {
                                        event.preventDefault();
                                        addTag();
                                    }

                                    if (event.key === "Escape") {
                                        setAddingTag(false);
                                    }
                                }}
                                className="min-w-0 flex-1 border-b border-neutral-300 bg-transparent px-2 py-2 text-sm outline-none focus:border-brand"
                            />

                            <button
                                type="button"
                                aria-label="Add tag"
                                disabled={!newTag.trim()}
                                onClick={addTag}
                                className="rounded-full bg-white p-2 shadow-sm transition hover:bg-neutral-200 disabled:opacity-40"
                            >
                                <Check size={17} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}