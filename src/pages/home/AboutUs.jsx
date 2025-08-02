import React from "react";

const AboutUs = () => {
  return (
    <section className="relative bg-[#FBF5DD] py-24 px-6 overflow-hidden">
      {/* Background texture */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none select-none bg-[url('https://www.transparenttextures.com/patterns/white-wall.png')] bg-repeat" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 flex flex-col md:flex-row items-center justify-center gap-50">
        
        {/* Text content */}
        <div className="max-w-md space-y-6 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold text-[#16404D]">
            Who <span className="text-[#DDA853]">We Are</span>
          </h2>
          <p className="text-lg text-[#16404D] leading-relaxed">
            We're not just a platform — we're a movement. Built with love, our mission is to connect caring people with animals who deserve better lives.
          </p>
          <blockquote className="bg-[#A6CDC6]/30 border-l-4 border-[#A6CDC6] p-4 italic rounded-md shadow-sm text-[#16404D]">
            “Saving one animal won’t change the world, but it’ll change the world for that one animal.”
          </blockquote>
        </div>

        {/* Image Stack */}
        <div className="relative w-[400px] h-[400px] flex items-center justify-center">
        <div className="relative w-full h-full group">
  <img
    src="https://i.ibb.co/zWF7VCmn/VOSD-s-Comprehensive-Care-for-Street-Dogs.jpg"
    alt="Cat"
    className="absolute top-0 left-0 w-48 h-64 rounded-xl object-cover shadow-lg rotate-[-6deg] z-10 transition-transform duration-300 hover:scale-110 hover:z-50"
  />
  <img
    src="https://i.ibb.co/pr5YgvpF/How-to-Start-a-Local-Pet-Owners-Meetup-Group.jpg"
    alt="Dog and owner"
    className="absolute top-8 left-20 w-56 h-72 rounded-xl object-cover shadow-2xl rotate-[3deg] z-20 transition-transform duration-300 hover:scale-110 hover:z-50"
  />
  <img
    src="https://i.ibb.co/ZwfbtKL/International-Day-of-Veterinary-Medicine-Animal-Health-Professionals.jpg"
    alt="Bird"
    className="absolute top-16 left-50 w-44 h-60 rounded-xl object-cover shadow-lg rotate-[5deg] z-10 transition-transform duration-300 hover:scale-110 hover:z-50 hidden lg:block"
  />
</div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;
