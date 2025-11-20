"use client";

import React, { useRef } from "react";
import { IoLocationOutline } from "react-icons/io5";
import { FiPhoneCall } from "react-icons/fi";
import { MdOutlineMailOutline } from "react-icons/md";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

export default function Info() {
  const swiperRef = useRef(null);

  return (
    <div
      className="container px-6 py-6 mt-16 mx-auto rounded-full w-11/12 md:w-5xl bg-[radial-gradient(circle,_#3A3456_0%,_#211E2E_100%)]"
    >
      {/* Desktop Layout: All in a Row */}
      <div className="hidden md:flex justify-between items-center text-white p-5 gap-10">
        {/* 📍 Address */}
        <div className="flex items-center gap-4">
          <span className="text-[#C0B7E8]">
            <IoLocationOutline size={40} />
          </span>
          <div>
            <p className="font-bold">Pay Us a Visit</p>
            <p className="text-sm">
              Union St, Seattle, WA 98101, United States
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-10 w-[1px] bg-[#C0B7E8]"></div>

        {/* 📞 Phone */}
        <div className="flex items-center gap-4">
          <span className="text-[#C0B7E8]">
            <FiPhoneCall size={40} />
          </span>
          <div>
            <p className="font-bold">Give Us a Call</p>
            <p className="text-sm">(110) 1111-1010</p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-10 w-[1px] bg-[#C0B7E8]"></div>

        {/* 📩 Email */}
        <div className="flex items-center gap-4">
          <span className="text-[#C0B7E8]">
            <MdOutlineMailOutline size={40} />
          </span>
          <div>
            <p className="font-bold">Send Us a Message</p>
            <p className="text-sm">Contact@HydraVTech.com</p>
          </div>
        </div>
      </div>

      {/* Mobile Layout: Carousel with Navigation Arrows */}
      <div className="relative md:hidden text-white space-x-5">
        {/* Navigation Buttons */}
        <button
          className="absolute left-0 top-1/2 transform -translate-y-1/2 border-2 border-white text-[#C0B7E8] rounded-full z-10"
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <IoIosArrowBack size={24} />
        </button>

        <Swiper
          spaceBetween={20}
          slidesPerView={1}
        //   pagination={{ clickable: true }}
          modules={[Navigation]}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {/* 📍 Address Slide */}
          <SwiperSlide>
            <div className="flex items-center gap-2 p-4 rounded-xl">
              <span className="text-[#C0B7E8]">
                <IoLocationOutline size={80} />
              </span>
              <div>
                <p className="font-bold">Pay Us a Visit</p>
                <p className="text-sm">
                  Union St, Seattle, WA 98101, United States
                </p>
              </div>
            </div>
          </SwiperSlide>

          {/* 📞 Phone Slide */}
          <SwiperSlide>
            <div className="flex items-center gap-4 p-4 rounded-xl">
              <span className="text-[#C0B7E8]">
                <FiPhoneCall size={80} />
              </span>
              <div>
                <p className="font-bold">Give Us a Call</p>
                <p className="text-sm">(110) 1111-1010</p>
              </div>
            </div>
          </SwiperSlide>

          {/* 📩 Email Slide */}
          <SwiperSlide>
            <div className="flex items-center gap-4 p-4 rounded-xl">
              <span className="text-[#C0B7E8]">
                <MdOutlineMailOutline size={80} />
              </span>
              <div>
                <p className="font-bold">Send Us a Message</p>
                <p className="text-sm">Contact@HydraVTech.com</p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        <button
          className="absolute right-0 top-1/2 transform -translate-y-1/2 border-2 border-white text-[#C0B7E8] rounded-full z-10"
          onClick={() => swiperRef.current?.slideNext()}
        >
          <IoIosArrowForward size={24} />
        </button>
      </div>
    </div>
  );
}
