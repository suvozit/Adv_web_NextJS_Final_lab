import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/custom_components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
    title: "Product Inventory Dashboard",
    description: "Manage and view product inventory"
};

export default function RootLayout({
    children
}: { children: ReactNode }) {

    return (
        <html lang="en">

            <body>

                <Navbar />

                <main className="page-container">
                    {children}
                </main>

            </body>

        </html>
    );
}