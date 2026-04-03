import React, { useEffect, useRef, useState } from "react";
import CookImage from "../../assets/cook.png";
// import bottomimg from "../../assets/burger.png"; // Agar bottom image use karni ho to uncomment karo

const Recipe = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Intersection Observer for fade-in animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="recipe"
      ref={sectionRef}
      className={`relative bg-[#121212] text-white py-14 md:py-20 transition-all duration-700 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10 md:gap-12">

        {/* Image */}
        <div className="w-full md:flex-1 flex justify-center md:justify-start">
          <img
            src={CookImage}
            alt="Cooking Together"
            className="w-full md:max-w-md rounded-lg shadow-lg transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="w-full md:flex-1 flex flex-col justify-center gap-6 text-center md:text-left">
          <p className="text-[#DF6853] uppercase tracking-[0.3em]">
            COOK WITH US
          </p>

          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-300 leading-tight">
            Cooking together with the expert.
          </h3>

          <p className="text-[#898989] leading-relaxed text-sm sm:text-base">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium.
          </p>

          <div className="flex justify-center md:justify-start">
            <button className="px-6 py-3 font-semibold rounded-full border-2 border-[#DF6853] bg-[#DF6853] text-white hover:bg-transparent hover:text-[#DF6853] transition w-full sm:w-auto">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Optional Bottom Image */}
      {/*
      <img
        src={bottomimg}
        alt="burger"
        className="hidden md:block absolute -bottom-28 right-10 w-[280px] z-20"
      />
      */}
    </section>
  );
};

export default Recipe;