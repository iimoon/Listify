import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

import AuthLayout from "../layouts/AuthLayout";
import AuthInput from "../components/AuthInput";
import { useAuth } from "../hooks/useAuth";
import { loginSchema } from "../schemas/auth.schema";
import { getErrorMessage } from "../services/api";
import type { LoginInput } from "../types";

export default function Login() {
    const { login } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginInput) => {
        try {
            await login(data);
            toast.success("Welcome back!");
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    return (
        <AuthLayout
            title="Login"
            subtitle="Welcome back! Sign in to continue managing your tasks."
        >
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-8 flex w-full max-w-[384px] flex-col justify-center gap-6 md:mt-0 md:flex-1 md:gap-10"
            >
                <AuthInput
                    label="Email"
                    type="email"
                    autoComplete="email"
                    error={errors.email?.message}
                    {...register("email")}
                />

                <AuthInput
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    error={errors.password?.message}
                    {...register("password")}
                />

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mx-auto mt-12 w-full max-w-[232px] rounded-b-xl bg-surface py-4 text-2xl font-medium shadow-md transition hover:bg-white active:scale-[0.98] disabled:opacity-50"
                >
                    {isSubmitting ? "Signing in..." : "Login"}
                </button>

                <p className="text-center text-sm text-neutral-600">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="font-medium text-brand hover:underline"
                    >
                        Register
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}