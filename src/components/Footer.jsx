import React from "react";
import Section from "./Section";
import { socials } from "../constants";
import logo1 from "../assets/logo1.png";

const Footer = () => {
  return (
    <Section
      crosses
      className="!px-0 !py-10 max-lg:border-t max-lg:border-t-n-1/50 rounded-md"
    >
      <div className="container flex sm:justify-between justify-center items-center gap-10 max-sm:flex-col">
        <div className="flex items-center justify-center gap-5">
          <a href="/">
            <img src={logo1} width={70} height={40} alt="Sakec Marathon" />
          </a>
          <p className="text-sm text-n-4 lg:block font-poppins">
            © {new Date().getFullYear()}. All rights reserved.
          </p>
        </div>
        <ul className="flex gap-5 flex-wrap">
          {socials.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              className="flex items-center justify-center w-10 h-10 bg-n-7 rounded-full transition-colors hover:bg-n-6"
            >
              <img src={item.iconUrl} width={16} height={16} alt={item.title} />
            </a>
          ))}
          <a
            href="https://www.instagram.com/sakec.marathon/?hl=en"
            className="flex justify-center text-center items-center lg:hidden"
          >
            <p className="text-sm text-n-4 font-poppins">sakec.marathon</p>
          </a>
        </ul>
      </div>
    </Section>
  );
};

export default Footer;
