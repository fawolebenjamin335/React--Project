import React, { useEffect, useState } from "react";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);

  // fetch products
  useEffect(() => {
    fetch("/src/data/FeaturedProducts.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="px-6 md:px-12 py-16 bg-[#FFF9F3]">
      {/* section title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#4a2e1a]">
          Featured Breads
        </h2>
        <p className="text-gray-600 mt-2">
          Our best sellers baked fresh every day
        </p>
      </div>

      {/* product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            {/* image */}
            <img
              src={product.image}
              alt={product.name}
              className="h-48 w-full object-cover"
            />

            {/* content */}
            <div className="p-5">
              <h3 className="font-semibold text-lg text-[#4a2e1a]">
                {product.name}
              </h3>

              <p className="text-[#8B5E3C] font-bold mt-2">
                ₦{product.price.toLocaleString()}
              </p>

              <button className="mt-4 w-full bg-[#8B5E3C] text-white py-2 rounded-lg hover:bg-[#734b2f] active:bg-[#b47446] transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
