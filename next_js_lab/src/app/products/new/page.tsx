"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ProductForm from "@/custom_components/ProductForm";
import type { ProductFormValues } from "@/custom_components/ProductForm";
import styles from "@/custom_components/ProductCard.module.css";

type CreateProductData = {
    name: string,
    description?: string,
    price: number,
    stock?: number,
    category: string,
    isActive?: boolean
};

export default function AddProduct() {

    const router = useRouter();

    const [error, setError] = useState<string>("");

    const initialValues: ProductFormValues = {
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        isActive: true
    };

    async function addProduct(values: ProductFormValues) {

        setError("");

        const data: CreateProductData = {
            name: values.name.trim(),
            price: Number(values.price),
            category: values.category.trim()
        };

        // Optional Description

        if (values.description.trim() !== "") {
            data.description = values.description.trim();
        }

        // Optional Stock

        if (values.stock.trim() !== "") {
            data.stock = Number(values.stock);
        }

        // Active Status

        if (values.isActive === false) {
            data.isActive = false;
        }

        try {

            await axios.post(
                "http://localhost:4000/products",
                data
            );

            router.push("/products");

        } catch (error) {

            if (axios.isAxiosError(error)) {

                const message = error.response?.data?.message;

                if (Array.isArray(message)) {
                    setError(message.join("\n"));
                }
                else {
                    setError(message || "Failed to add product");
                }
            }
            else {
                setError("Failed to add product");
            }
        }
    }

    return (
        <div>

            <h1>Add Product</h1>

            {error && (
                <p style={{
                    color: "red",
                    whiteSpace: "pre-line"
                }}>
                    {error}
                </p>
            )}

            <ProductForm
                initialValues={initialValues}
                onSubmit={addProduct}
            />

            <Link href="/products" className={styles.details}>
                Back to Products
            </Link>

        </div>
    );
}