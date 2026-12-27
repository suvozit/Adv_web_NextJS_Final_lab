export default function ProductSkeleton() {

    return (

        <div role="status">

            <span className="sr-only">
                Loading products...
            </span>

            <div className="
                grid grid-cols-1
                md:grid-cols-2 lg:grid-cols-3
                gap-6
            ">

                {Array.from({ length: 6 }).map((_, index) => (

                    <div
                        key={index}
                        aria-hidden="true"
                        className="
                            bg-white dark:bg-slate-800
                            border border-slate-200
                            dark:border-slate-700
                            rounded-2xl p-6 shadow-md
                            animate-pulse space-y-4
                        "
                    >

                        <div className="h-6 w-2/3 bg-gray-300 dark:bg-slate-600 rounded" />

                        <div className="h-4 w-3/4 bg-gray-200 dark:bg-slate-700 rounded" />

                        <div className="h-4 w-1/2 bg-gray-200 dark:bg-slate-700 rounded" />

                        <div className="h-4 w-1/3 bg-gray-200 dark:bg-slate-700 rounded" />

                        <div className="h-4 w-full bg-gray-200 dark:bg-slate-700 rounded" />

                        <div className="h-6 w-20 bg-gray-200 dark:bg-slate-700 rounded-full" />

                        <div className="flex gap-3 pt-3">

                            <div className="h-10 w-28 bg-gray-300 dark:bg-slate-600 rounded-lg" />

                            <div className="h-10 w-24 bg-gray-200 dark:bg-slate-700 rounded-lg" />

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );
}