"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import PriceStockForm from "@/custom_components/PriceStockForm";
import type { Product } from "@/types/product";
import styles from "@/custom_components/ProductCard.module.css";

export default function ProductDetails() {

    const { id } = useParams<{ id: string }>();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");
    const [updateError, setUpdateError] = useState<string>("");
    const [toggleError, setToggleError] = useState<string>("");

    // Get Single Product

    async function getProduct(productId: string) {

        setLoading(true);
        setError("");

        try {

            const response = await axios.get(
                "http://localhost:4000/products/" + productId
            );

            setProduct(response.data.data);

        } catch (error) {

            if (
                axios.isAxiosError(error) &&
                error.response?.status === 404
            ) {
                setError(
                    error.response.data.message || "Product not found"
                );
            }
            else {
                setError("Failed to load product");
            }

        } finally {

            setLoading(false);
        }
    }

    useEffect(() => {

        getProduct(id);

    }, [id]);

    // PATCH: Update Price and Stock

    async function updatePriceStock(price: number, stock: number) {

        setUpdateError("");

        try {

            await axios.patch(
                "http://localhost:4000/products/" + id,
                {
                    price: price,
                    stock: stock
                }
            );

            await getProduct(id);

        } catch (error) {

            if (axios.isAxiosError(error)) {

                const message = error.response?.data?.message;

                if (Array.isArray(message)) {
                    setUpdateError(message.join("\n"));
                }
                else {
                    setUpdateError(message || "Update failed");
                }

            }
            else {
                setUpdateError("Update failed");
            }
        }
    }

    // PATCH: Toggle Product Status

    async function toggleActive() {

        setToggleError("");

        try {

            const response = await axios.patch(
                "http://localhost:4000/products/" + id + "/toggle"
            );

            setProduct(response.data.data);

        } catch (error) {

            if (axios.isAxiosError(error)) {

                const message = error.response?.data?.message;

                setToggleError(
                    Array.isArray(message)
                        ? message.join("\n")
                        : message || "Failed to change product status"
                );

            }
            else {
                setToggleError("Failed to change product status");
            }
        }
    }

    if (loading) {
        return <p>Loading product...</p>;
    }

    if (error || product === null) {
        return (
            <div>

                <p style={{ color: "red" }}>
                    {error || "Product not found"}
                </p>

                <Link href="/products" className={styles.details}>
                    Back to Products
                </Link>

            </div>
        );
    }

    return (
        <div>

            <h1>Product Details</h1>

            <div className={styles.card}>

                <h2>{product.name}</h2>

                <p>Product ID: {product.id}</p>

                <p>Category: {product.category}</p>

                <p>Price: ${product.price}</p>

                <p>Stock: {product.stock}</p>

                <p>
                    Description: {product.description || "No description"}
                </p>

                <p className={
                    product.isActive ? styles.active : styles.inactive
                }>
                    Status: {product.isActive ? "Active" : "Inactive"}
                </p>

                <p>Created At: {product.createdAt.slice(0, 10)}</p>

                <p>Updated At: {product.updatedAt.slice(0, 10)}</p>

                {/* Toggle Active Button */}

                <button
                    type="button"
                    onClick={toggleActive}
                    className={styles.details}
                    style={{ marginRight: "12px" }}
                >
                    Toggle Active
                </button>

                {/* Edit Product Link */}

                <Link
                    href={"/products/" + id + "/edit"}
                    className={styles.details}
                    style={{ marginRight: "12px" }}
                >
                    Edit
                </Link>

                {/* Back to Products */}

                <Link href="/products" className={styles.details}>
                    Back to Products
                </Link>

                {toggleError && (
                    <p style={{
                        color: "red",
                        whiteSpace: "pre-line"
                    }}>
                        {toggleError}
                    </p>
                )}

            </div>

            {/* Update Price and Stock */}

            <div style={{ marginTop: "24px" }}>

                {updateError && (
                    <p style={{
                        color: "red",
                        whiteSpace: "pre-line"
                    }}>
                        {updateError}
                    </p>
                )}

                <PriceStockForm
                    price={product.price}
                    stock={product.stock}
                    onUpdate={updatePriceStock}
                />

            </div>

        </div>
    );
}