import React from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

const Hero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      viewport={{ once: true }}
      id="home"
      className="min-h-screen pt-28 md:pt-20 pb-16 bg-gradient-to-r from-dark-100 via-dark-300 to-dark-100"
    >
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        {/* Left Side Content */}
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-7xl font-bold mb-4 text-white">
            Hi, I'm{" "}
            <span className="text-4xl md:text-7xl font-bold mb-4 text-purple">
              Fazal Rahman
            </span>
          </h1>
          <h2 className="text-xl md:text-3xl font-semibold mb-4 text-white typewriter">
            Software Engineer | Full Stack Developer
            <span className="animate-pulse"></span>
          </h2>
          <p className="text-gray-200 mb-8">
            I create stunning web experiences with modern technologies and
            innovative solutions.
          </p>

          <div className="flex space-x-4 mt-6">
            <a
              href="#projects"
              className="px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Side Content */}
        <div className="md:w-1/2 flex justify-center md:justify-end md:pr-16 mt-16">
          <div className="relative w-80 h-80 md:w-80 md:h-80">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple to-pink animate-pulse-slow opacity-70"></div>
            <motion.img
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
              className="relative rounded-full w-80 h-80 md:w-80 md:h-80 object-cover z-10"
              src={assets.profileImg}
              alt="Fazal Rahman"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;
