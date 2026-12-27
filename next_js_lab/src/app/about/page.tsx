export default function About() {

    return (

        <div className="max-w-3xl mx-auto">

            <h1 className="
                text-3xl font-bold mb-6
                text-brand dark:text-indigo-300
            ">
                About Us
            </h1>

            <div className="
                bg-white dark:bg-slate-800
                border border-slate-200
                dark:border-slate-700
                rounded-2xl p-8 shadow-md
                text-slate-700 dark:text-slate-200
            ">

                <p>
                    Product Inventory Dashboard is a Next.js
                    application used to manage and view
                    product information.
                </p>

                <div className="
                    mt-6 pt-4
                    border-t border-slate-200
                    dark:border-slate-700
                    space-y-2
                ">

                    <p>Name: Suvozit Ghosh</p>

                    <p>Student ID: 23-55588-3</p>

                </div>

            </div>

        </div>

    );
}