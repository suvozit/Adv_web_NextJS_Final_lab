"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import ProductForm from "@/custom_components/ProductForm";
import type { ProductFormValues } from "@/custom_components/ProductForm";

type CreateProductData = {
    name: string,
    price: number,
    category: string,
    description?: string,
    stock?: number,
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

    // POST: Create Product

    async function addProduct(values: ProductFormValues) {

        setError("");

        const data: CreateProductData = {

            name: values.name.trim(),
            price: Number(values.price),
            category: values.category.trim()

        };

        if (values.description.trim() !== "") {

            data.description = values.description.trim();
        }

        if (values.stock.trim() !== "") {

            data.stock = Number(values.stock);
        }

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

                setError(
                    Array.isArray(message)
                        ? message.join("\n")
                        : message || "Failed to add product"
                );

            }
            else {
                setError("Failed to add product");
            }
        }
    }

    return (

        <div className="max-w-2xl mx-auto">

            <h1 className="
                text-3xl font-bold mb-6
                text-brand dark:text-indigo-300
            ">
                Add Product
            </h1>

            {error && (

                <p className="
                    mb-4 p-4 rounded-lg
                    border border-red-200
                    bg-red-50 text-red-700
                    dark:bg-red-950 dark:text-red-300
                    dark:border-red-800
                    whitespace-pre-line
                ">
                    {error}
                </p>

            )}

            <ProductForm
                initialValues={initialValues}
                onSubmit={addProduct}
            />

            <div className="mt-6">

                <Link
                    href="/products"
                    className="
                        inline-block px-4 py-3
                        rounded-lg font-semibold
                        bg-slate-200 text-slate-800
                        hover:bg-slate-300
                        dark:bg-slate-700 dark:text-slate-100
                        dark:hover:bg-slate-600
                        transition-colors
                    "
                >
                    ← Back to Products
                </Link>

            </div>

        </div>

    );
}