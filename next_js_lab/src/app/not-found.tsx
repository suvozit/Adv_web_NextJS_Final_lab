import Link from "next/link";
import styles from "@/custom_components/ProductCard.module.css";

export default function NotFound() {

    return (
        <div>

            <h1>404 - Not Found</h1>

            <p>The requested page or product does not exist.</p>

            <Link
                href="/products"
                className={styles.details}
            >
                Back to Products
            </Link>

        </div>
    );
}