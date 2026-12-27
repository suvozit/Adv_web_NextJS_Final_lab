"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Button from "./Button";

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
    initialValues,
    onSubmit
}: ProductFormProps) {

    const [name, setName] = useState(initialValues.name);
    const [description, setDescription] = useState(initialValues.description);
    const [price, setPrice] = useState(initialValues.price);
    const [stock, setStock] = useState(initialValues.stock);
    const [category, setCategory] = useState(initialValues.category);
    const [isActive, setIsActive] = useState(initialValues.isActive);

    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    // Check Invalid Inputs

    const nameInvalid =
        submitted && name.trim() === "";

    const priceInvalid = submitted && (
        price.trim() === "" ||
        !Number.isFinite(Number(price)) ||
        Number(price) <= 0
    );

    const stockInvalid = submitted && stock.trim() !== "" && (
        !Number.isInteger(Number(stock)) ||
        Number(stock) < 0
    );

    const categoryInvalid =
        submitted && category.trim() === "";

    // Submit Form

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {

        e.preventDefault();

        if (submitting) {
            return;
        }

        setSubmitted(true);
        setSubmitting(true);

        try {

            await onSubmit({
                name,
                description,
                price,
                stock,
                category,
                isActive
            });

        } finally {

            setSubmitting(false);
        }
    }

    // Input Styling

    function inputClass(invalid: boolean = false) {

        return `
            w-full px-4 py-3 rounded-lg
            border bg-white text-slate-800

            dark:bg-slate-900 dark:text-slate-100
            dark:placeholder:text-slate-400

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
                rounded-2xl p-6 shadow-md
                max-w-2xl space-y-5
            "
        >

            {/* Product Name */}

            <div>

                <label htmlFor="name" className={labelClass}>
                    Product Name
                </label>

                <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass(nameInvalid)}
                    aria-invalid={nameInvalid}
                    placeholder="Enter product name"
                />

            </div>

            {/* Description */}

            <div>

                <label htmlFor="description" className={labelClass}>
                    Description (Optional)
                </label>

                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className={inputClass()}
                    placeholder="Enter product description"
                    rows={3}
                />

            </div>

            {/* Price and Stock */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>

                    <label htmlFor="price" className={labelClass}>
                        Price ($)
                    </label>

                    <input
                        id="price"
                        type="number"
                        step="0.01"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className={inputClass(priceInvalid)}
                        aria-invalid={priceInvalid}
                        placeholder="Enter price"
                    />

                </div>

                <div>

                    <label htmlFor="stock" className={labelClass}>
                        Stock (Optional)
                    </label>

                    <input
                        id="stock"
                        type="number"
                        step="1"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                        className={inputClass(stockInvalid)}
                        aria-invalid={stockInvalid}
                        placeholder="Enter stock"
                    />

                </div>

            </div>

            {/* Category */}

            <div>

                <label htmlFor="category" className={labelClass}>
                    Category
                </label>

                <input
                    id="category"
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={inputClass(categoryInvalid)}
                    aria-invalid={categoryInvalid}
                    placeholder="Enter category"
                />

            </div>

            {/* Active Status */}

            <label className="
                flex items-center gap-3 font-medium
                text-slate-700 dark:text-slate-200
            ">

                <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="w-4 h-4 accent-brand"
                />

                Active Product

            </label>

            {/* Submit Button */}

            <Button
                type="submit"
                variant="primary"
                disabled={submitting}
                className="w-full"
            >
                {submitting ? "Saving..." : "Save Product"}
            </Button>

        </form>

    );
}