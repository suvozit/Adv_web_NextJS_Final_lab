"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import ProductCard from "@/custom_components/ProductCard";
import ProductSkeleton from "@/custom_components/ProductSkeleton";
import type { Product } from "@/types/product";

export default function CategoryProducts() {

    const { category } = useParams<{ category: string }>();

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    // Get Products by Category

    useEffect(() => {

        async function getCategoryProducts() {

            setLoading(true);
            setError("");

            try {

                const response = await axios.get(
                    "http://localhost:4000/products/category/" +
                    encodeURIComponent(category)
                );

                setProducts(response.data.data);

            } catch {

                setError("Failed to load category products");

            } finally {

                setLoading(false);
            }
        }

        getCategoryProducts();

    }, [category]);

    return (

        <div>

            <div className="
                flex flex-wrap items-center
                justify-between gap-4 mb-6
            ">

                <h1 className="
                    text-3xl font-bold
                    text-brand dark:text-indigo-300
                ">
                    {category} Products
                </h1>

                <Link
                    href="/products"
                    className="
                        bg-slate-200 text-slate-800
                        hover:bg-slate-300
                        dark:bg-slate-700 dark:text-slate-100
                        dark:hover:bg-slate-600
                        px-4 py-3 rounded-lg
                        font-semibold transition-colors
                    "
                >
                    ← All Products
                </Link>

            </div>

            {loading && <ProductSkeleton />}

            {error && (

                <p className="
                    p-4 mb-4 rounded-lg
                    bg-red-50 text-red-700
                    border border-red-200
                    dark:bg-red-950 dark:text-red-300
                    dark:border-red-800
                ">
                    {error}
                </p>

            )}

            {!loading && !error && products.length === 0 && (

                <p className="text-slate-600 dark:text-slate-300">
                    No products found in this category
                </p>

            )}

            {!loading && !error && (

                <div className="
                    grid grid-cols-1
                    md:grid-cols-2 lg:grid-cols-3
                    gap-6
                ">

                    {products.map((product) => (

                        <ProductCard
                            key={product.id}
                            product={product}
                        />

                    ))}

                </div>

            )}

        </div>

    );
}