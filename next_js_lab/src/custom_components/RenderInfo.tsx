type RenderInfoProps = {
    label: string
};

export default function RenderInfo({
    label
}: RenderInfoProps) {

    const renderTime = new Date().toLocaleString("en-GB", {
        timeZone: "Asia/Dhaka"
    });

    return (

        <div className="
            bg-indigo-100 dark:bg-slate-800
            border border-indigo-200 dark:border-slate-700
            rounded-xl p-5 mb-6
        ">

            <h2 className="
                text-xl font-bold
                text-brand dark:text-indigo-300
            ">
                {label}
            </h2>

            <p className="
                mt-2 text-slate-700 dark:text-slate-200
            ">
                Render Time: {renderTime}
            </p>

        </div>

    );
}