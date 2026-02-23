import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import noteRoutes from "./routes/noteRoutes.js";
import { connectDB } from "./config/db.js";
import { globalLimiter } from "./middleware/rateLimiters.js";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Enable CORS for all routes in development environment
if (process.env.NODE_ENV !== "production") {
    app.use(
        cors({
            origin: "http://localhost:5173",
        }),
    );
}

app.use(express.json()); // Middleware to parse JSON request bodies
app.use(globalLimiter); //Apply global rate limiting

// app.use((req, res, next) => {
//     console.log(
//         `Your request method is: ${req.method} and the request URL is: ${req.url}`,
//     );
//     next();
// });

app.use("/api/notes", noteRoutes); // Mount note routes at /api/notes

if (process.env.NODE_ENV === "production") {
    app.use(
        express.static(
            path.join(__dirname, "../../frontend/my-react-app/dist"),
        ),
    );

    app.get(/.*/, (req, res) => {
        res.sendFile(
            path.join(
                __dirname,
                "../../frontend/my-react-app/dist",
                "index.html",
            ),
        );
    });
}

try {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server is currently running on http://localhost:${PORT}`);
    });
} catch (error) {
    console.error("Failed to start server:", error);
}
