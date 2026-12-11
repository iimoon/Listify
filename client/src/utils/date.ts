export function toDateKey(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export function getTodayKey(): string {
    return toDateKey(new Date());
}

export function getTaskDateKey(
    dueDate?: string | null
): string | null {
    return dueDate ? dueDate.slice(0, 10) : null;
}

export function formatDateLabel(dateKey: string): string {
    const date = new Date(`${dateKey}T00:00:00`);

    return date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}
