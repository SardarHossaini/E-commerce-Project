import React from "react";
import Sdata, { type Slide } from "./Sdata";
const slides: Slide[] = Sdata;
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SlideCard = () => {
  interface SliderSettings {
    dots: boolean;
    infinite: boolean;
    slidesToShow: number;
    slidesToScroll: number;
    autoplay: boolean;
    autoplaySpeed: number;
    pauseOnHover: boolean;
    fade: boolean;
    speed: number;
    appendDots: (dots: React.ReactNode) => React.ReactNode;
    customPaging: (i: number) => React.ReactNode;
  }

  const settings: SliderSettings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    fade: true,
    speed: 1000,
    appendDots: (dots: React.ReactNode): React.ReactNode => {
      return (
        <div className="absolute bottom-8 w-full">
          <ul className="flex justify-center space-x-2">{dots}</ul>
        </div>
      );
    },
    customPaging: (i: number) => {
      return (
        <div className="w-3 h-3 rounded-full bg-white bg-opacity-50 hover:bg-opacity-100 transition-all duration-300 cursor-pointer"></div>
      );
    },
  };

  return (
    <div className="relative overflow-hidden w-full">
      <Slider {...settings}>
        {slides.map((value) => (
          <div key={value.id} className="relative">
            {/* Background Image with Overlay */}
            <div
              className="relative min-h-[500px] md:min-h-[600px] flex items-center w-full"
              style={{
                background: `linear-gradient(135deg, rgba(233, 69, 96, 0.9) 0%, rgba(0, 0, 0, 0.7) 100%), url(${value.cover}) center/cover`,
              }}
            >
              <div className="w-full max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center w-full">
                  {/* Content Section - Takes 3 columns */}
                  <div className="lg:col-span-3 text-white space-y-6 animate-fade-in-up">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                      {value.title}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-2xl">
                      {value.desc}
                    </p>
                    <button className="bg-white text-[#e94560] px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                      Visit Collections
                    </button>
                  </div>

                  {/* Image Section - Takes 2 columns with proper spacing */}
                  <div className="lg:col-span-2 flex justify-center lg:justify-end animate-fade-in bg-transparent">
                    <div className="relative">
                      <img
                        src={value.cover}
                        alt={value.title}
                        className="rounded-2xl max-w-md w-full transform hover:scale-105 transition-transform duration-500"
                      />
                      {/* Decorative elements */}
                      <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
                      <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default SlideCard;
