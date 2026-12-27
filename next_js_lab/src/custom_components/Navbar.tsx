"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {

    const pathname = usePathname();

    const [menuOpen, setMenuOpen] = useState<boolean>(false);

    const links = [
        { name: "Home", href: "/" },
        { name: "Products", href: "/products" },
        { name: "About", href: "/about" },
        { name: "Help", href: "/help" },
        { name: "Rendering", href: "/rendering" }
    ];

    return (

        <nav className="bg-white dark:bg-slate-800 shadow-md">

            <div className="
                max-w-6xl mx-auto
                flex flex-wrap items-center
                justify-between gap-4
                px-4 sm:px-6 lg:px-8 py-4
            ">

                <h2 className="
                    text-xl sm:text-2xl font-bold
                    text-brand dark:text-indigo-300
                ">
                    Product Inventory
                </h2>

                {/* Mobile Menu Button */}

                <Button
                    variant="secondary"
                    className="md:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? "✕ Close" : "☰ Menu"}
                </Button>

                {/* Navigation Links */}

                <div className={`
                    ${menuOpen ? "flex" : "hidden"}
                    w-full flex-col gap-2
                    md:flex md:w-auto md:flex-row
                    md:items-center md:gap-3
                `}>

                    {links.map((link) => {

                        const isActive =
                            pathname === link.href ||
                            pathname.startsWith(link.href + "/");

                        return (

                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className={`
                                    px-4 py-3 rounded-lg
                                    font-semibold transition-colors

                                    ${isActive
                                        ? "bg-brand text-white hover:bg-brand-dark"
                                        : "text-slate-700 hover:bg-indigo-50 hover:text-brand dark:text-slate-200 dark:hover:bg-slate-700"
                                    }
                                `}
                            >
                                {link.name}
                            </Link>

                        );

                    })}

                    <ThemeToggle />

                </div>

            </div>

        </nav>

    );
}