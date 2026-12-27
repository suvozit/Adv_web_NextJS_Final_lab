"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import type { Product } from "@/types/product";

export default function CSR() {

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");
    const [loadTime, setLoadTime] = useState<string>("");

    // Load Products in Browser

    useEffect(() => {

        async function getProducts() {

            try {

                const response = await axios.get(
                    "http://localhost:4000/products"
                );

                setProducts(response.data.data);

                setLoadTime(
                    new Date().toLocaleString("en-GB", {
                        timeZone: "Asia/Dhaka"
                    })
                );

            } catch {

                setError("Failed to load products");

            } finally {

                setLoading(false);
            }
        }

        getProducts();

    }, []);

    return (

        <div>

            <h1 className="
                text-3xl font-bold mb-6
                text-brand dark:text-indigo-300
            ">
                CSR - Client-Side Rendering
            </h1>

            {loading && <p>Loading...</p>}

            {error && (

                <p className="
                    p-4 rounded-lg mb-4
                    bg-red-50 text-red-700
                    border border-red-200
                    dark:bg-red-950 dark:text-red-300
                    dark:border-red-800
                ">
                    {error}
                </p>

            )}

            {!loading && !error && (

                <div>

                    <div className="
                        bg-indigo-100 dark:bg-slate-800
                        rounded-xl p-5 mb-6
                    ">

                        <h2 className="
                            text-xl font-bold
                            text-brand dark:text-indigo-300
                        ">
                            Data Loaded in Browser
                        </h2>

                        <p className="mt-2">
                            Load Time: {loadTime}
                        </p>

                    </div>

                    <div className="
                        bg-white dark:bg-slate-800
                        border border-slate-200
                        dark:border-slate-700
                        rounded-2xl p-6 shadow-md
                    ">

                        <h2 className="text-xl font-bold mb-4">
                            Product Names
                        </h2>

                        <p className="mb-4">
                            Total Products: {products.length}
                        </p>

                        <ul className="list-disc pl-6 space-y-3">

                            {products.map((product) => (

                                <li key={product.id}>
                                    {product.name}
                                </li>

                            ))}

                        </ul>

                    </div>

                </div>

            )}

            <Link
                href="/rendering"
                className="
                    inline-block mt-6 px-4 py-3
                    rounded-lg font-semibold
                    bg-brand text-white hover:bg-brand-dark
                    dark:bg-indigo-600 dark:hover:bg-indigo-700
                "
            >
                ← Back to Rendering
            </Link>

        </div>

    );
}