import React, { useEffect, useRef, useState } from "react";
import { ChefHat, Utensils, Users, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";

const Aboutus = () => {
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

  const cards = [
    { icon: <ChefHat size={40} />, title: "Menu variations", desc: "Sed ut perspiciatis unde omnis iste natus error" },
    { icon: <Utensils size={40} />, title: "Kooking warw", desc: "Sed ut perspiciatis unde omnis iste natus error" },
    { icon: <Users size={40} />, title: "Best chef", desc: "Sed ut perspiciatis unde omnis iste natus error" },
    { icon: <Award size={40} />, title: "Fast food", desc: "Sed ut perspiciatis unde omnis iste natus error" },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`bg-[#121212] text-white py-20 transition-all duration-700 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Inner container – same width as Nav and Hero */}
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-[#DF6853] uppercase tracking-widest mb-4">Features</p>
        <h2 className="text-5xl md:text-6xl font-bold mb-16 leading-tight">
          Get a many of interesting <br /> Features.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {cards.map((card, index) => (
            <div
              key={index}
              className="relative bg-[#1e1e1e] rounded-2xl pt-16 pb-8 px-6 transition duration-300 hover:scale-105 hover:shadow-xl overflow-visible"
            >
              <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-[#DF6853] p-4 rounded-full shadow-lg">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold mb-1 mt-4">{card.title}</h3>
              <p className="text-gray-400 text-sm mb-6">{card.desc}</p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 py-2 hover:text-[#DF6853] transition group"
              >
                Learn More
                <IoIosArrowForward className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Aboutus;