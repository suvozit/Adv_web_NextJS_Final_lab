"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import type { Product } from "@/types/product";
import styles from "./home.module.css";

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

    return (
        <div>

            <h1>Product Inventory Dashboard</h1>

            <p>Manage your products easily</p>

            {loading && <p>Loading dashboard...</p>}

            {error && <p style={{ color: "red" }}>{error}</p>}

            {!loading && !error && (

                <div className={styles.stats}>

                    <div className={styles.statCard}>
                        <h2>Total Products</h2>
                        <p>{totalProducts}</p>
                    </div>

                    <div className={styles.statCard}>
                        <h2>Active Products</h2>
                        <p>{activeProducts}</p>
                    </div>

                    <div className={styles.statCard}>
                        <h2>Total Stock</h2>
                        <p>{totalStock}</p>
                    </div>

                </div>

            )}

        </div>
    );
}