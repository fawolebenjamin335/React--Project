import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";


const Footer = () => {
  return  (
    <footer className="bg-[#4a2e1a] text-white px-6 md:px-12 pt-16 pb-6">
      {/* top */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        
        {/* brand */}
        <div>
          <img src="/name.png" alt="FreshBread Logo" className="  w-[14em] h-auto top-[-6em]  " />
          <p className="text-white/80 text-sm">
            Freshly baked bread made with love and delivered to your doorstep.
          </p>
        </div>

        {/* links */}
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li className="hover:text-white hover:border-b-2 hover:border-b-amber-800 hover:transition-transform hover:duration-300 cursor-pointer">Home</li>
            <li className="hover:text-white hover:border-b-2 hover:border-b-amber-800 hover:transition-transform hover:duration-300   cursor-pointer">Shop</li>
            <li className="hover:text-white hover:border-b-2 hover:border-b-amber-800 hover:transition-transform hover:duration-300 cursor-pointer">Categories</li>
            <li className="hover:text-white hover:border-b-2 hover:border-b-amber-800 hover:transition-transform hover:duration-300 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* support */}
        <div>
          <h4 className="font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li className="hover:text-white cursor-pointer">FAQ</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
          </ul>
        </div>

        {/* socials */}
        <div>
          <h4 className="font-semibold mb-3">Follow Us</h4>
          <div className="flex gap-4">
            <Facebook className="cursor-pointer hover:text-[#F5D37A]" />
            <Instagram className="cursor-pointer hover:text-[#F5D37A]" />
            <Twitter className="cursor-pointer hover:text-[#F5D37A]" />
          </div>
        </div>
      </div>

      {/* bottom */}
      <div className="border-t border-white/20 pt-6 text-center text-sm text-white/70">
        ©  {new Date().getFullYear()} FreshBread. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
