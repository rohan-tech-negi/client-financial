

// "use client";
// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { Menu, X } from "lucide-react";

// const navLinks = [
//   { label: "Home", href: "/" },
//   { label: "About", href: "/about" },
//   { label: "Services", href: "/services" },
  
// ];

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [activeLink, setActiveLink] = useState("/");

//   useEffect(() => {
//     let ticking = false;

//     const onScroll = () => {
//       if (!ticking) {
//         requestAnimationFrame(() => {
//           const shouldBeScrolled = window.scrollY > 50;
//           if (shouldBeScrolled !== scrolled) {
//             setScrolled(shouldBeScrolled);
//           }
//           ticking = false;
//         });
//         ticking = true;
//       }
//     };

//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, [scrolled]);

//   return (
//     <header
//       className={`fixed top-0 z-50 transition-all duration-500 ease-out will-change-transform
//         ${
//           scrolled
//             ? "inset-x-4 mt-4 rounded-2xl shadow-xl bg-white/95 backdrop-blur-md border border-gray-100"
//             : "inset-x-0 bg-white/90 backdrop-blur-sm"
//         }`}
//       style={{
//         transform: scrolled ? "translateY(0)" : "translateY(0)",
//       }}
//     >
//       <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
//         <h1 className="text-xl font-bold text-primary transition-all duration-300">
//           Ashok Bhandari
//         </h1>

//         <nav className="hidden md:flex items-center gap-8">
//           {navLinks.map((link) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               onClick={() => setActiveLink(link.href)}
//               className={`group text-gray-800 transition-all duration-300 text-sm font-medium relative ${
//                 activeLink === link.href ? "text-primary" : "hover:text-primary"
//               }`}
//             >
//               <span className="relative inline-block">
//                 {link.label}
//                 <span
//                   className={`absolute left-0 -bottom-1 h-0.5 bg-primary transition-all duration-300 ease-out ${
//                     activeLink === link.href
//                       ? "w-full opacity-100"
//                       : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
//                   }`}
//                 />
//               </span>
//             </Link>
//           ))}
//           <Button
//             asChild
//             className={`bg-primary text-white hover:bg-primary/90 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg ${
//               scrolled ? "shadow-md" : ""
//             }`}
//           >
//             <Link href="/contact">Contact</Link>
//           </Button>
//         </nav>

//         {/* Right: Mobile Menu Button */}
//         <button
//           className="md:hidden text-gray-800 hover:text-primary transition-colors duration-200 p-1"
//           onClick={() => setIsOpen(!isOpen)}
//           aria-label="Toggle Menu"
//         >
//           <div className="relative w-6 h-6">
//             <Menu
//               className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
//                 isOpen ? "opacity-0 rotate-180" : "opacity-100 rotate-0"
//               }`}
//             />
//             <X
//               className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
//                 isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-180"
//               }`}
//             />
//           </div>
//         </button>
//       </div>

//       {/* Mobile Dropdown */}
//       <div
//         className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
//           isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
//         }`}
//       >
//         <div className="bg-white/95 backdrop-blur-md px-6 pb-6 pt-2 shadow-lg rounded-b-2xl border-t border-gray-100">
//           <div className="flex flex-col gap-4">
//             {navLinks.map((link, index) => (
//               <Link
//                 key={link.href}
//                 href={link.href}
//                 className="group text-gray-800 hover:text-primary text-base font-medium transition-all duration-300"
//                 onClick={() => setIsOpen(false)}
//                 style={{
//                   animationDelay: `${index * 50}ms`,
//                   animation: isOpen
//                     ? "slideInUp 0.3s ease-out forwards"
//                     : "none",
//                 }}
//               >
//                 <span className="relative block w-fit">
//                   {link.label}
//                   <span className="absolute left-0 -bottom-1 w-0 group-hover:w-full h-0.5 bg-primary transition-all duration-300 ease-out" />
//                 </span>
//               </Link>
//             ))}
//             <Button
//               onClick={() => setIsOpen(false)}
//               className="bg-primary text-white hover:bg-primary/90 w-full mt-2 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
//               style={{
//                 animationDelay: `${navLinks.length * 50}ms`,
//                 animation: isOpen ? "slideInUp 0.3s ease-out forwards" : "none",
//               }}
//             >
//               <Link href="/contact" className="block w-full h-full">
//                 Contact
//               </Link>
//             </Button>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes slideInUp {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//       `}</style>
//     </header>
//   );
// }










"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Investor Charter", href: "/investor-charter" },
  { label: "Complaint Table", href: "/compliance" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("/");

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const shouldBeScrolled = window.scrollY > 50;
          if (shouldBeScrolled !== scrolled) {
            setScrolled(shouldBeScrolled);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrolled]);

  return (
    <header
      className={`fixed top-0 z-50 transition-all duration-500 ease-out will-change-transform
        ${
          scrolled
            ? "inset-x-4 mt-4 rounded-2xl shadow-xl bg-white/95 backdrop-blur-md border border-gray-100"
            : "inset-x-0 bg-white/90 backdrop-blur-sm"
        }`}
      style={{
        transform: scrolled ? "translateY(0)" : "translateY(0)",
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/">
        <h1 className="text-xl font-bold text-primary transition-all duration-300 cursor-pointer">
          Ashok Bhandari
        </h1>
        </Link>
        

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setActiveLink(link.href)}
              className={`group text-gray-800 transition-all duration-300 text-sm font-medium relative ${
                activeLink === link.href ? "text-primary" : "hover:text-primary"
              }`}
            >
              <span className="relative inline-block">
                {link.label}
                <span
                  className={`absolute left-0 -bottom-1 h-0.5 bg-primary transition-all duration-300 ease-out ${
                    activeLink === link.href
                      ? "w-full opacity-100"
                      : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                  }`}
                />
              </span>
            </Link>
          ))}
          <Button
            asChild
            className={`bg-primary text-white hover:bg-primary/90 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg ${
              scrolled ? "shadow-md" : ""
            }`}
          >
            <Link href="/contact">Contact</Link>
          </Button>
        </nav>

        {/* Right: Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-gray-800 hover:text-primary transition-colors duration-200 p-1"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-menu"
        >
          <div className="relative w-6 h-6" aria-hidden="true">
            <Menu
              className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                isOpen ? "opacity-0 rotate-180" : "opacity-100 rotate-0"
              }`}
            />
            <X
              className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-180"
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          id="mobile-navigation-menu"
          className="bg-white/95 backdrop-blur-md px-6 pb-6 pt-2 shadow-lg rounded-b-2xl border-t border-gray-100"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className="group text-gray-800 hover:text-primary text-base font-medium transition-all duration-300"
                onClick={() => setIsOpen(false)}
                style={{
                  animationDelay: `${index * 50}ms`,
                  animation: isOpen
                    ? "slideInUp 0.3s ease-out forwards"
                    : "none",
                }}
              >
                <span className="relative block w-fit">
                  {link.label}
                  <span className="absolute left-0 -bottom-1 w-0 group-hover:w-full h-0.5 bg-primary transition-all duration-300 ease-out" />
                </span>
              </Link>
            ))}
            <Button
              asChild
              className="bg-primary text-white hover:bg-primary/90 w-full mt-2 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
              style={{
                animationDelay: `${navLinks.length * 50}ms`,
                animation: isOpen ? "slideInUp 0.3s ease-out forwards" : "none",
              }}
            >
              <Link href="/contact" onClick={() => setIsOpen(false)}>
                Contact
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  );
}