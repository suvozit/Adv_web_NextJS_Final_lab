import Link from "next/link";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
    product: Product,
    onToggle?: (id: number) => Promise<void>,
    onDelete?: (id: number) => void
};

export default function ProductCard({
    product, onToggle, onDelete
}: ProductCardProps) {

    return (
        <div className={styles.card}>

            <h2>{product.name}</h2>

            <p>Category: {product.category}</p>

            <p>Price: ${product.price}</p>

            <p>Stock: {product.stock}</p>

            <p>
                Description: {product.description || "No description"}
            </p>

            <p className={
                product.isActive ? styles.active : styles.inactive
            }>
                {product.isActive ? "Active" : "Inactive"}
            </p>

            <div style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap"
            }}>

                <Link
                    href={"/products/" + product.id}
                    className={styles.details}
                >
                    View Details
                </Link>

                {onToggle && (
                    <button
                        type="button"
                        className={styles.details}
                        onClick={() => onToggle(product.id)}
                    >
                        Toggle Active
                    </button>
                )}

                {onDelete && (
                    <button
                        type="button"
                        className={styles.details}
                        onClick={() => onDelete(product.id)}
                        style={{
                            backgroundColor: "#dc2626",
                            color: "white",
                            cursor: "pointer"
                        }}
                    >
                        Delete
                    </button>
                )}

            </div>

        </div>
    );
}