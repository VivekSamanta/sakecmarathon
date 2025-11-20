import About from "../components/About";
import Gallery from "../components/Gallery";
import Hero from "../components/Hero";
import Pricing from "../components/Pricing";
import RouteMap from "../components/Routemap";
import Sponsors from "../components/Sponsors";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Pricing />
      <RouteMap />
      <Sponsors />
      {/* <Gallery /> */}
    </>
  );
};

export default Home;
