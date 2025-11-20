"use client";

import React, { useRef } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

export default function Techco() {
  const swiperRef = useRef(null);

  return (
    <div className="container mx-auto px-4 mt-20 text-white">
      <div className="uppercase bg-[url('/images/techco.png')] bg-cover bg-center h-56 rounded-[60px] md:rounded-full flex flex-col justify-center items-center text-center">
        <div className="md:mt-16">
          <p className="font-bold text-xl md:text-2xl">
            Technologies & hardware
          </p>
          <p className="font-thin text-lg md:text-xl">used by hydra vr.</p>
        </div>
        <div className="relative top-[23%] z-10 hidden md:block">
          <img src="/images/navi.png" alt="" />
          <span className="absolute bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] text-[#433D60] rounded-full p-2 left-2 top-1/2 transform -translate-y-1/2">
            <IoIosArrowDown size={30} />
          </span>
        </div>
      </div>

      <div className="justify-between hidden md:flex">
        <img
          src="/images/Tech1.png"
          alt="Unreal Engines"
          className="h-44 mt-12"
        />
        <img src="/images/Tech2.png" alt="Unity" />
        <img src="/images/Tech3.png" alt="Oculus" />
        <img src="/images/Tech4.png" alt="VIVE" />
      </div>

      {/* Mobile Layout: Carousel with Navigation Arrows */}
      <div className="relative md:hidden text-white">
        {/* Navigation Buttons */}
        <img
          className="absolute left-0 top-1/2 transform -translate-y-1/2 w-10 z-10"
          src="/images/navi.png"
        />
        <button
          className="absolute left-1 top-1/2 transform -translate-y-1/2 bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] text-[#433D60] rounded-full z-10"
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <IoIosArrowBack size={30} />
        </button>

        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          loop={true} // Enables infinite scrolling
          //   pagination={{ clickable: true }}
          modules={[Navigation]}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          <SwiperSlide>
            <div className="flex justify-center items-center">
              <img
                src="/images/Tech1.png"
                alt="Unreal Engines"
                className="h-44 mt-12"
              />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="flex justify-center items-center">
              <img src="/images/Tech2.png" alt="Unity" />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="flex justify-center items-center">
              <img src="/images/Tech3.png" alt="Oculus" />
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="flex justify-center items-center">
              <img src="/images/Tech4.png" alt="VIVE" />
            </div>
          </SwiperSlide>
        </Swiper>

        <img
          className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-10 z-10"
          src="/images/navi.png"
        />
        <button
          className="absolute -right-1 top-1/2 transform -translate-y-1/2 bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] text-[#433D60] rounded-full z-10"
          onClick={() => swiperRef.current?.slideNext()}
        >
          <IoIosArrowForward size={30} />
        </button>
      </div>
    </div>
  );
}
