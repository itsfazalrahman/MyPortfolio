import React, { useState, useEffect } from "react";
import { FaXmark, FaBars, FaSun, FaMoon } from "react-icons/fa6";
const Navebar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [light, setLight] = useState(
    () => localStorage.getItem("theme") === "light",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    localStorage.setItem("theme", light ? "light" : "dark");
  }, [light]);

  return (
    <nav className="fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <a href="#" className="text-3xl font-bold text-white">
            Fazal
            <span className="text-purple">Rahman</span>
            <div className="w-4 h-4 bg-purple rounded-full"></div>
          </a>
        </div>
        <div className="hidden md:flex space-x-8">
          <a
            href="#home"
            className="text-white font-medium transition duration-300 hover:text-purple group relative"
          >
            <span>Home</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#about"
            className="text-white font-medium transition duration-300 hover:text-purple group relative"
          >
            <span>About</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#skills"
            className="text-white font-medium transition duration-300 hover:text-purple group relative"
          >
            <span>Skills</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#projects"
            className="text-white font-medium transition duration-300 hover:text-purple group relative"
          >
            <span>Projects</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full">
              {" "}
            </span>
          </a>

          <a
            href="#experience"
            className="text-white font-medium transition duration-300 hover:text-purple group relative"
          >
            <span>Experience</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full">
              {" "}
            </span>
          </a>

          <a
            href="#contact"
            className="text-white font-medium transition duration-300 hover:text-purple group relative"
          >
            <span>Contact</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full">
              {" "}
            </span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setLight(!light)}
          aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
          className="ml-auto mr-4 md:ml-6 md:mr-0 text-xl cursor-pointer hover:text-purple"
        >
          {light ? <FaMoon /> : <FaSun />}
        </button>

        <div className="md:hidden">
          {showMenu ? (
            <FaXmark
              onClick={() => setShowMenu(!showMenu)}
              className="text-2xl cursor-pointer"
            />
          ) : (
            <FaBars
              onClick={() => setShowMenu(!showMenu)}
              className="text-2xl text-white cursor-pointer"
            />
          )}
        </div>
      </div>

      {/* Mobile Menu */}

      {showMenu && (
        <div className="md:hidden mt-4 bg-dark-300 h-screen rounded-lg p-4 flex flex-col items-center space-y-4 text-center justify-center">
          <a
            onClick={() => setShowMenu(false)}
            href="#home"
            className="text-white font-medium transition duration-300 hover:text-purple"
          >
            Home
          </a>

          <a
            onClick={() => setShowMenu(false)}
            href="#about"
            className="text-white font-medium transition duration-300 hover:text-purple"
          >
            About
          </a>

          <a
            onClick={() => setShowMenu(false)}
            href="#skills"
            className="text-white font-medium transition duration-300 hover:text-purple"
          >
            Skills
          </a>

          <a
            onClick={() => setShowMenu(false)}
            href="#projects"
            className="text-white font-medium transition duration-300 hover:text-purple"
          >
            Projects
          </a>

          <a
            onClick={() => setShowMenu(false)}
            href="#experience"
            className="text-white font-medium transition duration-300 hover:text-purple"
          >
            Experience
          </a>

          <a
            onClick={() => setShowMenu(false)}
            href="#contact"
            className="text-white font-medium transition duration-300 hover:text-purple"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navebar;
