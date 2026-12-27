"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import ProductForm from "@/custom_components/ProductForm";
import type { ProductFormValues } from "@/custom_components/ProductForm";
import type { Product } from "@/types/product";

export default function EditProduct() {

    const { id } = useParams<{ id: string }>();

    const router = useRouter();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");
    const [updateError, setUpdateError] = useState<string>("");

    // GET: Single Product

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

                if (
                    axios.isAxiosError(error) &&
                    error.response?.status === 404
                ) {

                    setError(
                        error.response.data.message ||
                        "Product not found"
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

    // PUT: Update Full Product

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

                setUpdateError(
                    Array.isArray(message)
                        ? message.join("\n")
                        : message || "Failed to update product"
                );

            }
            else {

                setUpdateError("Failed to update product");
            }
        }
    }

    const errorClass = `
        mb-4 p-4 rounded-lg
        border border-red-200
        bg-red-50 text-red-700
        dark:bg-red-950 dark:text-red-300
        dark:border-red-800
        whitespace-pre-line
    `;

    const backLinkClass = `
        inline-block px-4 py-3
        rounded-lg font-semibold
        bg-slate-200 text-slate-800
        hover:bg-slate-300
        dark:bg-slate-700 dark:text-slate-100
        dark:hover:bg-slate-600
        transition-colors
    `;

    if (loading) {

        return <p>Loading product...</p>;
    }

    if (error || product === null) {

        return (

            <div className="max-w-2xl mx-auto">

                <p className={errorClass}>
                    {error || "Product not found"}
                </p>

                <Link
                    href="/products"
                    className={backLinkClass}
                >
                    ← Back to Products
                </Link>

            </div>

        );
    }

    const initialValues: ProductFormValues = {

        name: product.name,

        description: product.description || "",

        price: String(product.price),

        stock: String(product.stock),

        category: product.category,

        isActive: product.isActive

    };

    return (

        <div className="max-w-2xl mx-auto">

            <h1 className="
                text-3xl font-bold mb-6
                text-brand dark:text-indigo-300
            ">
                Edit Product
            </h1>

            {updateError && (

                <p className={errorClass}>
                    {updateError}
                </p>

            )}

            <ProductForm
                initialValues={initialValues}
                onSubmit={updateProduct}
            />

            <div className="mt-5">

                <Link
                    href={"/products/" + id}
                    className={backLinkClass}
                >
                    ← Back to Product Details
                </Link>

            </div>

        </div>

    );
}