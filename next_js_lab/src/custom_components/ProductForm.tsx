"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import styles from "./ProductCard.module.css";

export type ProductFormValues = {
    name: string,
    description: string,
    price: string,
    stock: string,
    category: string,
    isActive: boolean
};

type ProductFormProps = {
    initialValues: ProductFormValues,
    onSubmit: (values: ProductFormValues) => Promise<void>
};

export default function ProductForm({
    initialValues, onSubmit
}: ProductFormProps) {

    const [name, setName] = useState(initialValues.name);

    const [description, setDescription] =
        useState(initialValues.description);

    const [price, setPrice] = useState(initialValues.price);

    const [stock, setStock] = useState(initialValues.stock);

    const [category, setCategory] =
        useState(initialValues.category);

    const [isActive, setIsActive] =
        useState(initialValues.isActive);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {

        e.preventDefault();

        await onSubmit({
            name,
            description,
            price,
            stock,
            category,
            isActive
        });
    }

    const inputStyle = {
        display: "block",
        width: "100%",
        padding: "12px",
        marginBottom: "16px",
        border: "1px solid #cbd5e1",
        borderRadius: "8px"
    };

    return (
        <form
            onSubmit={handleSubmit}
            className={styles.card}
            noValidate
        >

            <label htmlFor="name">Product Name</label>

            <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={inputStyle}
            />

            <label htmlFor="description">
                Description (Optional)
            </label>

            <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={inputStyle}
            />

            <label htmlFor="price">Price</label>

            <input
                id="price"
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                style={inputStyle}
            />

            <label htmlFor="stock">Stock (Optional)</label>

            <input
                id="stock"
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                style={inputStyle}
            />

            <label htmlFor="category">Category</label>

            <input
                id="category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={inputStyle}
            />

            <label>
                <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                />
                {" "}Active Product
            </label>

            <div>
                <button
                    type="submit"
                    className={styles.details}
                >
                    Save Product
                </button>
            </div>

        </form>
    );
}