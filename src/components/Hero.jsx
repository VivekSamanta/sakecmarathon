import { banner } from "../assets";
import Section from "./Section";
import { BottomLine, Gradient } from "./design/Hero";
import { useRef } from "react";

const Hero = () => {
  const parallaxRef = useRef(null);

  return (
    <Section
      className="pt-[8rem] -mt-[5.25rem]"
      crosses
      crossesOffset="lg:translate-y-[0rem]"
      id="hero"
    >
      <div className="container relative" ref={parallaxRef}>
        <div className="relative max-w-[40rem] mx-auto md:max-w-5xl">
          <div className="relative z-1 p-0.5 rounded-2xl bg-conic-gradient">
            <div className="relative bg-n-8 rounded-[1rem]">
              <div className="aspect-[2560/1440] rounded-b-[0.9rem] overflow-hidden md:aspect-[2560/1440] lg:aspect-[2560/1440]">
                <img
                  src={banner}
                  className="w-full scale-[1] md:scale-[1] rounded-2xl"
                  width={1024}
                  height={490}
                  alt="AI"
                />
              </div>
            </div>
            <Gradient />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Hero;
