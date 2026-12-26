"use client";

import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Link from "next/link";
import ProductCard from "@/custom_components/ProductCard";
import type { Product } from "@/types/product";
import styles from "@/custom_components/ProductCard.module.css";
import modalStyles from "./DeleteConfirm.module.css";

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

    // Get All Products

    async function getProducts() {

        setLoading(true);
        setError("");

        try {

            const response = await axios.get(
                "http://localhost:4000/products"
            );

            setProducts(response.data.data);

        } catch {

            setError("Failed to load products");

        } finally {

            setLoading(false);
        }
    }

    useEffect(() => {
        getProducts();
    }, []);

    // Search Products

    async function searchProducts() {

        if (keyword.trim() === "") {
            getProducts();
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

            }
            else {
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

            }
            else {
                setDeleteError("Failed to delete product");
            }
        }
    }

    return (
        <div>

            <h1>All Products</h1>

            {/* Add Product */}

            <Link
                href="/products/new"
                className={styles.details}
            >
                + Add Product
            </Link>

            {/* Category Filtering */}

            <div style={{
                display: "flex",
                gap: "12px",
                marginBottom: "24px",
                flexWrap: "wrap"
            }}>

                <Link
                    href="/products"
                    className={styles.details}
                    onClick={resetSearch}
                >
                    All Categories
                </Link>

                <Link
                    href="/products/category/Electronics"
                    className={styles.details}
                >
                    Electronics
                </Link>

                <Link
                    href="/products/category/Clothing"
                    className={styles.details}
                >
                    Clothing
                </Link>

                <Link
                    href="/products/category/Home%20Appliances"
                    className={styles.details}
                >
                    Home Appliances
                </Link>

            </div>

            {/* Search Products */}

            <div style={{
                display: "flex",
                gap: "12px",
                marginBottom: "24px",
                flexWrap: "wrap"
            }}>

                <input
                    type="text"
                    placeholder="Search products..."
                    aria-label="Search products"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    style={{
                        padding: "12px",
                        width: "300px",
                        border: "1px solid #cbd5e1",
                        borderRadius: "8px",
                        backgroundColor: "white"
                    }}
                />

                <button
                    onClick={searchProducts}
                    style={{
                        backgroundColor: "#6366f1",
                        color: "white",
                        padding: "12px 24px",
                        borderRadius: "8px",
                        cursor: "pointer"
                    }}
                >
                    Search
                </button>

                <button
                    onClick={resetSearch}
                    style={{
                        backgroundColor: "#64748b",
                        color: "white",
                        padding: "12px 24px",
                        borderRadius: "8px",
                        cursor: "pointer"
                    }}
                >
                    Reset
                </button>

            </div>

            {loading && <p>Loading products...</p>}

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}

            {toggleError && (
                <p style={{
                    color: "red",
                    whiteSpace: "pre-line"
                }}>
                    {toggleError}
                </p>
            )}

            {deleteError && (
                <p style={{
                    color: "red",
                    whiteSpace: "pre-line"
                }}>
                    {deleteError}
                </p>
            )}

            {!loading && !error && products.length === 0 && (
                <p>No products found</p>
            )}

            {!loading && !error && (

                <div className={styles.grid}>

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
                className={modalStyles.deleteDialog}
                aria-labelledby="delete-title"
                aria-describedby="delete-description"
                onClose={() => setSelectedProduct(null)}
            >

                <div className={modalStyles.deleteIcon}>
                    🗑
                </div>

                <h2
                    id="delete-title"
                    className={modalStyles.title}
                >
                    Delete Product?
                </h2>

                <p
                    id="delete-description"
                    className={modalStyles.description}
                >
                    Are you sure you want to delete
                </p>

                <h3 className={modalStyles.productName}>
                    {selectedProduct?.name}?
                </h3>

                <p className={modalStyles.warning}>
                    This action cannot be undone.
                </p>

                <div className={modalStyles.actions}>

                    <button
                        type="button"
                        className={modalStyles.cancelButton}
                        onClick={closeDeleteModal}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className={modalStyles.deleteButton}
                        onClick={deleteProduct}
                    >
                        Delete Product
                    </button>

                </div>

            </dialog>

        </div>
    );
}