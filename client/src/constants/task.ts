export const TASK_COLORS = [
    "#CEF4CE",
    "#CC76D9",
    "#F8D7C3",
    "#CCF8F5",
    "#F4FA59",
    "#4AEF22",
    "#43EFD2",
    "#6589EE",
    "#9D7BF5",
    "#CE36ED",
    "#CC7996",
    "#FF0000",
    "#ECEAEC",
];

export const TASK_CATEGORIES = [
    "Daily Routine",
    "Study Routine",
];

export const WEEKDAYS = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
] as const;

export const DEFAULT_REPEAT = {
    enabled: false,
    cycle: "weekly" as const,
    interval: 1,
    days: [] as string[],
};