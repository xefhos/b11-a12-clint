import React from "react";

const categories = [
  {
    name: "Cats",
    image: "https://i.ibb.co/BVXZVZgM/Cat-Kittens-Family-Portrait.jpg",
  },
  {
    name: "Dogs",
    image: "https://i.ibb.co/d0LLypNs/The-12-Super-Cute-Puppies-Breaking-the-Internet.jpg",
  },
  {
    name: "Rabbits",
    image: "https://i.ibb.co/dJt0hcd1/Bunny.jpg",
  },
  {
    name: "Fish",
    image: "https://i.ibb.co/7JFBZNxz/Vibrant-Betta-Fish-in-Modern-Minimalist-Aquarium-Setup.jpg",
  },
  {
    name: "Birds",
    image: "https://i.ibb.co/N6DL2bdx/Feathered-Friend-in-Soft-Light.jpg",
  },
];

const PetCategories = () => {
  return (
    <section className="bg-[#FBF5DD] py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#16404D] mb-12">
          Browse by <span className="text-[#DDA853]">Pet Category</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="bg-white rounded-2xl border border-[#A6CDC6] shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex flex-col items-center text-center p-5 group"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden shadow-md mb-4 group-hover:ring-4 ring-[#A6CDC6] transition">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg font-semibold text-[#16404D]">{cat.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PetCategories;
