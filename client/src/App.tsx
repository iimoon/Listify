import { Routes, Route, Link } from "react-router-dom";

import {
  ProtectedRoute,
  GuestRoute,
} from "./components/RouteGuards";

import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TaskEditor from "./pages/TaskEditor";

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold text-brand">
        404
      </h1>

      <p className="text-lg text-neutral-600">
        Page not found
      </p>

      <Link to="/" className="text-brand hover:underline">
        Back to home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />

          <Route
            path="/tasks/new"
            element={<TaskEditor key="new" />}
          />

          <Route
            path="/tasks/:id/edit"
            element={<TaskEditor key="edit" />}
          />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}