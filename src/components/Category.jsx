import React, { useEffect, useState } from "react";

const Categories = () => {
  const [categories, setCategories] = useState([]);

  // fetch JSON
  useEffect(() => {
    fetch("/src/data/Category.json")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="px-6 md:px-12 py-16 bg-[#FFF9F3]">
      {/* title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#4a2e1a]">
          Browse by Category
        </h2>
        <p className="text-gray-600 mt-2">
          Find your favorite bread faster
        </p>
      </div>

      {/* categories grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((category) => (
          <div
            key={category.id}
            className="relative rounded-xl overflow-hidden cursor-pointer group"
          >
            {/* image */}
            <img
              src={category.image}
              alt={category.name}
              className="h-48 w-full object-cover group-hover:scale-110 transition duration-500"
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>

            {/* text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-white text-xl font-semibold">
                {category.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
