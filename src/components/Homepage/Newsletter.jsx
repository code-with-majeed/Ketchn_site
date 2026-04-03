import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import foodImg from "../../assets/soup.svg";
import lettuceImg from "../../assets/lec.svg";
import onionImg from "../../assets/onion.svg";

export default function NewsletterSection() {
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
      ref={sectionRef}
      className={`bg-[#121212] flex items-center justify-center px-6 transition-all duration-700 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Orange box – slightly smaller padding for tighter layout */}
      <div className="relative bg-[#d8644f] w-full max-w-6xl rounded-bl-[40px] rounded-br-[40px] rounded-tl-[40px] rounded-tr-[250px] overflow-visible px-6 md:px-12 py-10 md:py-16">
        <div className="max-w-xl z-10 relative">
          <p className="text-white/80 tracking-widest mb-2 md:mb-4">NEWSLETTER</p>
          <h2 className="text-white text-3xl md:text-5xl font-bold leading-tight mb-6 md:mb-8">
            Subscribe our <br /> newsletter.
          </h2>
          <div className="flex items-center bg-[#3d3d3d] rounded-full px-4 md:px-6 py-3 md:py-4 w-full max-w-lg">
            <input
              type="email"
              placeholder="@ enter your email-address"
              className="bg-transparent flex-1 outline-none text-white placeholder-gray-400 focus:bg-[#3D3D3D] focus:ring-0 focus:border-0"
            />
            <button className="bg-[#0f172a] p-3 rounded-full hover:scale-110 transition-transform">
              <ArrowRight className="text-white" size={20} />
            </button>
          </div>
        </div>

        {/* Decorative images – same positions */}
        <img
          src={foodImg}
          alt="Soup"
          className="hidden md:block absolute -top-10 right-12 w-70 md:w-70"
        />
        <img
          src={lettuceImg}
          alt="Lettuce"
          className="hidden md:block absolute -right-10 top-32 w-20 md:w-28"
        />
        <img
          src={onionImg}
          alt="Onion"
          className="hidden md:block absolute -bottom-8 right-1/3 w-20 md:w-28"
        />
        <div className="hidden md:block absolute bottom-16 right-1/4 w-20 h-20 bg-yellow-400 rounded-full"></div>
        <div className="hidden md:block absolute right-12 top-1/2 w-8 h-8 bg-blue-400 rounded-full"></div>
      </div>
    </section>
  );
}