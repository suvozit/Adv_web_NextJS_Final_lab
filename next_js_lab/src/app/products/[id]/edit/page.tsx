"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import ProductForm from "@/custom_components/ProductForm";
import type { ProductFormValues } from "@/custom_components/ProductForm";
import type { Product } from "@/types/product";
import styles from "@/custom_components/ProductCard.module.css";

export default function EditProduct() {

    const { id } = useParams<{ id: string }>();

    const router = useRouter();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");
    const [updateError, setUpdateError] = useState<string>("");

    // Get Existing Product

    useEffect(() => {

        async function getProduct() {

            setLoading(true);
            setError("");

            try {

                const response = await axios.get(
                    "http://localhost:4000/products/" + id
                );

                setProduct(response.data.data);

            } catch (error) {

                if (axios.isAxiosError(error)) {
                    setError(
                        error.response?.data?.message ||
                        "Failed to load product"
                    );
                }
                else {
                    setError("Failed to load product");
                }

            } finally {

                setLoading(false);
            }
        }

        getProduct();

    }, [id]);

    // PUT: Full Update

    async function updateProduct(values: ProductFormValues) {

        setUpdateError("");

        const data = {
            name: values.name.trim(),
            description: values.description.trim() || null,
            price: Number(values.price),
            stock: Number(values.stock),
            category: values.category.trim(),
            isActive: values.isActive
        };

        try {

            await axios.put(
                "http://localhost:4000/products/" + id,
                data
            );

            router.push("/products/" + id);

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

    // Existing Product Values

    const initialValues: ProductFormValues = {
        name: product.name,
        description: product.description || "",
        price: String(product.price),
        stock: String(product.stock),
        category: product.category,
        isActive: product.isActive
    };

    return (
        <div>

            <h1>Edit Product</h1>

            {updateError && (
                <p style={{
                    color: "red",
                    whiteSpace: "pre-line"
                }}>
                    {updateError}
                </p>
            )}

            <ProductForm
                initialValues={initialValues}
                onSubmit={updateProduct}
            />

            <Link
                href={"/products/" + id}
                className={styles.details}
            >
                Back to Product Details
            </Link>

        </div>
    );
}