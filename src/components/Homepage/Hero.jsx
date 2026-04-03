import React, { useEffect, useRef, useState } from 'react';
import Banner from '../../assets/banner-image.png';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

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
      id="home"
      ref={sectionRef}
      className={`w-full bg-[#374151] text-white transition-all duration-700 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Inner container – same width as Nav */}
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-16 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Side */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-4xl md:text-7xl font-bold leading-tight mb-6">
            Cook anything with the experts
          </h2>
          <p className="text-gray-400 mb-8 max-w-lg">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="px-6 py-3 bg-[#DF6853] rounded-full hover:bg-[#8d7773] transition font-semibold hover:scale-105">
              Learn Cook
            </button>
            <button className="px-6 py-3 border rounded-full border-[#DF6853] text-[#DF6853] hover:bg-[#DF6853] hover:text-white transition font-semibold hover:scale-105">
              Explore Now
            </button>
          </div>
        </div>
        {/* Right Side */}
        <div className="flex-1 flex justify-center">
          <img
            src={Banner}
            alt="Cooking Banner"
            className="w-full max-w-md md:max-w-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;