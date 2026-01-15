import React from "react"
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ShoppingCart, User } from "lucide-react";

import name from "../assets/name.png"; 

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);

  const cartCount = 3;

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-40 bg-[#8B5E3C] shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* LEFT — MOBILE MENU */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[#FFF3E0] text-2xl"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>

          {/* LOGO */}
          <NavLink to="/" className="flex items-center gap-2">
            <img src={name} alt="Brand name" className="h-[8em] md:h-[10em] absolute w-auto md:top-[-2em] p-0 m-0 md:left-[0em] left-[5em] top-[-0.5em] " />
          </NavLink>

          {/* DESKTOP LINKS */}
          <ul className="hidden md:flex items-center gap-8 text-[#FFF3E0] font-medium">

            <li>
              <NavLink to="/" className={({ isActive }) => isActive ? "text-[#F4C430] font-semibold  border-b-2 border-b-[#ffffff] "  : "hover:text-[#F4C430]"}>
                Home
              </NavLink>
            </li>

            {/* SHOP */}
            <li className="relative group">
              <button className="flex items-center gap-1 hover:text-[#F4C430]">
                Shop ▾
              </button>
              <ul className="absolute left-0 top-full mt-0 w-40 bg-white text-black rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <li>
                  <NavLink to="/bread" className="block px-4 py-2 hover:bg-gray-100">
                    Bread
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/cakes" className="block px-4 py-2 hover:bg-gray-100">
                    Cakes
                  </NavLink>
                </li>
              </ul>
            </li>

            {/* PRODUCTS */}
            <li className="relative group">
              <button className="flex items-center gap-1 hover:text-[#F4C430]">
                Products ▾
              </button>
               <ul className="absolute left-0 top-full mt-0 w-44 bg-white text-black rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                <li>
                  <NavLink to="/new" className="block px-4 py-2 hover:bg-gray-100">
                    New Arrivals
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/best" className="block px-4 py-2 hover:bg-gray-100">
                    Best Sellers
                  </NavLink>
                </li>
              </ul>
            </li>

            <li>
              <NavLink  to="/contact" className={({ isActive }) => isActive ? "text-[#F4C430] font-semibold  border-b-2 border-b-[#ffffff] "  : "hover:text-[#F4C430]"}>
                Contact
              </NavLink>
            </li>
          </ul>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-5 text-[#FFF3E0]">

            {/* CART */}
            <div className="relative cursor-pointer">
              <NavLink to="/cart" >
              <ShoppingCart className="w-8 h-8  ring-0  hover: hover:rounded-none hover:text-[rgb(244,196,48)]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
              </NavLink>
            </div>

            {/* USER */}
            <div className="relative">
                <button onClick={() => setIsUserOpen(!isUserOpen)}>
                <User className="w-10 h-auto hover:text-[#F4C430]" />
              </button>

              {isUserOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white text-black rounded shadow-lg">
                  <NavLink to="/login" className="block px-4 py-2 hover:bg-gray-100">
                    Login
                  </NavLink>
                  <NavLink to="/signup" className="block px-4 py-2 hover:bg-gray-100">
                    Sign Up
                  </NavLink>
                  <NavLink to="/profile" className="block px-4 py-2 hover:bg-gray-100">
                    Profile
                  </NavLink>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
       {isMenuOpen && (
        <aside className="fixed inset-0 top-[6em] bg-black/40 z-50 md:hidden">
          <div className="bg-[#6D4C41] w-2/4 h-[30em] rounded-xl p-6 text-[rgb(255,243,224)]">
            <ul className="space-y-5">
              <li><NavLink to="/" onClick={() => setIsMenuOpen(false)}>Home</NavLink></li>
              <li><NavLink to="/shop" onClick={() => setIsMenuOpen(false)}>Shop</NavLink></li>
              <li><NavLink to="/bread" onClick={() => setIsMenuOpen(false)}>Bread</NavLink></li>
              <li><NavLink to="/cakes" onClick={() => setIsMenuOpen(false)}>Cakes</NavLink></li>
              <li><NavLink to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</NavLink></li>
              <br />
              <br />
              <li><NavLink to="/login" onClick={() => setIsMenuOpen(false)}>Login</NavLink></li>
            </ul>
          </div>
        </aside>
      )}
    </>
  );
};

export default Navbar;
