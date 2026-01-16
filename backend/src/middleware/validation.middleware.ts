/**
 * Validation Middleware
 * Validates request body structure
 */

import { Request, Response, NextFunction } from "express";

export function validateGenerateTemplate(
    req: Request,
    res: Response,
    next: NextFunction
): void {
    if (!req.body || typeof req.body !== "object") {
        res.status(400).json({
            error: "Invalid request",
            message: "Request body must be a JSON object",
        });
        return;
    }

    if (!req.body.rawText) {
        res.status(400).json({
            error: "Invalid request",
            message: "rawText field is required",
        });
        return;
    }

    next();
}
