import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toDateKey, getTodayKey } from "../utils/date";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface CalendarProps {
    selectedDate?: string | null;
    taskDates?: string[];
    onSelectDate: (date: string) => void;
}

export default function Calendar({
    selectedDate,
    taskDates = [],
    onSelectDate,
}: CalendarProps) {
    const today = getTodayKey();

    const [monthOffset, setMonthOffset] = useState(0);

    const baseDate = selectedDate
        ? new Date(`${selectedDate}T00:00:00`)
        : new Date();

    const month = new Date(
        baseDate.getFullYear(),
        baseDate.getMonth() + monthOffset,
        1
    );

    const year = month.getFullYear();
    const monthIndex = month.getMonth();

    const offset = (month.getDay() + 6) % 7;

    const daysInMonth = new Date(
        year,
        monthIndex + 1,
        0
    ).getDate();

    const totalCells =
        Math.ceil((offset + daysInMonth) / 7) * 7;

    const dates = Array.from(
        { length: totalCells },
        (_, i) => new Date(year, monthIndex, i - offset + 1)
    );

    const markedDates = new Set(taskDates);

    return (
        <div className="w-full">
            <div className="mb-5 flex items-center justify-between">
                <button
                    type="button"
                    aria-label="Previous month"
                    onClick={() => setMonthOffset((value) => value - 1)}
                    className="rounded-md p-1 hover:bg-surface"
                >
                    <ChevronLeft size={16} />
                </button>

                <span className="text-sm font-medium">
                    {month.toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                    })}
                </span>

                <button
                    type="button"
                    aria-label="Next month"
                    onClick={() => setMonthOffset((value) => value + 1)}
                    className="rounded-md p-1 hover:bg-surface"
                >
                    <ChevronRight size={16} />
                </button>
            </div>

            <div className="grid grid-cols-7 gap-y-2 text-center">
                {weekdays.map((day) => (
                    <span
                        key={day}
                        className="text-[10px] text-neutral-500"
                    >
                        {day}
                    </span>
                ))}

                {dates.map((date) => {
                    const dateKey = toDateKey(date);

                    const isToday = dateKey === today;
                    const isSelected = dateKey === selectedDate;
                    const hasTasks = markedDates.has(dateKey);

                    const isCurrentMonth =
                        date.getMonth() === monthIndex;

                    return (
                        <button
                            key={dateKey}
                            type="button"
                            aria-label={date.toLocaleDateString()}
                            aria-current={isToday ? "date" : undefined}
                            aria-pressed={isSelected}
                            onClick={() => {
                                setMonthOffset(0);
                                onSelectDate(dateKey);
                            }}
                            className={`relative mx-auto flex size-8 items-center justify-center rounded-full text-xs transition-colors ${isSelected
                                    ? "bg-brand font-medium text-white"
                                    : isToday
                                        ? "bg-green-200 font-medium text-green-900"
                                        : isCurrentMonth
                                            ? "text-neutral-700 hover:bg-surface"
                                            : "text-neutral-400 hover:bg-surface"
                                }`}
                        >
                            {date.getDate()}

                            {hasTasks && (
                                <span
                                    className={`absolute bottom-0.5 size-1 rounded-full ${isSelected
                                            ? "bg-white"
                                            : "bg-brand"
                                        }`}
                                />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}