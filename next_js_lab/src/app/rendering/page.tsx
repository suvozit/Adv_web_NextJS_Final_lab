import Link from "next/link";

export default function Rendering() {

    const cardClass = `
        block bg-white dark:bg-slate-800
        border border-slate-200 dark:border-slate-700
        rounded-2xl p-6 shadow-md
        hover:bg-indigo-50 dark:hover:bg-slate-700
        transition-colors
    `;

    const titleClass = `
        text-xl font-bold mb-3
        text-brand dark:text-indigo-300
    `;

    return (

        <div>

            <h1 className="
                text-3xl font-bold mb-6
                text-brand dark:text-indigo-300
            ">
                Rendering Methods
            </h1>

            <div className="
                grid grid-cols-1
                md:grid-cols-2 lg:grid-cols-3
                gap-6
            ">

                {/* CSR */}

                <Link
                    href="/rendering/csr"
                    className={cardClass}
                >

                    <h2 className={titleClass}>
                        CSR
                    </h2>

                    <p>Client-Side Rendering</p>

                    <p className="mt-3 text-slate-500 dark:text-slate-300">
                        Data is loaded in the browser.
                    </p>

                </Link>

                {/* SSR */}

                <Link
                    href="/rendering/ssr"
                    className={cardClass}
                >

                    <h2 className={titleClass}>
                        SSR
                    </h2>

                    <p>Server-Side Rendering</p>

                    <p className="mt-3 text-slate-500 dark:text-slate-300">
                        Data is loaded on the server for each request.
                    </p>

                </Link>

                {/* SSG */}

                <Link
                    href="/rendering/ssg"
                    className={cardClass}
                >

                    <h2 className={titleClass}>
                        SSG
                    </h2>

                    <p>Static Site Generation</p>

                    <p className="mt-3 text-slate-500 dark:text-slate-300">
                        The page is generated at build time.
                    </p>

                </Link>

            </div>

        </div>

    );
}