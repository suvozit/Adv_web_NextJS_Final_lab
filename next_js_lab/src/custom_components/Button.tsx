import type { ReactNode } from "react";

type ButtonProps = {
    children: ReactNode,
    variant?: "primary" | "secondary" | "danger",
    type?: "button" | "submit",
    onClick?: () => void,
    disabled?: boolean,
    className?: string
};

export default function Button({
    children,
    variant = "primary",
    type = "button",
    onClick,
    disabled = false,
    className = ""
}: ButtonProps) {

    const colors = {

        primary: `
            bg-brand text-white hover:bg-brand-dark
            dark:bg-indigo-600 dark:hover:bg-indigo-700
        `,

        secondary: `
            bg-slate-200 text-slate-800 hover:bg-slate-300
            dark:bg-slate-700 dark:text-slate-100
            dark:hover:bg-slate-600
        `,

        danger: `
            bg-red-600 text-white hover:bg-red-700
            dark:bg-red-600 dark:hover:bg-red-700
        `
    };

    return (

        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
                px-4 py-3 rounded-lg font-semibold
                cursor-pointer transition-colors
                disabled:opacity-50
                disabled:cursor-not-allowed

                ${colors[variant]}
                ${className}
            `}
        >

            {children}

        </button>

    );
}