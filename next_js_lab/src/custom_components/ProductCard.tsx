import type { Product } from "../types/product";
import Link from "next/link";
import styles from "./ProductCard.module.css";

interface productProps {
    product: Product
}

export default function ProductCard({ product }: productProps) {

    return (
        <div className={styles.card}>

            <h2>{product.name}</h2>

            <p>Category: {product.category}</p>

            <p>Price: ${product.price}</p>

            <p>Stock: {product.stock}</p>

            <p>
                Description: {product.description === null
                    ? "No description"
                    : product.description}
            </p>

            <p className={product.isActive
                ? styles.active
                : styles.inactive}>
                {product.isActive ? "Active" : "Inactive"}
            </p>

            <Link
                className={styles.details}
                href={`/products/${product.id}`}
            >
                View Details
            </Link>

        </div>
    );
}