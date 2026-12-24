import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { workData } from "../assets/assets";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
const PER_PAGE = 3;

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? "100%" : "-100%" }),
  center: { x: 0 },
  exit: (dir) => ({ x: dir > 0 ? "-100%" : "100%" }),
};

const Work = () => {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  const totalPages = Math.ceil(workData.length / PER_PAGE);
  const isLast = page === totalPages - 1;
  const visibleWork = workData.slice(
    page * PER_PAGE,
    page * PER_PAGE + PER_PAGE,
  );

  const handleClick = () => {
    if (isLast) {
      setDirection(-1);
      setPage(0);
    } else {
      setDirection(1);
      setPage(page + 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="experience"
      className="py-20 bg-dark-100"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          Work
          <span className="text-purple">Experience</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          My profisional journey so far
        </p>

        <div className="max-w-3xl mx-auto overflow-hidden px-4 py-2 grid">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={page}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.7, ease: [1, 1, 0, -0] }}
              style={{ gridArea: "1 / 1" }}
              className="space-y-12 min-w-0"
            >
              {visibleWork.map((data, index) => (
                <div
                  key={index}
                  className="relative pl-12 before:content-[''] before:absolute before:left-0 before:top-0 before:w-0.5 before:h-full before:bg-purple cursor-pointer hover:translate-y-2 transition-all duration-300"
                >
                  {/* Time Line*/}
                  <div className="absolute left-px -translate-x-1/2 top-0 w-6 h-6 rounded-full bg-purple text-center"></div>

                  {/* Box */}
                  <div className="bg-dark-300 rounded-2xl p-6 min-h-[10rem]">
                    <div className="flex flex-wrap justify-between items-start gap-3 mb-2">
                      {" "}
                      <h3 className="text-base md:text-base font-semibold md:whitespace-nowrap">
                        {data.role}
                      </h3>
                      <span className="shrink-0 whitespace-nowrap px-3 py-1 bg-purple/20 text-purple rounded-full text-xs md:text-sm">
                        {data.duration}
                      </span>
                    </div>
                    <p className="text-gray-400">{data.company}</p>
                    <p className="text-gray-300">{data.description}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <div className="text-center mt-12">
            <button
              onClick={handleClick}
              className="inline-flex items-center px-6 py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300 cursor-pointer"
            >
              {isLast && <FaArrowLeft className="mr-2" />}
              <span>
                {isLast ? "Back to Recent Experience" : "View More Experience"}
              </span>
              {!isLast && <FaArrowRight className="ml-2" />}
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Work;
