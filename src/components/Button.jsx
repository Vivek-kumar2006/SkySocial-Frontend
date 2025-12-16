import React from 'react';

export default function Button({
    children,
    type = "button",
    bgColor = "bg-primary",
    textColor = "text-white", // Fixed: Removed the stray ' here
    className = "",
    ...props
}) {
    return (
        <button 
            type={type} // Fixed: Passed the type prop here
            className={`px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity duration-200 ${bgColor} ${textColor} ${className}`} 
            {...props}
        >
            {children}
        </button>
    );
}