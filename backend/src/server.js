import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import noteRoutes from "./routes/noteRoutes.js";
import { connectDB } from "./config/db.js";
import { globalLimiter } from "./middleware/rateLimiters.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
    cors({
        origin: "http://localhost:5173",
    }),
); // Enable CORS for all routes
app.use(express.json()); // Middleware to parse JSON request bodies
app.use(globalLimiter); //Apply global rate limiting

// app.use((req, res, next) => {
//     console.log(
//         `Your request method is: ${req.method} and the request URL is: ${req.url}`,
//     );
//     next();
// });

app.use("/api/notes", noteRoutes); // Mount note routes at /api/notes

try {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server is currently running on http://localhost:${PORT}`);
    });
} catch (error) {
    console.error("Failed to start server:", error);
}
