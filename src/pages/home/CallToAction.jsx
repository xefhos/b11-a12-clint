import React from "react";
import { motion, useAnimation } from "framer-motion";

const images = [
  "https://i.ibb.co/cSHf44tb/068e9d3d-8745-47e8-84e8-eb550cf9453d.jpg",
  "https://i.ibb.co/pvDdVkq1/puppy.jpg",
  "https://i.ibb.co/v6BhsPpx/Dog-5.jpg",
  "https://i.ibb.co/Wvh4jvh3/You-will-always-be-by-Sweet-wonderful-Sis.jpg",
];

const CallToAction = () => {
  return (
    <section className="bg-[#FBF5DD] py-20 px-4">
      <div className="max-w-6xl mx-auto text-center mb-16 px-2">
        <h2 className="text-4xl md:text-5xl font-bold text-[#16404D] mb-4">
          Give Them <span className="text-[#DDA853]">a Second Chance</span>
        </h2>
        <p className="text-lg text-[#16404D]">
          Every adoption creates a story of love. Open your heart and home to a soul in need.
        </p>
      </div>

      <div className="flex flex-wrap justify-center md:flex-nowrap gap-[-40px] relative max-w-6xl mx-auto">
        {images.map((src, index) => (
          <BobbingImage key={index} src={src} delay={index * 0.8} />
        ))}
      </div>
    </section>
  );
};

const BobbingImage = ({ src, delay }) => {
  const controls = useAnimation();
  const [isHovered, setIsHovered] = React.useState(false);

  const handleHoverStart = () => {
    controls.stop();
    setIsHovered(true);
  };

  const handleHoverEnd = () => {
    setIsHovered(false);
    controls.start({
      y: [0, -20, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      },
    });
  };

  React.useEffect(() => {
    handleHoverEnd();
  }, []);

  return (
    <motion.div
      animate={controls}
      onHoverStart={handleHoverStart}
      onHoverEnd={handleHoverEnd}
      whileHover={{ scale: 1.25 }}
      className={`relative transition-all duration-300 ${
        isHovered ? "z-30" : "z-10"
      } mx-[-20px] w-[70%] sm:w-[200px] md:w-[220px] lg:w-[240px]`}
    >
      <img
        src={src}
        alt="Inspiration"
        className="w-full h-[300px] object-cover rounded-xl shadow-lg"
      />
    </motion.div>
  );
};

export default CallToAction;
