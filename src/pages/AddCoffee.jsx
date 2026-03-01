const AddCoffee = () => {
    return (
        <section className="min-h-screen bg-[#f4f1ec] py-16 px-4">
            <div className="max-w-5xl mx-auto bg-[#ebe6df] rounded-xl shadow-md p-10">

                {/* Title */}
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-serif font-bold text-[#3b1f1f] mb-4">
                        Add New Coffee
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        It is a long established fact that a reader will be distracted by
                        the readable content of a page when looking at its layout. The
                        point of using Lorem Ipsum is that it has a more-or-less normal
                        distribution of letters, as opposed to using Content here.
                    </p>
                </div>

                {/* Form */}
                <form className="space-y-6">

                    {/* Row 1 */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="label font-semibold">Name</label>
                            <input
                                type="text"
                                placeholder="Enter coffee name"
                                className="input input-bordered w-full bg-white"
                            />
                        </div>

                        <div>
                            <label className="label font-semibold">Chef</label>
                            <input
                                type="text"
                                placeholder="Enter coffee chef"
                                className="input input-bordered w-full bg-white"
                            />
                        </div>
                    </div>

                    {/* Row 2 */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="label font-semibold">Supplier</label>
                            <input
                                type="text"
                                placeholder="Enter coffee supplier"
                                className="input input-bordered w-full bg-white"
                            />
                        </div>

                        <div>
                            <label className="label font-semibold">Taste</label>
                            <input
                                type="text"
                                placeholder="Enter coffee taste"
                                className="input input-bordered w-full bg-white"
                            />
                        </div>
                    </div>

                    {/* Row 3 */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="label font-semibold">Category</label>
                            <input
                                type="text"
                                placeholder="Enter coffee category"
                                className="input input-bordered w-full bg-white"
                            />
                        </div>

                        <div>
                            <label className="label font-semibold">Details</label>
                            <input
                                type="text"
                                placeholder="Enter coffee details"
                                className="input input-bordered w-full bg-white"
                            />
                        </div>
                    </div>

                    {/* Photo URL */}
                    <div>
                        <label className="label font-semibold">Photo</label>
                        <input
                            type="text"
                            placeholder="Enter photo URL"
                            className="input input-bordered w-full bg-white"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="btn w-full bg-[#d2b48c] hover:bg-[#c49a6c] text-white border-none text-lg font-semibold"
                    >
                        Add Coffee
                    </button>

                </form>
            </div>
        </section>
    );
};

export default AddCoffee;