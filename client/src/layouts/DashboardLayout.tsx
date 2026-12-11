import { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import {
    Menu,
    LogOut,
    X,
    Moon,
    Sun,
    Bell,
} from "lucide-react";
import { toast } from "react-toastify";

import Logo from "../components/Logo";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";

export default function DashboardLayout() {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await logout();
            setProfileOpen(false);
            toast.success("Logged out successfully");
        } catch {
            toast.error("Failed to log out");
        }
    };

    return (
        <div className="workspace flex min-h-dvh bg-background text-foreground">
            {/* Mobile overlay */}
            {sidebarOpen && (
                <button
                    aria-label="Close sidebar"
                    className="fixed inset-0 z-30 bg-black/30 dark:bg-black/60 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Full-height sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-40 flex w-[300px] max-w-[85vw] shrink-0 flex-col overflow-y-auto border-r border-border bg-background transition-transform lg:sticky lg:top-0 lg:h-dvh lg:w-[25%] lg:max-w-[365px] lg:translate-x-0 ${sidebarOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                    }`}
            >
                <div className="flex h-20 shrink-0 items-center justify-between px-6">
                    <Link
                        to="/"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <Logo />
                    </Link>

                    <button
                        aria-label="Close sidebar"
                        className="lg:hidden"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <X size={20} />
                    </button>
                </div>

                <Sidebar
                    onNavigate={() => setSidebarOpen(false)}
                />
            </aside>

            {/* Main workspace */}
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="relative z-20 flex h-20 shrink-0 items-center justify-between px-4 md:px-8">
                    {/* Mobile navigation */}
                    <div className="flex items-center gap-2 lg:hidden">
                        <button
                            aria-label="Open sidebar"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <Menu size={22} />
                        </button>

                        <Link to="/">
                            <Logo />
                        </Link>
                    </div>

                    {/* Header actions */}
                    <div className="ml-auto flex shrink-0 items-center gap-3 text-[#484f53] dark:text-neutral-300 md:gap-8">
                        {/* Theme toggle */}
                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={
                                theme === "dark"
                                    ? "Switch to light mode"
                                    : "Switch to dark mode"
                            }
                            title={
                                theme === "dark"
                                    ? "Light mode"
                                    : "Dark mode"
                            }
                            className="flex items-center justify-center rounded-full p-1 transition hover:text-brand active:scale-90"
                        >
                            {theme === "dark" ? (
                                <Sun
                                    className="size-5 md:size-[26px]"
                                    strokeWidth={2}
                                    aria-hidden="true"
                                />
                            ) : (
                                <Moon
                                    fill="currentColor"
                                    strokeWidth={0}
                                    className="size-5 md:size-[26px]"
                                    aria-hidden="true"
                                />
                            )}
                        </button>

                        <Bell
                            fill="currentColor"
                            strokeWidth={1.5}
                            aria-hidden="true"
                            className="size-5 md:size-[25px]"
                        />

                        {/* Profile */}
                        <div className="relative">
                            <button
                                type="button"
                                aria-label="Profile menu"
                                aria-expanded={profileOpen}
                                onClick={() =>
                                    setProfileOpen((open) => !open)
                                }
                                className="flex size-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-brand transition hover:ring-4 hover:ring-blue-50 dark:bg-blue-950 dark:hover:ring-blue-900 md:size-12"
                            >
                                {user?.name.charAt(0).toUpperCase()}
                            </button>

                            {profileOpen && (
                                <>
                                    <button
                                        aria-label="Close profile menu"
                                        className="fixed inset-0 z-40 cursor-default"
                                        onClick={() =>
                                            setProfileOpen(false)
                                        }
                                    />

                                    <div className="absolute right-0 top-full z-50 mt-3 w-60 rounded-xl border border-border bg-background p-2 shadow-lg">
                                        <div className="border-b border-border px-3 py-3">
                                            <p className="truncate text-sm font-semibold text-foreground">
                                                {user?.name}
                                            </p>

                                            <p className="truncate text-xs text-muted">
                                                {user?.email}
                                            </p>
                                        </div>

                                        <button
                                            onClick={handleLogout}
                                            className="mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-600 hover:bg-red-50"
                                        >
                                            <LogOut size={17} />
                                            Logout
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="relative min-w-0 flex-1 px-5 py-4 md:px-7">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}