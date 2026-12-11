import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { AuthContext } from "./AuthContext";
import type { User, LoginInput, RegisterInput } from "../types";
import { authService } from "../services/auth.service";

export function AuthProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        authService
            .getMe()
            .then((user) => {
                if (active) setUser(user);
            })
            .catch(() => {
                if (active) setUser(null);
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    const login = async (data: LoginInput) => {
        const response = await authService.login(data);
        setUser(response.user);
    };

    const register = async (data: RegisterInput) => {
        const response = await authService.register(data);
        setUser(response.user);
    };

    const logout = async () => {
        await authService.logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value= {{ user, loading, login, register, logout }
}
        >
    { children }
    </AuthContext.Provider>
    );
}