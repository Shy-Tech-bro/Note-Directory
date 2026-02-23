import axios from "axios";

export function formatDate(date) {
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

// API client with rate limit handling
const BASE_URL =
    import.meta.env.MODE === "development"
        ? "http://localhost:5001/api"
        : "/api"; // Adjust the base URL for development and production
export const apiClient = axios.create({
    baseURL: BASE_URL,
});

// Interceptor for handling rate limit errors
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 429) {
            const retryAfter = error.response.headers["retry-after"];
            const message =
                error.response.data?.message ||
                "Too many requests, please try again later";

            const errorWithRetry = new Error(message);
            errorWithRetry.isRateLimited = true;
            errorWithRetry.retryAfter = retryAfter
                ? parseInt(retryAfter) * 1000
                : 60000; // Default 60 seconds

            throw errorWithRetry;
        }
        throw error;
    },
);
