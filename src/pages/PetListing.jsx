import { useEffect, useState } from "react";
import axios from "axios";
import { FaMapMarkerAlt } from "react-icons/fa";
import petData from "../data/petData";
import { Link } from "react-router-dom";

const PetListing = () => {
    const [searchText, setSearchText] = useState("");
    const [category, setCategory] = useState("All");
    const [filteredPets, setFilteredPets] = useState([]);

    useEffect(() => {
        axios.get("https://b11-a12-server-1.onrender.com/api/pets")
            .then((res) => {
                let data = res.data;

                if (searchText) {
                    data = data.filter((pet) =>
                        pet.name.toLowerCase().includes(searchText.toLowerCase())
                    );
                }

                if (category !== "All") {
                    data = data.filter((pet) => pet.category === category);
                }

                data.sort((a, b) => Number(b.id) - Number(a.id));
                setFilteredPets(data);
            })
            .catch((err) => console.error("Fetch error:", err));
    }, [searchText, category]);

    return (
        <section className="bg-[#FBF5DD] min-h-screen px-6 py-16">
            <div className="max-w-7xl mx-auto">
                {/* Filter Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
                    <input
                        type="text"
                        placeholder="Search by name..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        className="w-full md:w-1/3 px-4 py-2 bg-white text-[#16404D] border border-[#A6CDC6] rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[#A6CDC6]"
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full md:w-1/4 px-4 py-2 bg-white text-[#16404D] border border-[#A6CDC6] rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-[#A6CDC6]"
                    >
                        <option value="All">All Categories</option>
                        <option value="Dog">Dog</option>
                        <option value="Cat">Cat</option>
                        <option value="Rabbit">Rabbit</option>
                    </select>
                </div>

                {/* Grid of Cards */}
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredPets.length === 0 ? (
                        <p className="text-center text-[#16404D] col-span-full">
                            No pets found.
                        </p>
                    ) : (
                        filteredPets.map((pet) => (
                            <div
                                key={pet.id}
                                className="flex bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 transform hover:scale-[1.01]"
                            >
                                {/* Image on Left */}
                                <img
                                    src={pet.image}
                                    alt={pet.name}
                                    className="w-40 sm:w-48 h-full object-cover"
                                />

                                {/* Content on Right */}
                                <div className="p-4 flex flex-col justify-between text-[#16404D] flex-1">
                                    <div>
                                        <h3 className="text-xl font-bold mb-1">{pet.name}</h3>
                                        <p className="text-sm">Age: {pet.age}</p>
                                        <p className="text-sm">Location: {pet.location}</p>
                                        <span className="inline-block mt-2 text-xs font-medium bg-[#A6CDC6] text-[#16404D] px-2 py-1 rounded-full">
                                            {pet.category}
                                        </span>
                                    </div>
                                    <div className="mt-4">
                                        <Link
                                            to={`/pets/${pet.id}`}
                                            className="inline-block px-4 py-2 bg-[#DDA853] text-white rounded-md hover:bg-[#c48b3d] transition text-sm font-medium text-center"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>

                        ))
                    )}
                </div>
            </div>
        </section>
    );
};

export default PetListing;
