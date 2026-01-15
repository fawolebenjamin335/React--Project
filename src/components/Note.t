
  //   const [isMenuOpen, setIsMenuOpen] = useState(false);


  // return (
  //   <div>
  //   <nav className="bg-[#8B5E3C] px-6 py-4">
  //      {/* Top Row */}
  //     <div className="flex items-center justify-between">

  //       {/* Logo */}
  //       <NavLink
  //         to="/"
  //          className="text-[#FFF3E0] text-xl font-bold"
  //       >
  //         Breadly
  //       </NavLink>

  //       {/* DESKTOP MENU */}
  //       <ul className="hidden md:flex items-center gap-8 text-[#FFF3E0]">

  //         <li>
  //           <NavLink
  //             to="/"
  //             className={({ isActive }) =>
  //               isActive
  //                 ? "text-[#F4C430] font-semibold"
  //                 : "hover:text-[#F4C430]"
  //             }
  //           >
  //             Home
  //           </NavLink>
  //         </li>

  //         <li>
  //           <NavLink
  //             to="/services"
  //             className={({ isActive }) =>
  //               isActive
  //                 ? "text-[#F4C430] font-semibold"
  //                 : "hover:text-[#F4C430]"
  //             }
  //           >
  //             Shop
  //           </NavLink>
  //         </li>

  //         {/* DROPDOWN */}
  //         <li className="relative group">
  //           <span className="cursor-pointer flex items-center gap-1">
  //             Services
  //             <span className="text-sm">▾</span>
  //           </span>

  //           <ul
  //             className="
  //               absolute left-0 top-full
  //               w-44
  //               bg-white text-[#2E2E2E]
  //               rounded-md shadow-lg
  //               opacity-0 invisible translate-y-2
  //               group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
  //               transition-all duration-200
  //               pt-2
  //             "
  //           >
  //             <li>
  //               <NavLink
  //                 to="/bread"
  //                 className="block px-4 py-2 hover:bg-gray-100"
  //               >
  //                 Bread
  //               </NavLink>
  //             </li>

  //             <li>
  //               <NavLink
  //                 to="/cakes"
  //                 className="block px-4 py-2 hover:bg-gray-100"
  //               >
  //                 Cakes
  //               </NavLink>
  //             </li>

  //             <li>
  //               <NavLink
  //                 to="/pastries"
  //                 className="block px-4 py-2 hover:bg-gray-100"
  //               >
  //                 Pastries
  //               </NavLink>
  //             </li>
  //           </ul>
  //         </li>
  //       </ul>

  //       {/* MOBILE BUTTON */}
  //       <button
  //         onClick={() => setIsMenuOpen(!isMenuOpen)}
  //         className="md:hidden text-[#FFF3E0] text-2xl"
  //       >
  //         ☰
  //       </button>
  //     </div>

  //     {/* MOBILE MENU */}
  //     {isMenuOpen && (
  //       <ul className="md:hidden mt-4 bg-[#6D4C41] text-[#FFF3E0] rounded-lg p-4 space-y-4">

  //         <li>
  //           <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
  //             Home
  //           </NavLink>
  //         </li>

  //         <li>
  //           <NavLink to="/shop" onClick={() => setIsMenuOpen(false)}>
  //             Shop
  //           </NavLink>
  //         </li>

  //         <li className="border-t border-[#FFF3E0]/30 pt-3">
  //           <NavLink to="/bread" onClick={() => setIsMenuOpen(false)}>
  //             Bread
  //           </NavLink>
  //         </li>

  //         <li>
  //           <NavLink to="/cakes" onClick={() => setIsMenuOpen(false)}>
  //             Cakes
  //           </NavLink>
  //         </li>

  //         <li>
  //           <NavLink to="/pastries" onClick={() => setIsMenuOpen(false)}>
  //             Pastries
  //           </NavLink>
  //         </li>
  //       </ul>
  //     )}
  //   </nav>
  //   </div>
 // );
}

export default Navbar;



// import React from 'react';
// import { NavLink } from 'react-router-dom';
// const Navbar = () => {
//   return (
//     <nav className="bg-brown-800 h-[10vh] flex  items-center justify-between p-3 ">
      
//       <ul className="flex justify-center items-center gap-6">
//         <li>
//             <NavLink to="/" >
//       Home
//             </NavLink>
//         </li>
//         <li>
//         <NavLink to="/services">
//           Services
//         </NavLink>
//         <ul>
//           <li> 
//             <NavLink>
//               Shop
//             </NavLink>
//           </li>
//           <li>
//             <NavLink>
//               Dessert
//             </NavLink>
//           </li>
//           <li>
//             Events
//           </li>

//         </ul>
//         </li>
//         <li>
//             <NavLink to="/about">
//           About
//             </NavLink>
//         </li>
//         <li>
//             <NavLink to="/contact">
//             Contact
//             </NavLink>
//         </li>
//       </ul>
//     </nav>
//   );
// };
// export default Navbar;