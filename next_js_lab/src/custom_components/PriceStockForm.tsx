"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import styles from "./ProductCard.module.css";

type PriceStockFormProps = {
    price: number | string,
    stock: number,
    onUpdate: (price: number, stock: number) => Promise<void>
};

export default function PriceStockForm({
    price, stock, onUpdate
}: PriceStockFormProps) {

    const [newPrice, setNewPrice] =
        useState<string>(String(price));

    const [newStock, setNewStock] =
        useState<string>(String(stock));

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {

        e.preventDefault();

        await onUpdate(
            Number(newPrice),
            Number(newStock)
        );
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
            className={styles.card}
            onSubmit={handleSubmit}
            noValidate
        >

            <h2>Update Price & Stock</h2>

            <label htmlFor="update-price">Price ($)</label>

            <input
                id="update-price"
                type="number"
                step="0.01"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                style={inputStyle}
            />

            <label htmlFor="update-stock">Stock</label>

            <input
                id="update-stock"
                type="number"
                step="1"
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
                style={inputStyle}
            />

            <button
                type="submit"
                className={styles.details}
            >
                Update
            </button>

        </form>
    );
}