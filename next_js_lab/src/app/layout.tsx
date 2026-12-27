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

        <html lang="en" suppressHydrationWarning>

            <body className="
                min-h-screen
                bg-indigo-50 text-slate-800
                dark:bg-slate-900 dark:text-slate-100
            ">

                <Navbar />

                <main className="
                    max-w-6xl mx-auto w-full
                    px-4 sm:px-6 lg:px-8
                    py-6 sm:py-8
                ">

                    {children}

                </main>

            </body>

        </html>

    );
}