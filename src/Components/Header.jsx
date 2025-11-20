import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import slider1 from "../assets/banner/banner1.png";
import slider2 from "../assets/banner/banner2.png";
import slider3 from "../assets/banner/banner3.png";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const Header = () => {
  return (
    <div className="w-full p-4 md:p-10">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        className=""
      >
        <SwiperSlide className="relative">
          <img src={slider1} alt="Banner 1" className="w-full h-auto" />
          <div className="absolute bottom-8 left-8 md:bottom-16 md:left-16 flex gap-4">
            <button className="bg-[#c4e538] text-black px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-[#b5d632] transition-colors">
              Track Your Parcel
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                →
              </span>
            </button>
            <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Be A Rider
            </button>
          </div>
        </SwiperSlide>
        <SwiperSlide className="relative">
          <img src={slider2} alt="Banner 2" className="w-full h-auto" />
          <div className="absolute bottom-8 left-8 md:bottom-16 md:left-16 flex gap-4">
            <button className="bg-[#c4e538] text-black px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-[#b5d632] transition-colors">
              Track Your Parcel
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                →
              </span>
            </button>
            <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Be A Rider
            </button>
          </div>
        </SwiperSlide>
        <SwiperSlide className="relative">
          <img src={slider3} alt="Banner 3" className="w-full h-auto" />
          <div className="absolute bottom-8 left-8 md:bottom-16 md:left-16 flex gap-4">
            <button className="bg-[#c4e538] text-black px-6 py-3 rounded-full font-semibold flex items-center gap-2 hover:bg-[#b5d632] transition-colors">
              Track Your Parcel
              <span className="bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                →
              </span>
            </button>
            <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Be A Rider
            </button>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};
export default Header;
