import axios from "axios";
import Link from "next/link";
import RenderInfo from "@/custom_components/RenderInfo";
import type { Product } from "@/types/product";

export const dynamic = "force-static";
export const revalidate = false;

export default async function SSG() {

    let products: Product[] = [];
    let error: string = "";

    // Load Products at Build Time

    try {

        const response = await axios.get(
            "http://localhost:4000/products"
        );

        products = response.data.data;

    } catch {

        error = "Failed to load products";
    }

    return (

        <div>

            <h1 className="
                text-3xl font-bold mb-6
                text-brand dark:text-indigo-300
            ">
                SSG - Static Site Generation
            </h1>

            <RenderInfo label="Generated at Build Time" />

            {error && (

                <p className="
                    p-4 rounded-lg mb-4
                    bg-red-50 text-red-700
                    border border-red-200
                    dark:bg-red-950 dark:text-red-300
                    dark:border-red-800
                ">
                    {error}
                </p>

            )}

            {!error && (

                <div className="
                    bg-white dark:bg-slate-800
                    border border-slate-200
                    dark:border-slate-700
                    rounded-2xl p-6 shadow-md
                ">

                    <h2 className="text-xl font-bold mb-4">
                        Product Names
                    </h2>

                    <p className="mb-4">
                        Total Products: {products.length}
                    </p>

                    <ul className="list-disc pl-6 space-y-3">

                        {products.map((product) => (

                            <li key={product.id}>
                                {product.name}
                            </li>

                        ))}

                    </ul>

                </div>

            )}

            <Link
                href="/rendering"
                className="
                    inline-block mt-6 px-4 py-3
                    rounded-lg font-semibold
                    bg-brand text-white hover:bg-brand-dark
                    dark:bg-indigo-600 dark:hover:bg-indigo-700
                "
            >
                ← Back to Rendering
            </Link>

        </div>

    );
}