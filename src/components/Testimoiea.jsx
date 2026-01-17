import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    fetch("/src/data/Testimonies.json")
      .then((res) => res.json())
      .then((data) => setTestimonials(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="px-6 md:px-12 py-16 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#4a2e1a]">
          What Our Customers Say
        </h2>
        <p className="text-gray-600 mt-2">
          Hear from families who love FreshBread
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="p-6 bg-[#FFF9F3] rounded-xl shadow-md hover:shadow-lg transition"
          >
            {/* User image */}
            <div className="flex items-center gap-4 mb-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-14 h-14 rounded-full object-cover"
              />

              <div>
                <h4 className="font-semibold text-[#4a2e1a]">
                  {item.name}
                </h4>

                {/* Stars */}
                <div className="flex text-yellow-400">
                  {Array(item.ratings)
                    .fill(0)
                    .map((_, index) => (
                      <Star key={index} size={14} />
                    ))}
                </div>
              </div>
            </div>

            {/* Review */}
            <p className="text-gray-700 text-sm">
              “{item.testimonial}”
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
