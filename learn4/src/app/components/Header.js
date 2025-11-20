"use client"

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { RiMenu3Line } from "react-icons/ri";
import { IoClose } from "react-icons/io5";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/tech", label: "Technologies" },
    { href: "/how", label: "How to" },
    { href: "/contact", label: "contact us" },
    { href: "/signup", label: "join hydra" },
  ];

  return (
    <header className="text-white">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold flex items-center">
          <img src="/images/Logo.png" alt="Hydra" className="w-14 h-14" />
          <p className="bg-gradient-to-b from-[#C0B7E8] to-[#8176AF] bg-clip-text text-transparent ml-2">
            Hydra
          </p>
        </Link>

        {/* Centered Navigation Items */}
        <nav className="hidden md:flex flex-1 justify-center space-x-7 uppercase text-[10px]">
          {navItems
            .filter(
              (item) => item.href !== "/contact" && item.href !== "/signup"
            )
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`
                    transition-colors duration-200
                    ${
                      pathname === item.href
                        ? "bg-gradient-to-t from-[#C0B7E8] to-[#8176AF] bg-clip-text text-transparent font-bold"
                        : "text-white hover:text-gray-300"
                    }
                  `}
              >
                {item.label}
              </Link>
            ))}
        </nav>

        {/* "Contact Us" & "Join Hydra" on the Right */}
        <div className="hidden md:flex space-x-4 text-[10px] uppercase font-bold">
          <Link
            href="/contact"
            className="px-7 py-2 border-2 border-white text-white rounded-full transition"
          >
            Contact Us
          </Link>
          <Link
            href="/signup"
            className="px-7 py-2 bg-gradient-to-t from-[#C0B7E8] to-[#8176AF] text-black rounded-full hover:opacity-80 transition items-center flex"
          >
            Join Hydra
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="md:hidden text-[#C0B7E8] p-2 focus:outline-none"
        >
          {isOpen ? <IoClose size={28} /> : <RiMenu3Line size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden text-white shadow-md p-4 space-y-4 uppercase text-[10px]">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-4 py-2 rounded-lg ${
                item.href === "/contact"
                  ? "border-2 border-white text-white text-center"
                  : ""
              } ${
                item.href === "/signup"
                  ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-black hover:opacity-80 text-center"
                  : ""
              } ${
                pathname === item.href
                  ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold"
                  : ""
              }
            `}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;




// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { RiMenu3Line } from "react-icons/ri";
// import { IoClose } from "react-icons/io5";

// export default function Header() {
//   const [isOpen, setIsOpen] = useState(false);
//   const pathname = usePathname();

//   return (
//     <header className="text-white">
//       <div className="container mx-auto px-4 py-3 flex items-center justify-between text-[10px]">
//         {/* Logo */}
//          <Link href="/" className="text-xl font-bold flex items-center">
//            <img src="/images/Logo.png" alt="Hydra" className="w-14 h-14" />
//            <p className="bg-gradient-to-b from-[#C0B7E8] to-[#8176AF] bg-clip-text text-transparent ml-2">
//              Hydra
//            </p>
//          </Link>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex space-x-6 uppercase">
//           <Link
//             href="/about"
//             className={`${
//               pathname === "/about" ? "text-gray-400" : "hover:text-gray-400"
//             }`}
//           >
//             About
//           </Link>
//           <Link
//             href="/services"
//             className={`${
//               pathname === "/services" ? "text-gray-400" : "hover:text-gray-400"
//             }`}
//           >
//             Services
//           </Link>
//           <Link
//             href="/tech"
//             className={`${
//               pathname === "/tech" ? "text-gray-400" : "hover:text-gray-400"
//             }`}
//           >
//             Technologies
//           </Link>
//           <Link
//             href="/howto"
//             className={`${
//               pathname === "/howto" ? "text-gray-400" : "hover:text-gray-400"
//             }`}
//           >
//             How to
//           </Link>
//         </nav>

//         <div className="hidden md:flex space-x-6 uppercase">
//         <Link
//             href="/contact"
//             className={`${
//               pathname === "/contact" ? "text-gray-400" : "hover:text-gray-400"
//             } px-7 py-2 border-2 border-white text-white rounded-full transition`}
//           >
//             Contact
//           </Link>
//           <Link
//             href="/signup"
//             className={`${
//               pathname === "/signup" ? "text-gray-400" : "hover:text-gray-400"
//             } px-7 py-2 bg-gradient-to-t from-[#C0B7E8] to-[#8176AF] text-black rounded-full hover:opacity-80 transition items-center flex`}
//           >
//             Join Hydra
//           </Link>
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-[#C0B7E8]"
//           onClick={() => setIsOpen(!isOpen)}>
//             {isOpen ? <IoClose size={28} /> : <RiMenu3Line size={28} />}
//         </button>
//       </div>

//       {/* Mobile Navigation */}
//       {isOpen && (
//         <nav className="md:hidden shadow-md p-4">
//           <Link
//             href="/about"
//             className={`${
//               pathname === "/about" ? "text-gray-400" : "hover:text-gray-400"
//             } block py-2`}
//           >
//             About
//           </Link>
//           <Link
//             href="/services"
//             className={`${
//               pathname === "/services" ? "text-gray-400" : "hover:text-gray-400"
//             } block py-2`}
//           >
//             Services
//           </Link>
//           <Link
//             href="/contact"
//             className={`${
//               pathname === "/contact" ? "text-gray-400" : "hover:text-gray-400"
//             } block py-2`}
//           >
//             Contact
//           </Link>
//         </nav>
//       )}
//     </header>
//   );
// }

// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { RiMenu3Line } from "react-icons/ri";
// import { IoClose } from "react-icons/io5";
// import { motion } from "framer-motion";

// export default function Header() {
//   const [isOpen, setIsOpen] = useState(false);
//   const pathname = usePathname();

//   const navLinks = [
//     { name: "Home", href: "/" },
//     { name: "About", href: "/about" },
//     { name: "Services", href: "/services" },
//     { name: "Contact", href: "/contact" },
//   ];

//   return (
//     <header className="bg-gray-900 text-white py-4 px-6 shadow-md">
//       <div className="container mx-auto flex items-center justify-between">
//         {/* Logo */}
//         <Link href="/" className="text-xl font-bold">
//           MyLogo
//         </Link>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex space-x-6">
//           {navLinks.map((link) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               className={`relative ${
//                 pathname === link.href
//                   ? "text-gray-400 after:absolute after:-bottom-1 after:left-0 after:w-full after:h-[2px] after:bg-gray-400"
//                   : "hover:text-gray-400"
//               }`}
//             >
//               {link.name}
//             </Link>
//           ))}
//         </nav>

//         {/* Mobile Menu Button */}
//         <motion.button
//           whileHover={{ scale: 1.1 }}
//           whileTap={{ scale: 0.9 }}
//           className="md:hidden"
//           onClick={() => setIsOpen(!isOpen)}
//           aria-label="Toggle mobile menu"
//         >
//           {isOpen ? <IoClose size={24} /> : <RiMenu3Line size={24} />}
//         </motion.button>
//       </div>

//       {/* Mobile Navigation */}
//       {isOpen && (
//         <motion.nav
//           initial={{ x: "100%" }}
//           animate={{ x: 0 }}
//           exit={{ x: "100%" }}
//           transition={{ duration: 0.3 }}
//           className="fixed top-0 right-0 h-full w-3/4 bg-gray-800 text-white p-6 shadow-lg md:hidden z-10"
//         >
//           <motion.button
//             whileHover={{ scale: 1.1 }}
//             whileTap={{ scale: 0.9 }}
//             className="absolute top-4 right-4"
//             onClick={() => setIsOpen(false)}
//             aria-label="Close mobile menu"
//           >
//             <IoClose size={24} />
//           </motion.button>
//           <div className="mt-8 flex flex-col space-y-4">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 className={`block py-2 text-lg ${
//                   pathname === link.href
//                     ? "text-gray-400"
//                     : "hover:text-gray-400"
//                 }`}
//                 onClick={() => setIsOpen(false)}
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </div>
//         </motion.nav>
//       )}
//     </header>
//   );
// }

// 'use client';

// import { useState } from 'react';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { RiMenu3Line } from "react-icons/ri";
// import { IoClose } from "react-icons/io5";
// import { motion } from 'framer-motion';
// import { Dialog } from '@headlessui/react';

// export default function Header() {
//   const [isOpen, setIsOpen] = useState(false);
//   const pathname = usePathname();

//   const navLinks = [
//     { name: 'Home', href: '/' },
//     { name: 'About', href: '/about' },
//     { name: 'Services', href: '/services' },
//     { name: 'Contact', href: '/contact' },
//   ];

//   return (
//     <header className="bg-gray-900 text-white py-4 px-6 shadow-md">
//       <div className="container mx-auto flex items-center justify-between">
//         {/* Logo */}
//         <Link href="/" className="text-xl font-bold">
//           MyLogo
//         </Link>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex space-x-6">
//           {navLinks.map((link) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               className={`relative ${
//                 pathname === link.href ? 'text-gray-400 underline' : 'hover:text-gray-400'
//               }`}
//             >
//               {link.name}
//             </Link>
//           ))}
//         </nav>

//         {/* Mobile Menu Button */}
//         <button className="md:hidden" onClick={() => setIsOpen(true)}>
//           <RiMenu3Line size={24} />
//         </button>
//       </div>

//       {/* Mobile Navigation (Headless UI + Framer Motion) */}
//       <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
//         <div className="fixed inset-0 bg-black/50" aria-hidden="true" />

//         <motion.div
//           initial={{ x: '100%' }}
//           animate={{ x: 0 }}
//           exit={{ x: '100%' }}
//           transition={{ duration: 0.3 }}
//           className="fixed top-0 right-0 h-full w-3/4 bg-gray-800 text-white p-6 shadow-lg"
//         >
//           <button className="absolute top-4 right-4" onClick={() => setIsOpen(false)}>
//             <IoClose size={24} />
//           </button>
//           <nav className="mt-8 flex flex-col space-y-4">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 className={`block py-2 text-lg ${
//                   pathname === link.href ? 'text-gray-400' : 'hover:text-gray-400'
//                 }`}
//                 onClick={() => setIsOpen(false)}
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </nav>
//         </motion.div>
//       </Dialog>
//     </header>
//   );
// }

// 'use client';

// import { useState } from 'react';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { RiMenu3Line } from "react-icons/ri";
// import { IoClose } from "react-icons/io5";
// import { motion } from 'framer-motion';

// export default function Header() {
//   const [isOpen, setIsOpen] = useState(false);
//   const pathname = usePathname();

//   return (
//     <header className="bg-gray-900 text-white py-4 px-6 shadow-md">
//       <div className="container mx-auto flex items-center justify-between">
//         {/* Logo */}
//         <Link href="/" className="text-xl font-bold">
//           MyLogo
//         </Link>

//         {/* Desktop Navigation (Centered) */}
//         <nav className="hidden md:flex space-x-6 mx-auto">
//           <Link href="/" className={`relative ${pathname === '/' ? 'text-gray-400 underline' : 'hover:text-gray-400'}`}>
//             Home
//           </Link>
//           <Link href="/about" className={`relative ${pathname === '/about' ? 'text-gray-400 underline' : 'hover:text-gray-400'}`}>
//             About
//           </Link>
//           <Link href="/services" className={`relative ${pathname === '/services' ? 'text-gray-400 underline' : 'hover:text-gray-400'}`}>
//             Services
//           </Link>
//           <Link href="/contact" className={`relative ${pathname === '/contact' ? 'text-gray-400 underline' : 'hover:text-gray-400'}`}>
//             Contact
//           </Link>
//         </nav>

//         {/* Action Buttons (Right Side) */}
//         <div className="hidden md:flex space-x-4">
//           <Link href="/signin" className="px-4 py-2 border border-gray-400 rounded-md hover:bg-gray-700">
//             Sign In
//           </Link>
//           <Link href="/signup" className="px-4 py-2 bg-blue-600 rounded-md hover:bg-blue-500">
//             Get Started
//           </Link>
//         </div>

//         {/* Mobile Menu Button */}
//         <button className="md:hidden" onClick={() => setIsOpen(true)}>
//           <RiMenu3Line size={24} />
//         </button>
//       </div>

//       {/* Mobile Navigation */}
//       {isOpen && (
//         <motion.div
//           initial={{ x: '100%' }}
//           animate={{ x: 0 }}
//           exit={{ x: '100%' }}
//           transition={{ duration: 0.3 }}
//           className="z-10 fixed top-0 right-0 h-full w-3/4 bg-gray-800 text-white p-6 shadow-lg md:hidden"
//         >
//           <button className="absolute top-4 right-4" onClick={() => setIsOpen(false)}>
//             <IoClose size={24} />
//           </button>
//           <nav className="mt-8 flex flex-col space-y-4">
//             <Link href="/" className="block py-2 text-lg hover:text-gray-400" onClick={() => setIsOpen(false)}>
//               Home
//             </Link>
//             <Link href="/about" className="block py-2 text-lg hover:text-gray-400" onClick={() => setIsOpen(false)}>
//               About
//             </Link>
//             <Link href="/services" className="block py-2 text-lg hover:text-gray-400" onClick={() => setIsOpen(false)}>
//               Services
//             </Link>
//             <Link href="/contact" className="block py-2 text-lg hover:text-gray-400" onClick={() => setIsOpen(false)}>
//               Contact
//             </Link>
//             <div className="mt-6 flex flex-col space-y-3">
//               <Link href="/signin" className="block py-2 text-lg border border-gray-400 text-center rounded-md hover:bg-gray-700" onClick={() => setIsOpen(false)}>
//                 Sign In
//               </Link>
//               <Link href="/signup" className="block py-2 text-lg bg-blue-600 text-center rounded-md hover:bg-blue-500" onClick={() => setIsOpen(false)}>
//                 Get Started
//               </Link>
//             </div>
//           </nav>
//         </motion.div>
//       )}
//     </header>
//   );
// }





// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { RiMenu3Line } from "react-icons/ri";
// import { IoClose } from "react-icons/io5";
// import { motion, AnimatePresence } from "framer-motion";

// export default function Header() {
//   const [isOpen, setIsOpen] = useState(false);
//   const pathname = usePathname();

//   return (
//     <header className="bg-gray-900 text-white py-4 px-6 shadow-md">
//       <div className="container mx-auto flex items-center justify-between">
//         {/* Logo (Left) */}
//         <Link href="/" className="text-xl font-bold">
//           MyLogo
//         </Link>

//         {/* Desktop Navigation (Centered) */}
//         <nav className="hidden md:flex space-x-8">
//           {["Home", "About", "Services", "Contact"].map((name, index) => {
//             const href = name === "Home" ? "/" : `/${name.toLowerCase()}`;
//             return (
//               <Link
//                 key={index}
//                 href={href}
//                 className={`relative ${
//                   pathname === href
//                     ? "text-blue-400 underline"
//                     : "hover:text-gray-400"
//                 }`}
//               >
//                 {name}
//               </Link>
//             );
//           })}
//         </nav>

//         {/* Buttons (Right) */}
//         <div className="hidden md:flex space-x-4">
//           <Link
//             href="/signin"
//             className="px-4 py-2 border border-gray-400 rounded-md hover:bg-gray-700"
//           >
//             Sign In
//           </Link>
//           <Link
//             href="/signup"
//             className="px-4 py-2 bg-blue-600 rounded-md hover:bg-blue-500"
//           >
//             Get Started
//           </Link>
//         </div>

//         {/* Mobile Menu Button */}
//         <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
//           <RiMenu3Line size={24} />
//         </button>
//       </div>

//       {/* Mobile Navigation */}
//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ y: "-100%", opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             exit={{ y: "-100%", opacity: 0 }}
//             transition={{ duration: 0.3 }}
//             className="absolute top-0 left-0 w-full bg-gray-800 text-white p-6 shadow-lg md:hidden z-50"
//           >
//             {/* Close Button */}
//             <button
//               className="absolute top-4 right-4"
//               onClick={() => setIsOpen(false)}
//             >
//               <IoClose size={30} />
//             </button>

//             <nav className="flex flex-col space-y-4">
//               {["Home", "About", "Services", "Contact"].map((name, index) => {
//                 const href = name === "Home" ? "/" : `/${name.toLowerCase()}`;
//                 return (
//                   <Link
//                     key={index}
//                     href={href}
//                     className={`block py-2 text-lg ${
//                       pathname === href
//                         ? "text-blue-400"
//                         : "hover:text-gray-400"
//                     }`}
//                     onClick={() => setIsOpen(false)}
//                   >
//                     {name}
//                   </Link>
//                 );
//               })}
//             </nav>

//             {/* Buttons in Mobile Menu */}
//             <div className="mt-6 flex flex-col space-y-3">
//               <Link
//                 href="/signin"
//                 className="block py-2 text-lg border border-gray-400 text-center rounded-md hover:bg-gray-700"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Sign In
//               </Link>
//               <Link
//                 href="/signup"
//                 className="block py-2 text-lg bg-blue-600 text-center rounded-md hover:bg-blue-500"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Get Started
//               </Link>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }
