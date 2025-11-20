"use client";

import React, { useRef } from "react";
import { GoArrowRight } from "react-icons/go";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const steps = [
  { id: "01", title: "3D Conception & Design" },
  { id: "02", title: "Interaction Design" },
  { id: "03", title: "VR World User Testing" },
  { id: "04", title: "Hydra VR Deploy" },
];

export default function Build() {
  const swiperRef = useRef(null);

  return (
    <div className="container mx-auto px-4 mt-10 text-white">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start">
        <div className="uppercase text-[30px] flex flex-col items-center md:items-start">
          <p className="font-bold">how we build</p>
          <div className="flex">
            <p className="font-thin -mt-1">with hydra vr?</p>
            <img
              src="/images/arrow.png"
              alt="arrow"
              className="-mt-7 ml-5 hidden md:block"
            />
          </div>
        </div>
        <div className="text-sm hidden md:block">
          Vitae sapien pellentesque habitant morbi tristique senectus et
          netuset. Feugiat
          <br />
          nibh sed pulvinar proin gravida hendrerit lectus. Mi sit amet mauris
          commodo
          <br />
          quis imperdiet massa tincidunt nunc. Viverra aliquet eget sit amet
          tellus. Ornare
          <br />
          lectus sit amet est placerat in. Lectus magna fringilla urna porttitor
          rhoncus vitae.
        </div>
      </div>

      {/* Desktop View */}
      <div className="mt-10 hidden md:flex justify-between">
        {steps.map((step, index) => (
          <div key={index}>
            <div className="relative mb-5">
              <div className="bg-[#0d0d0d34] w-[230px] h-[230px] rounded-full"></div>

              <div className="absolute top-[50%] left-[10px] md:left-[12px] transform -translate-y-1/2 bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] rounded-full w-[207px] h-[207px] font-bold text-[80px] text-black flex items-center justify-center">
                {step.id}
              </div>
            </div>

            <div className="flex gap-5 font-semibold text-xl">
              <GoArrowRight size={30} className="text-[#C0B7E8]" />
              <p>{step.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Layout: Swiper Carousel */}
      <div className="relative md:hidden text-white mt-10">
        <img
          className="absolute left-0 top-[80%] transform -translate-y-1/2 w-10 z-10"
          src="/images/navi.png"
        />
        <button
          className="absolute left-1 top-[80%] transform -translate-y-1/2 bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] text-[#433D60] rounded-full z-10"
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <IoIosArrowBack size={30} />
        </button>

        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          modules={[Navigation]}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {steps.map((step, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center text-center p-9">
                <div className="relative mb-5">
                  <div className="bg-[#0d0d0d34] w-48 h-48 rounded-full"></div>

                  <div className="absolute top-[50%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] rounded-full w-40 h-40 font-bold text-5xl text-black flex items-center justify-center">
                    {step.id}
                  </div>
                </div>
                <p className="text-3xl font-bold">{step.title}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <img
          className="absolute -right-2 top-[80%] transform -translate-y-1/2 w-10 z-10"
          src="/images/navi.png"
        />
        <button
          className="absolute -right-1 top-[80%] transform -translate-y-1/2 bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] text-[#433D60] rounded-full z-10"
          onClick={() => swiperRef.current?.slideNext()}
        >
          <IoIosArrowForward size={30} />
        </button>
      </div>
    </div>
  );
}
