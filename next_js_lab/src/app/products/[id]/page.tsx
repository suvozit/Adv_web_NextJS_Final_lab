import { products } from "@/data/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import styles from "@/custom_components/ProductCard.module.css";

export default async function ProductDetails({
    params
}: {
    params: Promise<{ id: string }>
}) {

    const { id } = await params;

    const product = products.find(
        (product) => product.id.toString() === id
    );

    if (!product) {
        notFound();
    }

    return (
        <div>

            <h1>Product Details</h1>

            <div className={styles.card}>

                <h2>{product.name}</h2>

                <p>Product ID: {product.id}</p>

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

                    Status: {product.isActive
                        ? "Active"
                        : "Inactive"}

                </p>

                <p>Created At: {product.createdAt}</p>

                <p>Updated At: {product.updatedAt}</p>

                <Link
                    href="/products"
                    className={styles.details}
                >
                    Back to Products
                </Link>

            </div>

        </div>
    );
}