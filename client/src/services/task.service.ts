import { api } from "./api";
import type { Task, TaskInput, TaskStatus } from "../types";

interface TaskFilters {
    search?: string;
    status?: TaskStatus;
    category?: string;
}

export const taskService = {
    getAll: async (filters?: TaskFilters) => {
        const response = await api.get<{ tasks: Task[] }>(
            "/tasks",
            { params: filters }
        );

        return response.data.tasks;
    },

    getById: async (id: string) => {
        const response = await api.get<{ task: Task }>(
            `/tasks/${id}`
        );

        return response.data.task;
    },

    create: async (data: TaskInput) => {
        const response = await api.post<{ task: Task }>(
            "/tasks",
            data
        );

        return response.data.task;
    },

    update: async (id: string, data: Partial<TaskInput>) => {
        const response = await api.patch<{ task: Task }>(
            `/tasks/${id}`,
            data
        );

        return response.data.task;
    },

    remove: async (id: string) => {
        await api.delete(`/tasks/${id}`);
    },
};