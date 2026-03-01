import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router-dom";
const Coffee = ({ products }) => {
    return (
        <section className="bg-[#f4f1ec] py-20">
            <div className="max-w-6xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-14">
                    <p className="text-gray-500 mb-2">--- Sip & Savor ---</p>
                    <h2 className="text-4xl font-serif font-bold text-[#3b1f1f] mb-6">
                        Our Popular Products
                    </h2>
                    <button className="btn bg-[#d2b48c] hover:bg-[#c49a6c] text-white border-none">
                        Add Coffee ☕
                    </button>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="bg-[#ebe6df] rounded-xl shadow-sm p-6 flex items-center justify-between"
                        >
                            {/* Image */}
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-24 h-32 object-contain"
                            />

                            {/* Details */}
                            <div className="flex-1 ml-6">
                                <p><span className="font-semibold">Name:</span> {product.name}</p>
                                <p><span className="font-semibold">Chef:</span> {product.chef}</p>
                                <p><span className="font-semibold">Price:</span> {product.price}</p>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col gap-3">
                                <Link to={`/coffee/${product.id}`} className="btn btn-sm bg-[#d2b48c] border-none text-white">
                                    <FaEye />
                                </Link>
                                <button className="btn btn-sm bg-gray-700 border-none text-white">
                                    <FaEdit />
                                </button>
                                <button className="btn btn-sm bg-red-500 border-none text-white">
                                    <FaTrash />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Coffee;