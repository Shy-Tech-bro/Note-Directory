import { rateLimit } from "express-rate-limit";

// Global limiter - strict for all routes
export const globalLimiter = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 minutes
    max: 15, // 15 requests per window
    message: "Too many requests, please try again later",
    standardHeaders: true, // Return rate limit info in RateLimit-* headers
    legacyHeaders: false, // Disable X-RateLimit-* headers
});

// Creategate limiter - stricter for create operations
export const createLimiter = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 minutes
    max: 5, // 5 creates per 10 minutes
    message: "Too many notes created, please wait before creating more",
    skipSuccessfulRequests: false,
});

// Update/Delete limiter
export const modifyLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 20, // 20 updates/deletes per 15 minutes
    message: "Too many modifications, please wait before making more changes",
});

// Read limiter (generous for read operations)
export const readLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 100, // 100 reads per minute
    skipSuccessfulRequests: true,
});
