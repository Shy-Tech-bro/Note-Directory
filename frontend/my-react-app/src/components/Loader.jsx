import React from "react";
import { Loader } from "lucide-react";

const LoaderComponent = () => {
    return (
        <div className="text-center text-primary py-10">
            <Loader className="mx-auto mb-4 animate-spin size-5" />
            <span>Loading Notes...</span>
        </div>
    );
};

export default LoaderComponent;
