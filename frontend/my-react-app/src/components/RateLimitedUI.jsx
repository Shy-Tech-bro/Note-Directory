import React, { useState, useEffect } from "react";
import { ZapIcon } from "lucide-react";

const RateLimitedUI = ({ retryAfter = 60000 }) => {
    const [secondsRemaining, setSecondsRemaining] = useState(
        Math.ceil(retryAfter / 1000)
    );

    useEffect(() => {
        const timer = setInterval(() => {
            setSecondsRemaining((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [retryAfter]);

    return (
        <div className="flex items-center justify-center p-4 bg-red-100 border border-red-300 rounded-lg m-4">
            <ZapIcon className="w-6 h-6 text-red-500 mr-2" />
            <div className="flex flex-col">
                <span className="text-red-700 font-semibold">
                    Rate Limited!
                </span>
                <span className="text-red-600 text-sm">
                    Please wait {secondsRemaining}s before trying again.
                </span>
            </div>
        </div>
    );
};

export default RateLimitedUI;
