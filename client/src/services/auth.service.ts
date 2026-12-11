import { api } from "./api";
import type {
  User,
  LoginInput,
  RegisterInput,
  AuthResponse,
} from "../types";

export const authService = {
  register: async (data: RegisterInput) => {
    const response = await api.post<AuthResponse>(
      "/auth/register",
      data
    );

    return response.data;
  },

  login: async (data: LoginInput) => {
    const response = await api.post<AuthResponse>(
      "/auth/login",
      data
    );

    return response.data;
  },

  logout: async () => {
    await api.post("/auth/logout");
  },

  getMe: async () => {
    const response = await api.get<{ user: User }>(
      "/auth/me"
    );

    return response.data.user;
  },
};