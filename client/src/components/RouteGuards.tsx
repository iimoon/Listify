import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { LoaderCircle } from "lucide-react";

function LoadingScreen() {
    return (
        <div className="flex min-h-screen items-center justify-center" >
            <LoaderCircle className="size-7 animate-spin text-brand" />
        </div>
    );
}

export function ProtectedRoute() {
    const { user, loading } = useAuth();

    if (loading) return <LoadingScreen />;

    return user ? <Outlet /> : <Navigate to="/login" replace />;
}

export function GuestRoute() {
    const { user, loading } = useAuth();

    if (loading) return <LoadingScreen />;

    return user ? <Navigate to="/" replace /> : <Outlet />;
}