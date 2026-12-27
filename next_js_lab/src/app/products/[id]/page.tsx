"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import Button from "@/custom_components/Button";
import PriceStockForm from "@/custom_components/PriceStockForm";
import type { Product } from "@/types/product";

export default function ProductDetails() {

    const { id } = useParams<{ id: string }>();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [loadedId, setLoadedId] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [updateError, setUpdateError] = useState<string>("");
    const [toggleError, setToggleError] = useState<string>("");

    // GET: Initial Product Loading

    useEffect(() => {

        let ignore = false;

        async function loadProduct() {

            try {

                const response = await axios.get(
                    "http://localhost:4000/products/" + id
                );

                if (!ignore) {

                    setProduct(response.data.data);
                    setError("");
                }

            } catch (error) {

                if (!ignore) {

                    setProduct(null);

                    if (
                        axios.isAxiosError(error) &&
                        error.response?.status === 404
                    ) {

                        setError(
                            error.response.data.message ||
                            "Product not found"
                        );

                    } else {

                        setError("Failed to load product");
                    }
                }

            } finally {

                if (!ignore) {

                    setLoadedId(id);
                    setLoading(false);
                }
            }
        }

        loadProduct();

        return () => {
            ignore = true;
        };

    }, [id]);

    // GET: Single Product

    async function getProduct(productId: string) {

        try {

            const response = await axios.get(
                "http://localhost:4000/products/" + productId
            );

            setProduct(response.data.data);
            setError("");

        } catch (error) {

            setProduct(null);

            if (
                axios.isAxiosError(error) &&
                error.response?.status === 404
            ) {

                setError(
                    error.response.data.message ||
                    "Product not found"
                );

            } else {

                setError("Failed to load product");
            }

        } finally {

            setLoadedId(productId);
            setLoading(false);
        }
    }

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

            setLoading(true);
            setError("");

            await getProduct(id);

        } catch (error) {

            if (axios.isAxiosError(error)) {

                const message = error.response?.data?.message;

                setUpdateError(
                    Array.isArray(message)
                        ? message.join("\n")
                        : message || "Update failed"
                );

            } else {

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

            } else {

                setToggleError("Failed to change product status");
            }
        }
    }

    // Link Styling

    const linkClass = `
        bg-brand text-white
        hover:bg-brand-dark
        dark:bg-indigo-600 dark:hover:bg-indigo-700
        px-4 py-3 rounded-lg
        font-semibold transition-colors
    `;

    const backLinkClass = `
        bg-slate-200 text-slate-800
        hover:bg-slate-300
        dark:bg-slate-700 dark:text-slate-100
        dark:hover:bg-slate-600
        px-4 py-3 rounded-lg
        font-semibold transition-colors
    `;

    // Error Styling

    const errorClass = `
        mb-4 p-4 rounded-lg
        border border-red-200
        bg-red-50 text-red-700
        dark:bg-red-950 dark:text-red-300
        dark:border-red-800
        whitespace-pre-line
    `;

    if (loading || loadedId !== id) {

        return <p>Loading product...</p>;
    }

    if (error || product === null) {

        return (

            <div>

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

    return (

        <div>

            <h1 className="
                text-3xl font-bold mb-6
                text-brand dark:text-indigo-300
            ">
                Product Details
            </h1>

            <div className="
                grid grid-cols-1 lg:grid-cols-2
                gap-6 items-start
            ">

                {/* Product Details Card */}

                <div className="
                    bg-white dark:bg-slate-800
                    border border-slate-200
                    dark:border-slate-700
                    rounded-2xl p-6 shadow-md
                ">

                    <h2 className="
                        text-2xl font-bold mb-5
                        text-brand dark:text-indigo-300
                    ">
                        {product.name}
                    </h2>

                    <div className="
                        space-y-3
                        text-slate-700 dark:text-slate-200
                    ">

                        <p>Product ID: {product.id}</p>

                        <p>Category: {product.category}</p>

                        <p>Price: ${product.price}</p>

                        <p>Stock: {product.stock}</p>

                        <p>
                            Description: {product.description || "No description"}
                        </p>

                        <p>
                            Created At: {product.createdAt.slice(0, 10)}
                        </p>

                        <p>
                            Updated At: {product.updatedAt.slice(0, 10)}
                        </p>

                    </div>

                    {/* Status Badges */}

                    <div className="flex flex-wrap gap-2 mt-4">

                        <span className={`
                            px-3 py-1 rounded-full
                            text-sm font-semibold

                            ${product.isActive
                                ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                                : "bg-gray-200 text-gray-600 dark:bg-slate-700 dark:text-slate-200"
                            }
                        `}>
                            {product.isActive ? "Active" : "Inactive"}
                        </span>

                        {product.stock < 10 && (

                            <span className="
                                px-3 py-1 rounded-full
                                text-sm font-semibold
                                bg-red-100 text-red-700
                                dark:bg-red-900 dark:text-red-300
                            ">
                                Low Stock
                            </span>

                        )}

                    </div>

                    {/* Action Buttons */}

                    <div className="flex flex-wrap gap-3 mt-6">

                        <Button
                            variant="secondary"
                            onClick={toggleActive}
                        >
                            Toggle Active
                        </Button>

                        <Link
                            href={"/products/" + id + "/edit"}
                            className={linkClass}
                        >
                            Edit Product
                        </Link>

                        <Link
                            href="/products"
                            className={backLinkClass}
                        >
                            Back to Products
                        </Link>

                    </div>

                    {toggleError && (

                        <p className={errorClass + " mt-4"}>
                            {toggleError}
                        </p>

                    )}

                </div>

                {/* Update Price and Stock Form */}

                <div>

                    {updateError && (

                        <p className={errorClass}>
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

        </div>

    );
}