/**
 * Error Handling Middleware
 * Centralized error handling for Express
 */

import { Request, Response, NextFunction } from "express";

export function errorMiddleware(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void {
    console.error("Unhandled error:", err);

    // Don't send error details in production
    const isDevelopment = process.env.NODE_ENV === "development";

    res.status(500).json({
        error: "Internal server error",
        message: isDevelopment ? err.message : "An unexpected error occurred",
        ...(isDevelopment && { stack: err.stack }),
    });
}
