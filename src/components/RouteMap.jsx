import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Section from "./Section";
import Heading from "./Heading";

const images = [
  {
    src: "/src/assets/roadmap/2.5KM.png",
    title: "2.5 KM",
  },
  {
    src: "/src/assets/roadmap/5KM.png",
    title: "5 KM",
  },
  {
    src: "/src/assets/roadmap/10KM.png",
    title: "10 KM",
  },
];

const RouteMap = () => {
  const [open, setOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  return (
    <Section id="routemap">
      <div className="container pt-11">
        <Heading className="text-center" title="Route Maps" />
        <div className="popup-gallery text-center flex justify-center">
          {/* Thumbnails */}
          <div className="grid grid-cols-3 gap-6 p-4 max-lg:grid-cols-1 max-lg:w-[70%] max-md:w-fit">
            {images.map((image, index) => (
              <div key={index} className="group">
                <button
                  onClick={() => {
                    setCurrentImage(index);
                    setOpen(true);
                  }}
                  className="block cursor-pointer"
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-[97%] rounded-md object-cover group-hover:scale-110 transition-all duration-300"
                  />
                </button>
              </div>
            ))}
          </div>

          {/* Lightbox with Smooth Zoom on Scroll */}
          <Lightbox
            open={open}
            close={() => setOpen(false)}
            index={currentImage}
            slides={images}
            plugins={[Zoom]}
            zoom={{
              maxZoomPixelRatio: 2, // Allows more zoom-in
              scrollToZoom: true, // Enables zoom on scroll
              smooth: true, // Enables smooth zoom effect
              wheelZoomDistanceFactor: 250, // Adjusts how smooth the zoom feels
            }}
          />
        </div>
      </div>
    </Section>
  );
};

export default RouteMap;
