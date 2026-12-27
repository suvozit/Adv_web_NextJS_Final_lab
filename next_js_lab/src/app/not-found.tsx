import Link from "next/link";

export default function NotFound() {

    return (

        <div className="
            max-w-xl mx-auto
            bg-white dark:bg-slate-800
            border border-slate-200
            dark:border-slate-700
            rounded-2xl p-8 shadow-md
            text-center
        ">

            <h1 className="
                text-4xl font-bold mb-4
                text-brand dark:text-indigo-300
            ">
                404 - Not Found
            </h1>

            <p className="
                mb-6
                text-slate-700 dark:text-slate-200
            ">
                The requested page or product does not exist.
            </p>

            <Link
                href="/products"
                className="
                    inline-block px-4 py-3
                    rounded-lg font-semibold
                    bg-brand text-white
                    hover:bg-brand-dark
                    dark:bg-indigo-600
                    dark:hover:bg-indigo-700
                    transition-colors
                "
            >
                Back to Products
            </Link>

        </div>

    );
}