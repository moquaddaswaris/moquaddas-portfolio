import React from "react";

const Button = ({
    children,
    variant = "primary",
    size = "md",
    type = "button",
    onClick,
    className = "",
    disabled = false,
}) => {
    const variants = {
        primary:
            "bg-buttons text-background hover:opacity-60 transition-all duration-300 hover:-translate-y-0.5 active:scale-95",

        secondary:
            "border border-foreground text-foreground hover:bg-foreground hover:text-background transition-all duration-300 hover:-translate-y-0.5 active:scale-95",

        ghost:
            "text-foreground hover:bg-black/5 font-bold",
    };

    const sizes = {
        sm: "px-3 py-2 text-sm",
        md: "px-5 py-2.5 text-base",
        lg: "px-7 py-4 text-lg",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
        rounded-3xl
        font-semibold
        transition-all
        duration-200
        cursor-pointer
        disabled:opacity-50
        disabled:cursor-not-allowed
        font-sans
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
        >
            {children}
        </button>
    );
};

export default Button;