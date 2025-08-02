import React from 'react';
import { Link } from 'react-router-dom';

const Banner = () => {
    return (
        <section className="bg-[#FBF5DD] py-20 px-4">
            <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
                {/* Text content */}
                <div className="md:w-1/2 text-center md:text-left space-y-6">
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight text-[#16404D]">
                        Find Your <span className="text-[#DDA853]">Furry Friend</span>
                    </h1>
                    <p className="text-lg text-[#16404D] max-w-md mx-auto md:mx-0">
                        Adopt a pet and give them a loving home. Explore hundreds of animals waiting just for you.
                    </p>
                    <Link
                        to="/all-pets"
                        className="inline-block bg-[#A6CDC6] text-[#16404D] px-6 py-3 font-semibold rounded-xl shadow-md hover:bg-[#93bab2] transition duration-300"
                    >
                        Browse Pets
                    </Link>
                </div>

                {/* Image */}
                <div className="md:w-1/2 flex justify-center">
                    <div className="rounded-2xl overflow-hidden shadow-lg">
                        <img
                            src="https://i.ibb.co/PsBmJ8sh/image.jpg"
                            alt="Happy pet with owner"
                            className="w-full max-w-md"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
