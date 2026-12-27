"use client";

import { useEffect } from "react";
import Button from "./Button";

export default function ThemeToggle() {

    // Restore Saved Theme

    useEffect(() => {

        const savedTheme = localStorage.getItem("theme");

        document.documentElement.classList.toggle(
            "dark",
            savedTheme === "dark"
        );

    }, []);

    // Change Theme

    function toggleTheme() {

        const isDark =
            document.documentElement.classList.toggle("dark");

        localStorage.setItem(
            "theme",
            isDark ? "dark" : "light"
        );
    }

    return (

        <Button
            variant="secondary"
            onClick={toggleTheme}
        >

            <span className="dark:hidden">
                🌙 Dark Mode
            </span>

            <span className="hidden dark:inline">
                ☀️ Light Mode
            </span>

        </Button>

    );
}