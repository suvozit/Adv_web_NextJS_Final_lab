"use client";

import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Link from "next/link";
import ProductCard from "@/custom_components/ProductCard";
import ProductSkeleton from "@/custom_components/ProductSkeleton";
import Button from "@/custom_components/Button";
import type { Product } from "@/types/product";

export default function Products() {

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");
    const [keyword, setKeyword] = useState<string>("");
    const [toggleError, setToggleError] = useState<string>("");
    const [deleteError, setDeleteError] = useState<string>("");

    const [selectedProduct, setSelectedProduct] =
        useState<Product | null>(null);

    const deleteDialog = useRef<HTMLDialogElement>(null);

    // GET: Initial Product Loading

    useEffect(() => {

        async function loadProducts() {

            try {

                const response = await axios.get(
                    "http://localhost:4000/products"
                );

                setProducts(response.data.data);
                setError("");

            } catch {

                setError("Failed to load products");

            } finally {

                setLoading(false);
            }
        }

        loadProducts();

    }, []);

    // GET: All Products

    async function getProducts() {

        try {

            const response = await axios.get(
                "http://localhost:4000/products"
            );

            setProducts(response.data.data);
            setError("");

        } catch {

            setError("Failed to load products");

        } finally {

            setLoading(false);
        }
    }

    // GET: Search Products

    async function searchProducts() {

        if (keyword.trim() === "") {

            setLoading(true);
            setError("");

            await getProducts();
            return;
        }

        setLoading(true);
        setError("");

        try {

            const response = await axios.get(
                "http://localhost:4000/products/search",
                {
                    params: {
                        keyword: keyword.trim()
                    }
                }
            );

            setProducts(response.data.data);

        } catch {

            setError("Failed to search products");

        } finally {

            setLoading(false);
        }
    }

    // Reset Search

    function resetSearch() {

        setKeyword("");
        setLoading(true);
        setError("");

        getProducts();
    }

    // PATCH: Toggle Active Status

    async function toggleActive(id: number) {

        setToggleError("");

        try {

            const response = await axios.patch(
                "http://localhost:4000/products/" + id + "/toggle"
            );

            const updatedProduct: Product = response.data.data;

            setProducts((previousProducts) =>
                previousProducts.map((product) =>
                    product.id === id
                        ? updatedProduct
                        : product
                )
            );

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

    // Open Delete Confirmation

    function openDeleteModal(id: number) {

        const product = products.find(
            (product) => product.id === id
        );

        if (product) {

            setDeleteError("");
            setSelectedProduct(product);

            deleteDialog.current?.showModal();
        }
    }

    // Close Delete Confirmation

    function closeDeleteModal() {

        deleteDialog.current?.close();
        setSelectedProduct(null);
    }

    // DELETE: Remove Product

    async function deleteProduct() {

        if (selectedProduct === null) {
            return;
        }

        const id = selectedProduct.id;

        closeDeleteModal();

        try {

            await axios.delete(
                "http://localhost:4000/products/" + id
            );

            setProducts((previousProducts) =>
                previousProducts.filter(
                    (product) => product.id !== id
                )
            );

        } catch (error) {

            if (axios.isAxiosError(error)) {

                const message = error.response?.data?.message;

                setDeleteError(
                    Array.isArray(message)
                        ? message.join("\n")
                        : message || "Failed to delete product"
                );

            } else {

                setDeleteError("Failed to delete product");
            }
        }
    }

    // Link Styling

    const linkClass = `
        bg-brand text-white px-4 py-3
        rounded-lg font-semibold
        hover:bg-brand-dark transition-colors
        dark:bg-indigo-600 dark:hover:bg-indigo-700
    `;

    // Error Styling

    const errorClass = `
        mb-4 p-4 rounded-lg border border-red-200
        bg-red-50 text-red-700 whitespace-pre-line
        dark:bg-red-950 dark:text-red-300
        dark:border-red-800
    `;

    return (

        <div>

            {/* Heading and Add Product */}

            <div className="
                flex flex-wrap items-center
                justify-between gap-4 mb-6
            ">

                <h1 className="
                    text-3xl font-bold
                    text-brand dark:text-indigo-300
                ">
                    All Products
                </h1>

                <Link
                    href="/products/new"
                    className={linkClass}
                >
                    + Add Product
                </Link>

            </div>

            {/* Category Filtering */}

            <div className="flex flex-wrap gap-3 mb-6">

                <Link
                    href="/products"
                    className={linkClass}
                    onClick={resetSearch}
                >
                    All Categories
                </Link>

                <Link
                    href="/products/category/Electronics"
                    className={linkClass}
                >
                    Electronics
                </Link>

                <Link
                    href="/products/category/Clothing"
                    className={linkClass}
                >
                    Clothing
                </Link>

                <Link
                    href="/products/category/Home%20Appliances"
                    className={linkClass}
                >
                    Home Appliances
                </Link>

            </div>

            {/* Search Products */}

            <div className="flex flex-wrap gap-3 mb-6">

                <label
                    htmlFor="search"
                    className="sr-only"
                >
                    Search Products
                </label>

                <input
                    id="search"
                    type="text"
                    placeholder="Search products..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    className="
                        w-full sm:w-80
                        px-4 py-3 rounded-lg
                        bg-white border border-slate-300
                        text-slate-800

                        dark:bg-slate-800
                        dark:text-slate-100
                        dark:border-slate-600
                        dark:placeholder:text-slate-400

                        focus:outline-none focus:ring-2
                        focus:ring-brand/30 focus:border-brand
                    "
                />

                <Button
                    variant="primary"
                    onClick={searchProducts}
                >
                    Search
                </Button>

                <Button
                    variant="secondary"
                    onClick={resetSearch}
                >
                    Reset
                </Button>

            </div>

            {/* Loading and Error Messages */}

            {loading && <ProductSkeleton />}

            {error && (
                <p className={errorClass}>{error}</p>
            )}

            {toggleError && (
                <p className={errorClass}>{toggleError}</p>
            )}

            {deleteError && (
                <p className={errorClass}>{deleteError}</p>
            )}

            {!loading && !error && products.length === 0 && (

                <p className="text-slate-600 dark:text-slate-300">
                    No products found
                </p>

            )}

            {/* Responsive Product Grid */}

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
                            onToggle={toggleActive}
                            onDelete={openDeleteModal}
                        />

                    ))}

                </div>

            )}

            {/* Custom Delete Confirmation Modal */}

            <dialog
                ref={deleteDialog}
                aria-labelledby="delete-title"
                aria-describedby="delete-description"
                onClose={() => setSelectedProduct(null)}
                className="
                    fixed inset-0 m-auto
                    w-11/12 max-w-md p-8
                    rounded-3xl text-center
                    bg-white dark:bg-slate-800
                    shadow-2xl
                    backdrop:bg-slate-900/60
                    backdrop:backdrop-blur-sm
                "
            >

                <div className="
                    flex items-center justify-center
                    w-20 h-20 mx-auto mb-5
                    bg-red-100 text-red-600
                    dark:bg-red-900 dark:text-red-300
                    rounded-full text-4xl
                ">
                    🗑
                </div>

                <h2
                    id="delete-title"
                    className="
                        text-2xl font-bold mb-3
                        text-slate-800 dark:text-white
                    "
                >
                    Delete Product?
                </h2>

                <p
                    id="delete-description"
                    className="
                        text-slate-500 dark:text-slate-300
                        mb-2
                    "
                >
                    Are you sure you want to delete
                </p>

                <h3 className="
                    text-lg font-bold mb-4
                    text-slate-800 dark:text-white
                ">
                    {selectedProduct?.name}?
                </h3>

                <p className="
                    text-sm mb-6
                    text-red-600 dark:text-red-400
                ">
                    This action cannot be undone.
                </p>

                <div className="flex flex-wrap gap-3">

                    <Button
                        variant="secondary"
                        className="flex-1"
                        onClick={closeDeleteModal}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="danger"
                        className="flex-1"
                        onClick={deleteProduct}
                    >
                        Delete Product
                    </Button>

                </div>

            </dialog>

        </div>

    );
}