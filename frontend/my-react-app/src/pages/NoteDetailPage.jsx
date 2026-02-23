import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router";
import { apiClient } from "../lib/utils.js";
import { toast } from "sonner";
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react";

const NoteDetailPage = () => {
    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const navigate = useNavigate();

    const { id } = useParams();

    console.log({ id });

    useEffect(() => {
        const fetchNote = async () => {
            try {
                const res = await apiClient.get(`/notes/${id}`);
                setNote(res.data);
            } catch (error) {
                console.log("Error in fetching note", error);
                toast.error("Failed to fetch note.");
            } finally {
                setLoading(false);
            }
        };
        fetchNote();
    }, [id]);

    console.log({ note });

    if (loading || !note) {
        return (
            <div className="min-h-screen bg-base-200 flex items-center justify-center">
                <LoaderIcon className="animate-spin size-10" />
            </div>
        );
    }

    const handleDelete = async () => {
        if (
            !globalThis.confirm(
                "Are you sure you want to delete this note? This action cannot be undone.",
            )
        )
            return;

        try {
            await apiClient.delete(`/notes/${id}`);
            navigate("/");
            toast.success("Note deleted successfully");
        } catch (error) {
            console.log("Error in handling request", error);
            toast.error("Failed to delete note. Try again later.");
        }
    };

    const handleSave = async () => {
        if (!note.title.trim() || !note.content.trim()) {
            toast.error("Please fill in all fields");
            return;
        }

        setSaving(true);

        try {
            const res = await apiClient.put(`/notes/${id}`, note);
            toast.success("Note updated successfully");
            setNote(res.data);
            navigate("/");
        } catch (error) {
            console.log("Error in updating note", error);
            toast.error("Failed to update note. Try again later.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-base-200">
            <div className="container mx-auto px-4 py-8 ">
                <div className="max-w-2xl mx-auto">
                    <div className="flex items-center justify-between mb-6">
                        <Link to="/" className="btn btn-ghost">
                            <ArrowLeftIcon className="h-5 w-5" />
                            Back to Notes
                        </Link>
                        <button
                            onClick={handleDelete}
                            className="btn btn-error btn-outline"
                        >
                            <Trash2Icon className="h-5 w-5" /> Delete Note
                        </button>
                    </div>

                    <div className="card bg-base-100">
                        <div className="card-body">
                            <div className="form-control mb-4">
                                <label className="label">
                                    <span className="label-text">Title</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Note Title"
                                    className="input input-bordered"
                                    value={note.title}
                                    onChange={(e) =>
                                        setNote({
                                            ...note,
                                            title: e.target.value,
                                        })
                                    }
                                />
                            </div>
                            <div className="form-control mb-4">
                                <label className="label">
                                    <span className="label-text">Content</span>
                                </label>
                                <textarea
                                    name="content"
                                    id="content"
                                    className="textarea textarea-bordered w-full h-32"
                                    placeholder="Write your content here..."
                                    value={note.content}
                                    onChange={(e) =>
                                        setNote({
                                            ...note,
                                            content: e.target.value,
                                        })
                                    }
                                />
                            </div>
                            <div className="card-actions justify-end">
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={saving}
                                    onClick={handleSave}
                                >
                                    {saving ? "Saving..." : "Save Note"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NoteDetailPage;
