"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import ProductCard from "@/custom_components/ProductCard";
import type { Product } from "@/types/product";
import styles from "@/custom_components/ProductCard.module.css";

export default function CategoryProducts() {

    const { cat } = useParams<{ cat: string }>();

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {

        async function getCategoryProducts() {

            setLoading(true);
            setError("");

            try {

                const response = await axios.get(
                    "http://localhost:4000/products/category/"
                    + encodeURIComponent(cat)
                );

                setProducts(response.data.data);

            } catch {

                setError("Failed to load category products");

            } finally {

                setLoading(false);
            }
        }

        getCategoryProducts();

    }, [cat]);

    return (
        <div>

            <h1>Category: {cat}</h1>

            {loading && <p>Loading products...</p>}

            {error && <p style={{ color: "red" }}>{error}</p>}

            {!loading && !error && products.length === 0 && (
                <p>No products found in this category</p>
            )}

            {!loading && !error && (

                <div className={styles.grid}>

                    {products.map((product) => (

                        <ProductCard
                            key={product.id}
                            product={product}
                        />

                    ))}

                </div>

            )}

            <Link href="/products" className={styles.details}>
                Back to Products
            </Link>

        </div>
    );
}