import ProductCard from "@/custom_components/ProductCard";
import { products } from "@/data/products";
import styles from "@/custom_components/ProductCard.module.css";

export default function Products() {

    return (
        <div>

            <h1>All Products</h1>

            <div className={styles.grid}>

                {products.map((product) => (

                    <ProductCard
                        key={product.id}
                        product={product}
                    />

                ))}

            </div>

        </div>
    );
}