import React, { useEffect, useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { IoIosArrowRoundForward, IoIosArrowRoundBack } from "react-icons/io";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Review = () => {
  const [reviews, setReviews] = useState([]);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    fetch("/data/reviews.json")
      .then((res) => res.json())
      .then((data) => {
        console.log("Loaded Reviews:", data);
        setReviews(data);
      });
  }, []);

  return (
    <div className="py-20 bg-[#EAECED]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What our customers are sayings
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm">
            Enhance posture, mobility, and well-being effortlessly with Posture
            Pro. Achieve proper alignment, reduce pain, and strengthen your body
            with ease!
          </p>
        </div>
        <div className="relative mb-12 px-8">
          <Swiper
            modules={[Navigation, Pagination]}
            slidesPerView={3}
            spaceBetween={20}
            centeredSlides={true}
            loop={true}
            pagination={{
              clickable: true,
              el: ".custom-pagination",
              bulletClass: "swiper-pagination-bullet",
              bulletActiveClass: "swiper-pagination-bullet-active",
            }}
            onInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }}
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 20 },
            }}
          >
            {reviews.map((item) => (
              <SwiperSlide key={item.id}>
                {({ isActive }) => (
                  <div
                    className={`bg-white p-8 rounded-[28px] border border-gray-200 h-full shadow-sm transition-all duration-300 ${
                      isActive
                        ? "opacity-100 scale-100"
                        : "opacity-40 blur-[2px]"
                    }`}
                  >
                    {/* Quote Icon */}
                    <div className="mb-6">
                      <svg
                        className="w-12 h-12 text-gray-300"
                        fill="currentColor"
                        viewBox="0 0 32 32"
                      >
                        <path d="M10 8c-3.866 0-7 3.134-7 7 0 3.866 3.134 7 7 7h2v-6H8c0-2.757 2.243-5 5-5V8zm12 0c-3.866 0-7 3.134-7 7 0 3.866 3.134 7 7 7h2v-6h-4c0-2.757 2.243-5 5-5V8z" />
                      </svg>
                    </div>

                    <p className="text-gray-700 mb-10 text-base leading-relaxed">
                      {item.review}
                    </p>

                    <div className="border-t border-dashed border-gray-300 mb-5"></div>

                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                        {item.user_photoURL ? (
                          <img
                            src={item.user_photoURL}
                            alt={item.userName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-teal-600 flex items-center justify-center text-white font-semibold">
                            {item.userName?.charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-base">
                          {item.userName}
                        </h4>
                        <p className="text-gray-500 text-sm">
                          {item.delivery_email?.split("@")[0] || "Customer"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              ref={prevRef}
              className="w-14 h-14 flex items-center justify-center rounded-full border-2 border-gray-300 bg-white hover:bg-gray-50 transition-all text-2xl text-gray-700"
            >
              <IoIosArrowRoundBack />
            </button>

            <div className="custom-pagination flex gap-2"></div>

            <button
              ref={nextRef}
              className="w-14 h-14 flex items-center justify-center rounded-full border-2 border-transparent bg-[#CAEB66] hover:bg-[#b8d959] transition-all text-2xl text-gray-900"
            >
              <IoIosArrowRoundForward />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Review;
