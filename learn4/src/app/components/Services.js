"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const services = [
  { title: "simulation", image: "/images/ser1.png" },
  { title: "education", image: "/images/ser2.png" },
  { title: "self-care", image: "/images/ser3.png" },
  { title: "outdoor", image: "/images/ser4.png" },
];

export default function Services() {
  const swiperRef = useRef(null);

  return (
    <div className="container mx-auto px-4 mt-10 text-white">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start">
        <div className="uppercase text-[30px] flex flex-col items-center md:items-start">
          <p className="font-bold">why build</p>
          <div className="flex">
            <p className="font-thin -mt-1">with hydra</p>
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

      <div className="mt-10 gap-5 hidden md:flex">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-[radial-gradient(circle,_#433D60_0%,_#211E2E_100%)] p-5 py-7 rounded-3xl flex flex-col items-center"
          >
            <div className="relative mb-5">
              <img
                src="/images/serDrop.png"
                alt=""
                className="w-[90%] md:w-[100%]"
              />

              <img
                src={service.image}
                alt={service.title}
                className="absolute top-[50%] left-[10px] md:left-[12px] transform -translate-y-1/2 w-[82%] md:w-[90%]"
              />
            </div>

            <div className="font-bold uppercase">{service.title}</div>
            <div className="w-28 h-[1px] mt-2 bg-white bg-opacity-25"></div>

            <div className="mt-7">
              Vitae sapien pellentesque habitant morbi nunc. Viverra aliquet
              porttitor rhoncus libero justo laoreet sit amet vitae.
            </div>

            <div className="mt-5 bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] uppercase w-full md:w-28 text-center py-2 md:text-[10px] text-black rounded-full hover:opacity-80 transition">
              try it now
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Layout: Carousel with Navigation Arrows */}
      <div className="relative md:hidden text-white mt-10">
        {/* Navigation Buttons */}
        <img className="absolute left-0 top-1/2 transform -translate-y-1/2 w-10 z-10" src="/images/navi.png" />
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
          {services.map((service, index) => (
            <SwiperSlide key={index}>
              <div className="bg-[radial-gradient(circle,_#433D60_0%,_#211E2E_100%)] p-5 py-7 rounded-3xl flex flex-col items-center w-[95%] ms-[14px]">
                <div className="relative mb-5">
                  <img
                    src="/images/serDrop.png"
                    alt=""
                    className="w-[90%] md:w-[100%]"
                  />

                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute top-[50%] left-[10px] md:left-[12px] transform -translate-y-1/2 w-[82%] md:w-[90%]"
                  />
                </div>

                <div className="font-bold uppercase">{service.title}</div>
                <div className="w-28 h-[1px] mt-2 bg-white"></div>

                <div className="mt-7">
                  Vitae sapien pellentesque habitant morbi<br /> nunc. Viverra aliquet
                  porttitor rhoncus<br /> libero justo laoreet sit amet vitae.
                </div>

                <div className="mt-5 bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] uppercase w-full md:w-28 text-center py-2 md:text-[10px] text-black rounded-full hover:opacity-80 transition">
                  try it now
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>


        <img className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-10 z-10" src="/images/navi.png" />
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
