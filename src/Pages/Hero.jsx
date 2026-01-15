import React, { useEffect, useState } from "react";
import { IoIosSearch } from "react-icons/io";


const Hero = () => {
  const [heroData, setHeroData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // fetch JSON
  useEffect(() => {
    fetch("/src/data/TheHero.json")
      .then((res) => res.json())
      .then((data) => setHeroData(data))
      .catch((err) => console.error(err));
  }, []);

  // auto slide
  useEffect(() => {
    if (heroData.length === 0) 
    return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === heroData.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [heroData]);

  return (
    <section className="relative h-[80vh] w-full overflow-hidden">
      {/* MAP THE SLIDES */}
      {heroData.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* background image */}
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover"
          />

          {/* overlay */}
          <div className="absolute inset-0 bg-black/50"></div>

          {/* content */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {item.title}
            </h1>
            <p className="text-white text-lg md:text-xl mb-6 max-w-xl">
              {item.description}
            </p>
            <div className="absolute bottom-8 left-0 right-0 z-20 px-6 flex flex-col sm:flex-row gap-4 sm:justify-between">

              <button className="bg-[#8B5E3C] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#734b2f] transition">
              Order Now
            </button>
             <button className="bg-[#c0a616] flex items-center gap-2 text-[#4a2e1a] px-5 py-3 rounded-lg font-semibold hover:bg-[#eac965] transition">
             <IoIosSearch size={20} />Search Your taste
            </button>
            </div>

            
          </div>
        </div>
      ))}

      {/* DOTS (also mapped) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {heroData.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-3 w-3 rounded-full cursor-pointer ${
              index === currentIndex ? "bg-white" : "bg-white/50"
            }`}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
