import { useLocation, useNavigate } from "react-router-dom";
import { disablePageScroll, enablePageScroll } from "scroll-lock";
import logo from "../assets/logo.png";
import { navigation } from "../constants";
import Button from "../components/Button";
import MenuSvg from "../assets/svg/MenuSvg";
import { HamburgerMenu } from "./design/Header";
import { useState } from "react";

const Header = () => {
  const pathname = useLocation();
  const navigate = useNavigate();
  const [openNavigation, setOpenNavigation] = useState(false);

  const toggleNavigation = () => {
    if (openNavigation) {
      setOpenNavigation(false);
      enablePageScroll();
    } else {
      setOpenNavigation(true);
      disablePageScroll();
    }
  };

  const handleClick = () => {
    if (!openNavigation) return;
    enablePageScroll();
    setOpenNavigation(false);
  };

  const handleNavigation = (url) => {
    if (url.startsWith("#")) {
      if (pathname.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          document.getElementById(url.substring(1))?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        document.getElementById(url.substring(1))?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(url);
    }
    handleClick();
  };

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 border-b border-n-6 lg:bg-n-8/90 lg:backdrop-blur-sm ${
        openNavigation ? "bg-n-8" : "bg-n-8/90 backdrop-blur-sm"
      }`}
    >
      <div className="flex items-center px-5 lg:px-7-5 xl:px-10">
        <a
          className="block w-[5rem] sm:w-[6rem] lg:w-[8rem] xl:mr-8"
          href="/"
        >
          <img src={logo} width={100} height={40} alt="Sakec Marathon" />
        </a>

        <nav
          className={`${
            openNavigation ? "flex" : "hidden"
          } fixed top-[5rem] left-0 right-0 bottom-0 bg-n-8 lg:static lg:flex lg:mx-auto lg:bg-transparent`}
        >
          <div className="relative z-20 flex flex-col items-center justify-center m-auto lg:flex-row">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.url)}
                className={`block relative font-code text-2xl uppercase text-n-1 transition-colors hover:text-1 ${
                  item.onlyMobile ? "lg:hidden" : ""
                } px-6 py-6 md:py-8 lg:-mr-0-25 lg:text-sm lg:font-semibold ${
                  item.url === pathname.hash
                    ? "z-10 lg:text-1"
                    : "lg:text-n-1/50"
                } lg:leading-5 lg:hover:text-n-1 xl:px-12 `}
                {...(item.onlyMobile
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {item.title}
              </button>
            ))}
          </div>
          <HamburgerMenu />
        </nav>
        <a
          href="https://www.townscript.com/e/sakec-marathon-2025-223303"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button className="max-lg:hidden m lg:flex">Register</Button>
        </a>
        <Button
          className="ml-auto lg:hidden"
          px="px-3"
          onClick={toggleNavigation}
        >
          <MenuSvg openNavigation={openNavigation} />
        </Button>
      </div>
    </div>
  );
};

export default Header;
