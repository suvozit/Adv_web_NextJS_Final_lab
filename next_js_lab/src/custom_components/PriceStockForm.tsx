"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Button from "./Button";

type PriceStockFormProps = {
    price: number | string,
    stock: number,
    onUpdate: (price: number, stock: number) => Promise<void>
};

export default function PriceStockForm({
    price,
    stock,
    onUpdate
}: PriceStockFormProps) {

    const [newPrice, setNewPrice] = useState(String(price));
    const [newStock, setNewStock] = useState(String(stock));

    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    // Check Invalid Inputs

    const priceInvalid = submitted && (
        newPrice.trim() === "" ||
        !Number.isFinite(Number(newPrice)) ||
        Number(newPrice) <= 0
    );

    const stockInvalid = submitted && (
        newStock.trim() === "" ||
        !Number.isInteger(Number(newStock)) ||
        Number(newStock) < 0
    );

    // Update Price and Stock

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {

        e.preventDefault();

        if (submitting) {
            return;
        }

        setSubmitted(true);

        if (
            newPrice.trim() === "" ||
            newStock.trim() === ""
        ) {
            return;
        }

        setSubmitting(true);

        try {

            await onUpdate(
                Number(newPrice),
                Number(newStock)
            );

        } finally {

            setSubmitting(false);
        }
    }

    // Input Styling

    function inputClass(invalid: boolean) {

        return `
            w-full px-4 py-3 rounded-lg
            border bg-white text-slate-800

            dark:bg-slate-900 dark:text-slate-100

            focus:outline-none focus:ring-2

            ${invalid
                ? "border-red-500 focus:ring-red-200 focus:border-red-500 dark:border-red-500 dark:focus:ring-red-900"
                : "border-slate-300 focus:ring-brand/30 focus:border-brand dark:border-slate-600"
            }
        `;
    }

    const labelClass = `
        block font-semibold mb-2
        text-slate-700 dark:text-slate-200
    `;

    return (

        <form
            onSubmit={handleSubmit}
            noValidate
            className="
                bg-white dark:bg-slate-800
                border border-slate-200
                dark:border-slate-700
                rounded-2xl p-6 shadow-md space-y-5
            "
        >

            <h2 className="
                text-xl font-bold
                text-brand dark:text-indigo-300
            ">
                Update Price & Stock
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Price */}

                <div>

                    <label
                        htmlFor="update-price"
                        className={labelClass}
                    >
                        Price ($)
                    </label>

                    <input
                        id="update-price"
                        type="number"
                        step="0.01"
                        value={newPrice}
                        onChange={(e) => setNewPrice(e.target.value)}
                        className={inputClass(priceInvalid)}
                        aria-invalid={priceInvalid}
                    />

                    {submitted && newPrice.trim() === "" && (

                        <p className="
                            text-sm mt-1
                            text-red-600 dark:text-red-400
                        ">
                            Price is required
                        </p>

                    )}

                </div>

                {/* Stock */}

                <div>

                    <label
                        htmlFor="update-stock"
                        className={labelClass}
                    >
                        Stock
                    </label>

                    <input
                        id="update-stock"
                        type="number"
                        step="1"
                        value={newStock}
                        onChange={(e) => setNewStock(e.target.value)}
                        className={inputClass(stockInvalid)}
                        aria-invalid={stockInvalid}
                    />

                    {submitted && newStock.trim() === "" && (

                        <p className="
                            text-sm mt-1
                            text-red-600 dark:text-red-400
                        ">
                            Stock is required
                        </p>

                    )}

                </div>

            </div>

            <Button
                type="submit"
                variant="primary"
                disabled={submitting}
                className="w-full"
            >
                {submitting ? "Updating..." : "Update"}
            </Button>

        </form>

    );
}