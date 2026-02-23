import React from "react";
import { Link } from "react-router";
import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { formatDate, apiClient } from "../lib/utils.js";
import { toast } from "sonner";

const NoteCard = ({ note, setNotes }) => {
    const handleDelete = async (e, id) => {
        // Implementing delele functionality
        e.preventDefault();
        if (
            !globalThis.confirm(
                "Are you sure you want to delete this note? This action cannot be undone.",
            )
        )
            return;

        try {
            await apiClient.delete(`/notes/${id}`);
            setNotes((prev) => prev.filter((note) => note._id !== id)); //This will Update the UI immediately after deletion without needing to refresh your browser....
            toast.success("Note deleted successfully");
        } catch (error) {
            console.log("Error in handling request", error);
            toast.error("Failed to delete note. Try again later.");
        }
    };
    return (
        <Link
            to={`/note/${note._id}`}
            className="card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-[#00FF9D]"
        >
            <div className="card-body">
                <h3 className="card-title text-base-content">{note.title}</h3>
                <p className="text-base-content/70 line-clamp-3">
                    {note.content}
                </p>
                <div className="card-actions justify-between items-center mt-4">
                    <span className="text-sm text-base-content/60">
                        {formatDate(new Date(note.createdAt))}
                    </span>
                    <div className="flex items-center gap-1">
                        <PenSquareIcon className="size-4" />
                        <button
                            className="btn btn-ghost btn-xs text-error"
                            onClick={(e) => handleDelete(e, note._id)}
                        >
                            <Trash2Icon className="size-4" />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default NoteCard;
