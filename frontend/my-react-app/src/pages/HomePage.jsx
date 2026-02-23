import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import RateLimitedUI from "../components/RateLimitedUI.jsx";
import NoteCard from "../components/NoteCard.jsx";
import { apiClient } from "../lib/utils.js";
import { toast } from "sonner";
import LoaderComponent from "../components/Loader.jsx";
import NoteNotFound from "../components/NoteNotFound.jsx";

const HomePage = () => {
    const [isRateLimited, setIsRateLimited] = useState(false);
    const [notes, setNotes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [retryAfter, setRetryAfter] = useState(0);

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await apiClient.get("/notes");
                const data = res.data;
                console.log("Fetched notes: ", data);
                setNotes(data);
                setIsRateLimited(false);
            } catch (error) {
                console.log("Error fetching notes ", error);
                if (error.isRateLimited) {
                    setIsRateLimited(true);
                    setRetryAfter(error.retryAfter);
                    toast.error(error.message);
                } else {
                    toast.error(
                        "An error occurred while fetching notes. Please try again later.",
                    );
                }
            } finally {
                setIsLoading(false);
            }
        };
        fetchNotes();
    }, []);

    return (
        <div className="min-h-screen">
            <Navbar />
            {isRateLimited && <RateLimitedUI retryAfter={retryAfter} />}

            <div className="max-w-7xl mx-auto p-4 m-6">
                {isLoading && <LoaderComponent />}

                {notes.length === 0 && !isLoading && !isRateLimited && (
                    <NoteNotFound />
                )}

                {notes.length > 0 && !isRateLimited && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                        {notes.map((note) => {
                            return (
                                <NoteCard
                                    key={note._id}
                                    note={note}
                                    setNotes={setNotes}
                                />
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default HomePage;
