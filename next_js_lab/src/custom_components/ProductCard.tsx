import Link from "next/link";
import type { Product } from "@/types/product";
import Button from "./Button";

type ProductCardProps = {
    product: Product,
    onToggle?: (id: number) => Promise<void>,
    onDelete?: (id: number) => void
};

export default function ProductCard({
    product,
    onToggle,
    onDelete
}: ProductCardProps) {

    return (

        <div className={`
            flex flex-col h-full
            bg-white dark:bg-slate-800
            border border-slate-200 dark:border-slate-700
            rounded-2xl p-6 shadow-md

            ${product.isActive ? "opacity-100" : "opacity-70"}
        `}>

            <h2 className="
                text-xl font-bold mb-4
                text-brand dark:text-indigo-300
            ">
                {product.name}
            </h2>

            {/* Product Information */}

            <div className="
                space-y-3
                text-slate-700 dark:text-slate-200
            ">

                <p>Category: {product.category}</p>

                <p>Price: ${product.price}</p>

                <p>Stock: {product.stock}</p>

                <p>
                    Description: {product.description || "No description"}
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

            <div className="flex flex-wrap gap-2 mt-auto pt-5">

                <Link
                    href={"/products/" + product.id}
                    className="
                        bg-brand text-white
                        hover:bg-brand-dark
                        dark:bg-indigo-600
                        dark:hover:bg-indigo-700
                        px-4 py-3 rounded-lg
                        font-semibold transition-colors
                    "
                >
                    View Details
                </Link>

                {onToggle && (

                    <Button
                        variant="secondary"
                        onClick={() => onToggle(product.id)}
                    >
                        Toggle Active
                    </Button>

                )}

                {onDelete && (

                    <Button
                        variant="danger"
                        onClick={() => onDelete(product.id)}
                    >
                        Delete
                    </Button>

                )}

            </div>

        </div>

    );
}