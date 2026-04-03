import React, { useEffect, useRef, useState } from "react";
import Expertimg1 from "../../assets/girl.png";
import Expertimg2 from "../../assets/boyone.svg";
import Expertimg3 from "../../assets/boytwo.svg";

const Expert = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const experts = [
    { img: Expertimg1, name: "Shoo Thar Man", role: "Senior Chef" },
    { img: Expertimg2, name: "Shoo Thar Man", role: "Senior Chef" },
    { img: Expertimg3, name: "Shoo Thar Man", role: "Junior Chef" },
  ];

  const extendedExperts = [...experts, ...experts];

  // Fade-in animation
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

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => setCurrentIndex((prev) => prev + 1), 3000);
    return () => clearInterval(interval);
  }, []);

  // Slider translation & infinite loop
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider || slider.children.length === 0) return;

    // For responsive, calculate width dynamically
    const card = slider.firstChild;
    const cardWidth = card.offsetWidth + parseInt(getComputedStyle(card).marginLeft) + parseInt(getComputedStyle(card).marginRight);

    slider.style.transition = "transform 0.6s ease-in-out";
    slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

    if (currentIndex === experts.length) {
      setTimeout(() => {
        slider.style.transition = "none";
        slider.style.transform = `translateX(0px)`;
        setCurrentIndex(0);
      }, 600);
    }
  }, [currentIndex, experts.length]);

  return (
    <section
      ref={sectionRef}
      className={`bg-[#311F1B] pt-32 pb-16 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <p className="text-[#DF6853] uppercase tracking-[0.4em] mb-4">
            EXPERT CHEFS
          </p>
          <h2 className="font-bold text-white text-3xl md:text-4xl">
            Let's meet the expert.
          </h2>
        </div>

        <div className="overflow-hidden">
          <div ref={sliderRef} className="flex gap-6">
            {extendedExperts.map((expert, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3"
              >
                <div className="bg-[#3b2621] rounded-2xl p-6 text-center hover:scale-105 transition duration-300">
                  <div className="flex justify-center mb-6">
                    <img
                      src={expert.img}
                      alt={expert.name}
                      className="w-40 h-40 object-contain mx-auto"
                    />
                  </div>
                  <h3 className="text-white text-xl font-semibold mb-2">
                    {expert.name}
                  </h3>
                  <p className="text-[#DF6853] text-sm uppercase tracking-widest">
                    {expert.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expert;