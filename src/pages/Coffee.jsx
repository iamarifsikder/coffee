import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";

const Coffee = () => {
    const productID = useLoaderData();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        fetch('/coffee.json').then(res => res.json()).then(data => {
            const foundProduct = data.find(item => item.id == productID);
            setProduct(foundProduct);
        });
    }, [productID]);

    return (
        <section className="min-h-screen bg-[#f4f1ec] py-20 px-4">
            <div className="max-w-6xl mx-auto bg-[#ebe6df] rounded-xl shadow-md p-10">

                <div className="grid md:grid-cols-2 gap-10 items-center">

                    {/* Left Image */}
                    <div className="flex justify-center">
                        <img
                            src={product?.photo}
                            alt={product?.name}
                            className="max-h-[400px] object-contain"
                        />
                    </div>

                    {/* Right Content */}
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-[#3b1f1f] mb-6">
                            Niceties
                        </h2>

                        <div className="space-y-3 text-lg text-gray-700">
                            <p><span className="font-semibold">Name:</span> {product?.name}</p>
                            <p><span className="font-semibold">Chef:</span> {product?.chef}</p>
                            <p><span className="font-semibold">Price:</span> {product?.price}</p>
                            <p><span className="font-semibold">Taste:</span> {product?.taste}</p>
                            <p><span className="font-semibold">Supplier:</span> {product?.supplier}</p>
                            <p><span className="font-semibold">Category:</span> {product?.category}</p>
                            <p><span className="font-semibold">Details:</span> {product?.details}</p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Coffee;