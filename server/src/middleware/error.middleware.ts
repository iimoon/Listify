import type {
    Request,
    Response,
    NextFunction,
} from "express";

export const notFound = (
    _req: Request,
    res: Response
) => {
    res.status(404).json({
        message: "API endpoint not found",
    });
};

export const errorHandler = (
    error: unknown,
    _req: Request,
    res: Response,
    next: NextFunction
) => {
    if (res.headersSent) {
        next(error);
        return;
    }

    const err = error as {
        status?: number;
        type?: string;
    };

    if (err.type === "entity.too.large") {
        res.status(413).json({
            message: "Request body is too large",
        });
        return;
    }

    if (err.type === "entity.parse.failed") {
        res.status(400).json({
            message: "Invalid JSON request body",
        });
        return;
    }

    console.error("Unhandled API error:", error);

    res.status(500).json({
        message: "Internal server error",
    });
};