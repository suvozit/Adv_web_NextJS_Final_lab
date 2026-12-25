"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {

    const pathname = usePathname();

    return (
        <nav className="navbar">

            <h2>Product Inventory</h2>

            <div className="nav-links">

                <Link
                    href="/"
                    className={pathname === "/" ? "active-link" : ""}
                >
                    Home
                </Link>

                <Link
                    href="/products"
                    className={pathname.startsWith("/products")
                        ? "active-link" : ""}
                >
                    Products
                </Link>

                <Link
                    href="/about"
                    className={pathname === "/about" ? "active-link" : ""}
                >
                    About
                </Link>

                <Link
                    href="/help"
                    className={pathname === "/help" ? "active-link" : ""}
                >
                    Help
                </Link>

            </div>

        </nav>
    );
}