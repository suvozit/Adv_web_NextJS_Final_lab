import { products } from "@/data/products";
import styles from "./home.module.css";

export default function Home() {

    const totalProducts = products.length;

    const activeProducts = products.filter(
        (product) => product.isActive === true
    ).length;

    const totalStock = products.reduce(
        (total, product) => total + product.stock, 0
    );

    return (
        <div>

            <h1>Product Inventory Dashboard</h1>

            <p>Manage your products easily</p>

            <div className={styles.stats}>

                <div className={styles.statCard}>
                    <h2>Total Products</h2>
                    <p>{totalProducts}</p>
                </div>

                <div className={styles.statCard}>
                    <h2>Active Products</h2>
                    <p>{activeProducts}</p>
                </div>

                <div className={styles.statCard}>
                    <h2>Total Stock</h2>
                    <p>{totalStock}</p>
                </div>

            </div>

        </div>
    );
}