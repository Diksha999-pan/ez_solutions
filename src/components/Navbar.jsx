import React, { useState } from "react";
import { Link } from "react-scroll";
import { Menu, X } from "lucide-react";
import navVector from "../assets/Vector.png";
import logo from "../assets/image.png";  

function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { id: "services", label: "Services" },
    { id: "theirstories", label: "Their Stories" },
    { id: "ourstory", label: "Our Story" },
    { id: "varnan", label: "Varnan" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-transparent backdrop-blur-md border-b border-[#e7d9d4] shadow-sm z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        {/* ---------- Left: Logo ---------- */}
      <div className="flex items-center select-none">
  <img
    src={logo}
    alt="Varnan Films Logo"
    className="w-[100px] md:w-[150px] object-contain cursor-pointer"
  />
</div>


        {/* ---------- Right: Desktop Menu ---------- */}
        <nav className="hidden md:flex items-center gap-8 font-inter text-[15px] text-[#2d2d2d]">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.id}
              smooth={true}
              duration={700}
              offset={-80}
              spy={true}
              activeClass="text-[#e85a4f] font-medium"
              className="cursor-pointer hover:text-[#e85a4f] transition duration-200"
            >
              {item.label}
            </Link>
          ))}

          {/* Let’s Talk Button */}
          <button className="ml-4 px-5 py-2 bg-[#e85a4f] text-white rounded-xl font-medium hover:bg-[#b43d33] transition duration-300 flex items-center gap-2">
            Let’s Talk
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8l-9 9-9-9"
              />
            </svg>
          </button>

          {/* ✅ Decorative Vector Icon */}
          <img
            src={navVector}
            alt="Vector Icon"
            className="w-6 h-6 ml-3 opacity-90 hover:opacity-100 transition-transform duration-300 transform hover:scale-110"
          />
        </nav>

        {/* ---------- Mobile Menu Toggle ---------- */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#2d2d2d]"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* ---------- Mobile Dropdown Menu ---------- */}
      {open && (
        <div className="md:hidden border-t border-[#e7d9d4] py-4 px-6 flex flex-col gap-3 text-[#2d2d2d] font-inter text-sm bg-white/80 backdrop-blur-md">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.id}
              smooth={true}
              duration={700}
              offset={-80}
              onClick={() => setOpen(false)}
              className="cursor-pointer hover:text-[#e85a4f]"
            >
              {item.label}
            </Link>
          ))}

          <button
            onClick={() => setOpen(false)}
            className="mt-3 text-center px-4 py-2 bg-[#e85a4f] text-white rounded-md hover:bg-[#b43d33] transition"
          >
            Let’s Talk
          </button>
        </div>
      )}
    </header>
  );
}

export default Navbar;
