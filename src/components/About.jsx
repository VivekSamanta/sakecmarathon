import React, { useState } from "react";
import Section from "./Section";

const images = [
  "/src/assets/gallery/highlight1.png",
  "/src/assets/gallery/highlight2.png",
  "/src/assets/gallery/highlight3.png",
  "/src/assets/gallery/highlight4.png",
];

const About = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + images.length) % images.length);

  return (
    <Section className="overflow-hidden bg-5 rounded-3xl" id="aboutus">
      <div className="w-full py-10 px-15 max-sm:px-10">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-20">
          {/* Text Content (Now Before the Carousel) */}
          <div className="flex flex-col justify-center text-center md:text-left">
            <p className="text-1 font-bold font-code uppercase text-[2rem] leading-normal md:text-[2rem] max-sm:text-[1.5rem]">
              event overview
            </p>
            <h1 className="font-semibold font-poppins text-[2.5rem] leading-[3.25rem] md:text-[2.75rem] md:leading-[3.75rem] lg:text-[3.25rem] lg:leading-[4.0625rem] xl:text-[3.75rem] xl:leading-[4.5rem] py-2">
              Sakec Marathon 2025
            </h1>
            <p className="text-n-5 font-poppins text-md leading-normal">
              Join us for the annual SAKEC Marathon! Whether you're an
              experienced runner or a beginner, this event is designed to
              challenge and inspire you. Race through the scenic route, feel the
              adrenaline, and be part of a vibrant running community.
            </p>
          </div>

          {/* Marathon Image Carousel (Now After the Text) */}
          <div className="flex justify-center">
            <div id="controls-carousel" className="relative w-full">
              <div className="relative h-56 rounded-lg md:h-96">
                <img
                  src={images[current]}
                  className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 border border-1 rounded-2xl"
                  alt="marathon-carousel"
                />
              </div>
              {/* Carousel Controls */}
              <button
                type="button"
                className="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
                onClick={prevSlide}
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
                  <svg
                    className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 6 10"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 1 1 5l4 4"
                    />
                  </svg>
                  <span className="sr-only">Previous</span>
                </span>
              </button>
              <button
                type="button"
                className="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none"
                onClick={nextSlide}
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
                  <svg
                    className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 6 10"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m1 9 4-4-4-4"
                    />
                  </svg>
                  <span className="sr-only">Next</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
