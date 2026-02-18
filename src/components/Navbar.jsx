import React, { useState, useEffect } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Home", link: "home" },
    { name: "About", link: "about" },
    { name: "Services", link: "services" },
    { name: "Projects", link: "projects" },
  ];

  return (
    <>
      {/* Navbar */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="text-xl sm:text-2xl font-bold tracking-tight"
          >
            <span className="text-purple-600">CondexaTech</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            <ul className="flex items-center gap-8 text-gray-700 font-medium">
              {menuItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={`#${item.link}`}
                    onClick={() => setActive(item.link)}
                    className={`relative transition duration-300 ${
                      active === item.link
                        ? "text-purple-600"
                        : "hover:text-purple-600"
                    }`}
                  >
                    {item.name}

                    {/* Animated underline */}
                    <span
                      className={`absolute left-0 -bottom-1 h-[2px] bg-purple-600 transition-all duration-300 ${
                        active === item.link ? "w-full" : "w-0"
                      }`}
                    ></span>
                  </a>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <a
              href="#contact"
              className="bg-purple-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-purple-700 transition duration-300 shadow-md"
            >
              Contact
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(true)} className="text-white">
              <HiOutlineMenu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[80%] max-w-xs bg-white shadow-2xl transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out z-50 md:hidden`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-6">
          <button onClick={() => setIsOpen(false)}>
            <HiOutlineX size={28} />
          </button>
        </div>

        {/* Menu Items */}
        <ul className="flex flex-col px-8 gap-8 text-lg font-medium text-gray-800">
          {menuItems.map((item, index) => (
            <li key={index}>
              <a
                href={`#${item.link}`}
                onClick={() => {
                  setActive(item.link);
                  setIsOpen(false);
                }}
                className={`transition duration-300 ${
                  active === item.link
                    ? "text-purple-600"
                    : "hover:text-purple-600"
                }`}
              >
                {item.name}
              </a>
            </li>
          ))}

          {/* CTA inside mobile */}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-6 bg-purple-600 text-white text-center py-3 rounded-full hover:bg-purple-700 transition"
          >
            Contact
          </a>
        </ul>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-99 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
