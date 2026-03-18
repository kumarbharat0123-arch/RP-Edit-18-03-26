import React from 'react';

interface BlogPatternProps {
    index: number;
    className?: string;
}

export const BlogPattern: React.FC<BlogPatternProps> = ({ index, className = "" }) => {
    // We use professional minimal pattern images
    const patterns = [
        "/images/blog/pattern-1.png",
        "/images/blog/pattern-2.png",
        "/images/blog/pattern-3.png",
        "/images/blog/pattern-4.png",
        "/images/blog/pattern-5.png"
    ];

    const selectedImage = patterns[index % patterns.length];

    return (
        <div className={`overflow-hidden flex items-center justify-center ${className}`}>
            <img 
                src={selectedImage} 
                alt="Blog Pattern" 
                className="w-full h-full object-cover"
            />
        </div>
    );
};
