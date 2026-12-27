"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import type { Product } from "@/types/product";

export default function Home() {

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    // Get Products from Backend

    useEffect(() => {

        async function getProducts() {

            try {

                const response = await axios.get(
                    "http://localhost:4000/products"
                );

                setProducts(response.data.data);

            } catch {

                setError("Failed to load dashboard");

            } finally {

                setLoading(false);
            }
        }

        getProducts();

    }, []);

    // Dashboard Statistics

    const totalProducts = products.length;

    const activeProducts = products.filter(
        (product) => product.isActive === true
    ).length;

    const totalStock = products.reduce(
        (total, product) => total + product.stock, 0
    );

    // Statistics Card Styling

    const cardClass = `
        bg-white dark:bg-slate-800
        border border-slate-200 dark:border-slate-700
        rounded-2xl p-8 shadow-md text-center
    `;

    const titleClass = `
        text-lg font-semibold
        text-slate-700 dark:text-slate-200
    `;

    const valueClass = `
        text-4xl font-bold mt-4
        text-brand dark:text-indigo-300
    `;

    return (

        <div>

            <h1 className="
                text-3xl sm:text-4xl font-bold
                text-brand dark:text-indigo-300
            ">
                Product Inventory Dashboard
            </h1>

            <p className="
                text-slate-600 dark:text-slate-300
                mt-3 mb-8
            ">
                Manage your products easily
            </p>

            {loading && (
                <p>Loading dashboard...</p>
            )}

            {error && (

                <p className="
                    p-4 rounded-lg border border-red-200
                    bg-red-50 text-red-700
                    dark:bg-red-950 dark:text-red-300
                    dark:border-red-800
                ">
                    {error}
                </p>

            )}

            {!loading && !error && (

                <div className="
                    grid grid-cols-1
                    sm:grid-cols-2 lg:grid-cols-3
                    gap-6
                ">

                    {/* Total Products */}

                    <div className={cardClass}>

                        <h2 className={titleClass}>
                            Total Products
                        </h2>

                        <p className={valueClass}>
                            {totalProducts}
                        </p>

                    </div>

                    {/* Active Products */}

                    <div className={cardClass}>

                        <h2 className={titleClass}>
                            Active Products
                        </h2>

                        <p className={valueClass}>
                            {activeProducts}
                        </p>

                    </div>

                    {/* Total Stock */}

                    <div className={cardClass}>

                        <h2 className={titleClass}>
                            Total Stock
                        </h2>

                        <p className={valueClass}>
                            {totalStock}
                        </p>

                    </div>

                </div>

            )}

        </div>

    );
}