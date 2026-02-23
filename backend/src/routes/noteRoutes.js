import express from "express";
import {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote,
} from "../controller/noteControllers.js";
import {
    createLimiter,
    modifyLimiter,
    readLimiter,
} from "../middleware/rateLimiters.js";

const router = express.Router();

router.get("/", readLimiter, getAllNotes);
router.get("/:id", readLimiter, getNoteById);
router.post("/", createLimiter, createNote);
router.put("/:id", modifyLimiter, updateNote);
router.delete("/:id", modifyLimiter, deleteNote);

export default router;
