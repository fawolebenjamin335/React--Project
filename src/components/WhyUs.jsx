import React from "react";
import { Wheat, Leaf, Truck, AppleIcon, Heart } from "lucide-react";
import { IoMdGitPullRequest } from "react-icons/io";

const WhyChooseUs = () => {
  const features = [
    {
      id: 1,
      title: "Freshly Baked Daily",
      desc: "Our bread is baked fresh every morning for maximum taste.",
      icon:  <Wheat size={32} />,
    },
    {
      id: 2,
      title: "Natural Ingredients",
      desc: "No preservatives. Just natural and healthy ingredients.",
      icon: <Leaf size={32} />,
    },
    {
      id: 3,
      title: "Fast Delivery",
      desc: "Quick and reliable delivery straight to your doorstep.",
      icon: <Truck size={32} />,
    },
    {
      id: 4,
      title: "Made with Love",
      desc: " Baked with care and passion in every loaf.",
      icon: <Heart size={32} />
    },
  ];

  return (
    <section className="px-6 md:px-12 py-16 bg-white">
      {/* title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#4a2e1a]">
          Why Choose FreshBread
        </h2>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          We bake with care, quality, and consistency you can trust.
        </p>
      </div>

      {/* features */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((item) => (
          <div
            key={item.id}
            className="text-center p-6 rounded-xl bg-[#FFF9F3] hover:shadow-lg transition"
          >
            <div className="flex justify-center mb-4 text-[#8B5E3C]">
              {item.icon}
            </div>

            <h3 className="font-semibold text-lg text-[#4a2e1a] mb-2">
              {item.title}
            </h3>

            <p className="text-gray-600 text-sm">
              {item.desc}
            </p>
          </div>
     ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
