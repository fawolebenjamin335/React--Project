import React from 'react';
import { ShoppingCart } from '@heroicons/react/24/outline'; // Using Heroicons example

const CartIconComponent = () => {
  const itemCount = 5; // Example item count

  return (
    <div className="relative">
      {/* The Cart Icon */}
      <ShoppingCart className="w-8 h-8 text-gray-600 cursor-pointer hover:text-gray-800" />
      
      {/* Optional: Add a badge for item count */}
      {itemCount > 0 && (
        <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
          {itemCount}
        </span>
      )}
    </div>
  );
};

export default CartIconComponent;
