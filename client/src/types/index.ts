export interface User {
    id: string;
    name: string;
    email: string;
}

export type TaskStatus = "pending" | "completed";

export interface Task {
    _id: string;
    user: string;
    title: string;
    description: string;
    status: TaskStatus;
    color: string;
    category: string;
    repeat?: TaskRepeat;
    dueDate: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface TaskInput {
    title: string;
    description?: string;
    status?: TaskStatus;
    color?: string;
    category?: string;
    repeat?: TaskRepeat;
    dueDate?: string | null;
}

export interface LoginInput {
    email: string;
    password: string;
}

export interface RegisterInput extends LoginInput {
    name: string;
}

export interface AuthResponse {
    message: string;
    user: User;
}

export interface TaskRepeat {
    enabled: boolean;
    cycle: "daily" | "weekly" | "monthly";
    interval: number;
    days: string[];
}