import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

import AuthLayout from "../layouts/AuthLayout";
import AuthInput from "../components/AuthInput";
import { useAuth } from "../hooks/useAuth";
import { registerSchema } from "../schemas/auth.schema";
import { getErrorMessage } from "../services/api";
import type { RegisterInput } from "../types";

export default function Register() {
    const { register: registerUser } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterInput>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterInput) => {
        try {
            await registerUser(data);
            toast.success("Account created successfully!");
        } catch (error) {
            toast.error(getErrorMessage(error));
        }
    };

    return (
        <AuthLayout
            title="Register"
            subtitle="Welcome! Create an account to start organizing your tasks."
        >
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex w-full max-w-[384px] flex-1 flex-col justify-center gap-8"
            >
                <AuthInput
                    label="Name"
                    autoComplete="name"
                    error={errors.name?.message}
                    {...register("name")}
                />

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
                    autoComplete="new-password"
                    error={errors.password?.message}
                    {...register("password")}
                />

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mx-auto mt-12 w-full max-w-[232px] rounded-b-xl bg-surface py-4 text-2xl font-medium shadow-md transition hover:bg-white active:scale-[0.98] disabled:opacity-50"
                >
                    {isSubmitting ? "Creating account..." : "Register"}
                </button>

                <p className="text-center text-sm text-neutral-600">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-medium text-brand hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
}