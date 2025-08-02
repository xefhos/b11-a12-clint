import React from "react";

const PrepareForPet = () => {
  return (
    <section className="relative bg-gradient-to-tr from-[#DDA853] via-[#F3E1A4] to-[#A6CDC6] text-[#16404D] py-16 px-8 rounded-3xl max-w-6xl mx-auto my-16 shadow-2xl overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-[#16404D] rounded-full opacity-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-56 h-56 bg-[#FBF5DD] rounded-full opacity-30 translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <h2 className="text-4xl font-extrabold mb-8 text-center drop-shadow-lg">
        Preparing for Your New Friend
      </h2>

      <p className="max-w-4xl mx-auto text-xl leading-relaxed tracking-wide text-center drop-shadow-sm">
        Bringing a pet home is more than just a moment — it’s the start of a beautiful journey. Create a sanctuary that breathes warmth and comfort. Stock up on essentials like nourishing food, playful toys, and a cozy nook to call their own. Dive into understanding your pet’s unique needs and schedule their first health check. A little preparation today sets the stage for countless cherished moments tomorrow.
      </p>
    </section>
  );
};

export default PrepareForPet;
