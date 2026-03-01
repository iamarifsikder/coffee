import { useLoaderData } from "react-router-dom";
import Coffee from "../components/sections/Coffee";

const Home = () => {
    const products = useLoaderData();
    return (
        <div>
            <section
                className="hero min-h-[550px]"
                style={{
                    backgroundImage:
                        "url(https://i.ibb.co.com/20c81GV5/hero.png)",
                }}
            >
                <div className="hero-overlay"></div>
                <div className="text-neutral-content text-center">
                    <div className="max-w-3xl">
                        <h1 className="mb-5 text-5xl font-bold">Would you like a Cup of Delicious Coffee?</h1>
                        <p className="mb-5">
                            It's coffee time - Sip & Savor - Relaxation in every sip! Get the nostalgia back!! Your companion of every moment!!! Enjoy the beautiful moments and make them memorable.
                        </p>
                        <button className="btn btn-primary">Learn More</button>
                    </div>
                </div>
            </section>

            <section className="bg-[#e9e4dd] py-16">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">

                        {/* Card 1 */}
                        <div className="flex flex-col items-center">
                            <img src="https://i.ibb.co.com/d4k7bcVG/1.png" alt="" />
                            <h3 className="text-2xl font-semibold text-[#3b1f1f] mb-3 font-serif">
                                Awesome Aroma
                            </h3>
                            <p className="text-gray-600 text-sm max-w-xs">
                                You will definitely be a fan of the design & aroma of your coffee
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="flex flex-col items-center">
                            <img src="https://i.ibb.co.com/YByXdx31/2.png" alt="" />
                            <h3 className="text-2xl font-semibold text-[#3b1f1f] mb-3 font-serif">
                                High Quality
                            </h3>
                            <p className="text-gray-600 text-sm max-w-xs">
                                We served the coffee to you maintaining the best quality
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="flex flex-col items-center">
                            <img src="https://i.ibb.co.com/jvQkdVWX/3.png" alt="" />
                            <h3 className="text-2xl font-semibold text-[#3b1f1f] mb-3 font-serif">
                                Pure Grades
                            </h3>
                            <p className="text-gray-600 text-sm max-w-xs">
                                The coffee is made of the green coffee beans which you will love
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="flex flex-col items-center">
                            <img src="https://i.ibb.co.com/JRFJ7HzC/4.png" alt="" />
                            <h3 className="text-2xl font-semibold text-[#3b1f1f] mb-3 font-serif">
                                Proper Roasting
                            </h3>
                            <p className="text-gray-600 text-sm max-w-xs">
                                Your coffee is brewed by first roasting the green coffee beans
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            <Coffee products={products} />
        </div>
    );
};

export default Home;