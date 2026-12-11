import type {
    Request,
    Response,
    NextFunction,
} from "express";

import rateLimit from "express-rate-limit";
import { env } from "../config/env.js";

const allowedOrigin = new URL(env.CLIENT_URL).origin;

export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,

    standardHeaders: "draft-7",
    legacyHeaders: false,

    message: {
        message:
            "Too many authentication attempts. Please try again later.",
    },
});

export const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,

    standardHeaders: "draft-7",
    legacyHeaders: false,

    message: {
        message: "Too many requests. Please try again later.",
    },
});

export const verifyOrigin = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const safeMethods = ["GET", "HEAD", "OPTIONS"];

    if (safeMethods.includes(req.method)) {
        next();
        return;
    }

    const origin = req.get("origin");

    if (origin !== allowedOrigin) {
        res.status(403).json({
            message: "Request origin is not allowed",
        });
        return;
    }

    next();
};