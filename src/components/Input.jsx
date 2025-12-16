import React, { useId } from 'react';

const Input = React.forwardRef(({ label, type = "text", className = "", ...props }, ref) => {
    const id = useId();
    return (
        <div className='w-full mb-4'>
            {label && (
                <label 
                    className='inline-block mb-1 pl-1 text-sm text-textLight font-medium' 
                    htmlFor={id}>
                    {label}
                </label>
            )}
            <input
                type={type}
                className={`w-full px-4 py-3 rounded-lg bg-white border border-gray-200 text-textMain focus:bg-gray-50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-200 ${className}`}
                ref={ref}
                {...props}
                id={id}
            />
        </div>
    )
});

export default Input;