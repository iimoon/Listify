import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import Logo from "../components/Logo";
import AuthBackground from "../components/AuthBackground";
import SocialLogin from "../components/SocialLogin";

interface AuthLayoutProps {
    title: string;
    subtitle: string;
    children: ReactNode;
}

export default function AuthLayout({
    title,
    subtitle,
    children,
}: AuthLayoutProps) {
    return (
        <div className="auth-layout relative min-h-dvh bg-white">
            <AuthBackground />

            <header className="relative z-10 flex h-20 items-center justify-between px-5 md:px-10">
                <Link to="/">
                    <Logo />
                </Link>

                <nav className="flex items-center gap-6 text-sm md:gap-10 md:text-base">
                    <Link to="/login" className="hover:text-brand">
                        Login
                    </Link>

                    <Link to="/register" className="hover:text-brand">
                        Register
                    </Link>
                </nav>
            </header>

            <main className="relative z-10 flex min-h-[calc(100dvh-80px)] items-center justify-center px-4 pt-6 pb-20 md:py-8">
                <section className="flex w-full max-w-[824px] flex-col items-center rounded-[32px] bg-surface/85 px-6 py-10 shadow-sm backdrop-blur-[2px] md:min-h-[780px] md:rounded-[56px] md:px-16 md:py-16">
                    <h1 className="text-4xl font-semibold text-brand md:text-5xl">
                        {title}
                    </h1>

                    <p className="mt-4 max-w-md text-center text-sm text-neutral-600 md:text-base">
                        {subtitle}
                    </p>
                    <SocialLogin />
                    {children}
                </section>
            </main>
        </div>
    );
}