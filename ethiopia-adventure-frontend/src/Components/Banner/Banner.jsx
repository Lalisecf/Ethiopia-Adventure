import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { MoveRight, MapPin } from "lucide-react";
import { useRef, useEffect, useState } from "react";
import "./Banner.css";

const Banner = () => {
  const places = [
    {
      id: 1,
      title: "Lalibela Rock-Hewn Churches",
      subTitle: "A marvel of Ethiopian architecture",
      image: "/src/assets/Banner/lalibela.jpg",
    },
    {
      id: 2,
      title: "Axum Obelisks",
      subTitle: "Ancient Axumite civilization",
      image: "/src/assets/Banner/axum.jpg",
    },
    {
      id: 3,
      title: "Gondar Castles",
      subTitle: "Royal Enclosure of Gondar",
      image: "/src/assets/Banner/Gondar.jpg",
    },
    {
      id: 4,
      title: "harar jugol wall",
      subTitle: "The historic fortified city of Harar",
      image: "/src/assets/Banner/harar.jpg",
    },
  ];

  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    beforeChange: (current, next) => setCurrentSlide(next),
    appendDots: (dots) => <ul className="banner-dots">{dots}</ul>,
    customPaging: (i) => <div></div>,
  };

  return (
    <div className="lg:container">
      <div className="slider-container w-full h-full">
        <Slider ref={sliderRef} {...settings}>
          {places.map((place) => (
            <div key={place.id} className="banner_slide_item">
              {/* Banner text */}
              <div className="banner_text">
                <div className="banner-subtitle">
                  <MapPin size={18} className="mr-2" />
                  <span>{place.subTitle}</span>
                </div>
                <h3 className="banner-title">{place.title}</h3>
                <button className="banner-btn">
                  Explore Now <MoveRight size={18} />
                </button>
              </div>

              {/* Banner image */}
              <div className="banner_image w-full h-full flex items-center justify-end">
                <img src={place.image} alt={place.title} />
              </div>
            </div>
          ))}
        </Slider>
        
        {/* Slide indicator */}
        <div className="banner-indicator">
          {currentSlide + 1} / {places.length}
        </div>
      </div>
    </div>
  );
};

export default Banner;