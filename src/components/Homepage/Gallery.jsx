import React, { useEffect, useRef, useState } from "react";
import Russian from "../../assets/russian.jpg";
import Burgers from "../../assets/burgers.jpg";
import Pasta from "../../assets/pasta.jpg";
import Pizza from "../../assets/pizza.jpg";

const Gallery = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const dishes = [
    { id: 1, name: "Russian Salad", kcal: 187, price: 35, img: Russian, size: "large" },
    { id: 2, name: "Burgers & Shawarma", kcal: 320, price: 45, img: Burgers, size: "small" },
    { id: 3, name: "Pasta with Tomato Sauce", kcal: 450, price: 50, img: Pasta, size: "small" },
    { id: 4, name: "Italian Pizza", kcal: 999, price: 40, img: Pizza, size: "large" },
  ];

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className={`bg-[#121212] py-5 transition-all duration-700 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Inner container – exactly the same width as Nav & Hero */}
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#DF6853] uppercase tracking-[0.4em] mb-4 text-sm">
            Our Gallery
          </p>
          <h2 className="font-bold text-white text-3xl md:text-4xl">
            Gallery of our cooked food.
          </h2>
        </div>

        {/* Grid – always 2 columns, with responsive heights */}
        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:gap-8 auto-rows-fr">
          {/* Top Row – larger images */}
          <div className="relative overflow-hidden rounded-2xl group h-64 sm:h-80 md:h-96 lg:h-[28rem]">
            <img
              src={dishes[0].img}
              alt={dishes[0].name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gray-500/30 opacity-0 group-hover:opacity-100 transition duration-300"></div>
            <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-5 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-white">
              <p className="font-semibold text-sm sm:text-base md:text-lg">
                Name: {dishes[0].name} ({dishes[0].kcal} Kcal)
              </p>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-2 gap-2">
                <p className="text-[#DF6853] font-bold text-base sm:text-lg">
                  Price: ${dishes[0].price}
                </p>
                <button className="px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm bg-[#DF6853] hover:bg-transparent border border-[#DF6853] text-white hover:text-[#DF6853] rounded-full transition">
                  Learn More
                </button>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl group h-64 sm:h-80 md:h-96 lg:h-[28rem]">
            <img
              src={dishes[1].img}
              alt={dishes[1].name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gray-500/30 opacity-0 group-hover:opacity-100 transition duration-300"></div>
            <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-5 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-white">
              <p className="font-semibold text-sm sm:text-base md:text-lg">
                Name: {dishes[1].name} ({dishes[1].kcal} Kcal)
              </p>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-2 gap-2">
                <p className="text-[#DF6853] font-bold text-base sm:text-lg">
                  Price: ${dishes[1].price}
                </p>
                <button className="px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm bg-[#DF6853] hover:bg-transparent border border-[#DF6853] text-white hover:text-[#DF6853] rounded-full transition">
                  Learn More
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Row – smaller images */}
          <div className="relative overflow-hidden rounded-2xl group h-48 sm:h-64 md:h-72 lg:h-[22rem]">
            <img
              src={dishes[2].img}
              alt={dishes[2].name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gray-500/30 opacity-0 group-hover:opacity-100 transition duration-300"></div>
            <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-5 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-white">
              <p className="font-semibold text-sm sm:text-base md:text-lg">
                Name: {dishes[2].name} ({dishes[2].kcal} Kcal)
              </p>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-2 gap-2">
                <p className="text-[#DF6853] font-bold text-base sm:text-lg">
                  Price: ${dishes[2].price}
                </p>
                <button className="px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm bg-[#DF6853] hover:bg-transparent border border-[#DF6853] text-white hover:text-[#DF6853] rounded-full transition">
                  Learn More
                </button>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl group h-48 sm:h-64 md:h-72 lg:h-[22rem]">
            <img
              src={dishes[3].img}
              alt={dishes[3].name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gray-500/30 opacity-0 group-hover:opacity-100 transition duration-300"></div>
            <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-5 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-white">
              <p className="font-semibold text-sm sm:text-base md:text-lg">
                Name: {dishes[3].name} ({dishes[3].kcal} Kcal)
              </p>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-2 gap-2">
                <p className="text-[#DF6853] font-bold text-base sm:text-lg">
                  Price: ${dishes[3].price}
                </p>
                <button className="px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm bg-[#DF6853] hover:bg-transparent border border-[#DF6853] text-white hover:text-[#DF6853] rounded-full transition">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;