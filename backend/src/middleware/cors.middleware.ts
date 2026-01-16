/**
 * CORS Middleware
 * Configures CORS for localhost development
 */

import { Request, Response, NextFunction } from "express";

export function corsMiddleware(req: Request, res: Response, next: NextFunction): void {
    // Allow localhost origins for development and Adobe Express
    const origin = req.headers.origin;
    const allowedOrigins = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://localhost:8080",
        "https://express.adobe.com",
        "https://new.express.adobe.com",
        "https://www.express.adobe.com",
    ];

    if (origin && allowedOrigins.includes(origin)) {
        res.setHeader("Access-Control-Allow-Origin", origin);
    } else if (process.env.NODE_ENV === "development") {
        // In development, allow any localhost or Adobe Express origins
        if (origin?.includes("localhost") || origin?.includes("express.adobe.com")) {
            res.setHeader("Access-Control-Allow-Origin", origin);
        }
    }

    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Access-Control-Allow-Credentials", "true");

    // Handle preflight requests
    if (req.method === "OPTIONS") {
        res.sendStatus(204);
        return;
    }

    next();
}
