import { useLoaderData } from "react-router-dom";

const Coffee = () => {
    const products = useLoaderData();
    return (
        <section className="min-h-screen bg-[#f4f1ec] py-20 px-4">
            <div className="max-w-6xl mx-auto bg-[#ebe6df] rounded-xl shadow-md p-10">

                <div className="grid md:grid-cols-2 gap-10 items-center">

                    {/* Left Image */}
                    <div className="flex justify-center">
                        <img
                            src={products?.photo}
                            alt={products?.name}
                            className="max-h-[400px] object-contain"
                        />
                    </div>

                    {/* Right Content */}
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-[#3b1f1f] mb-6">
                            Niceties
                        </h2>

                        <div className="space-y-3 text-lg text-gray-700">
                            <p><span className="font-semibold">Name:</span> {products?.name}</p>
                            <p><span className="font-semibold">Chef:</span> {products?.chef}</p>
                            <p><span className="font-semibold">Supplier:</span> {products?.supplier}</p>
                            <p><span className="font-semibold">Taste:</span> {products?.taste}</p>
                            <p><span className="font-semibold">Category:</span> {products?.category}</p>
                            <p><span className="font-semibold">Details:</span> {products?.details}</p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Coffee;