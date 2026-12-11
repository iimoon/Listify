import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import taskRoutes from "./routes/task.routes.js";

import {
    authLimiter,
    apiLimiter,
    verifyOrigin,
} from "./middleware/security.middleware.js";

import {
    notFound,
    errorHandler,
} from "./middleware/error.middleware.js";

const app = express();

const allowedOrigin = new URL(env.CLIENT_URL).origin;

app.disable("x-powered-by");

// Production proxy configuration
if (env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

// Security headers
app.use(helmet());

// CORS
app.use(
    cors({
        origin: allowedOrigin,
        credentials: true,
        methods: [
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "OPTIONS",
        ],
        allowedHeaders: ["Content-Type"],
    })
);

// Request protection
app.use("/api", apiLimiter);
app.use("/api", verifyOrigin);

// Request parsing
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());

// Health check
app.get("/api/health", (_req, res) => {
    res.status(200).json({
        success: true,
        message: "Listify API is running",
    });
});

// Prevent authentication and task responses from being cached
app.use(["/api/auth", "/api/tasks"], (_req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
});

// Authentication rate limiting
app.post("/api/auth/login", authLimiter);
app.post("/api/auth/register", authLimiter);

// Ensure database connection exists
app.use("/api", async (_req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("Database connection failed:", error);

        res.status(503).json({
            message: "Database temporarily unavailable",
        });
    }
});

// Application routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;