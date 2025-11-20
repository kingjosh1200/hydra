import React from "react";
import { GoArrowRight } from "react-icons/go";

const HeroHeader = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center container mx-auto px-4 mt-5 text-white text-center md:text-start font-bold">
      <div className="">
        <p className="text-[30px] md:text-[35px]">
          <span className="bg-gradient-to-r from-[#C0B7E8] to-[#8176AF] bg-clip-text text-transparent">
            Dive
          </span>{" "}
          Into The Depths
        </p>
        <p className="text-[30px] md:text-[35px] -mt-4">
          Of{" "}
          <span className="bg-gradient-to-r from-[#C0B7E8] to-[#8176AF] bg-clip-text text-transparent">
            Virtual Reality
          </span>
        </p>
        <p className="hidden md:block mt-10 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do{" "}
          <br className="hidden md:block" />
          eiusmod tempor incididunt ut labore et dolore nisl tincidunt eget.{" "}
          <br className="hidden md:block" />
          Lectus mauris eros in vitae .
        </p>

        <div className="flex items-center space-x-3 mt-10">
          <div className="bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] uppercase w-full md:w-52 text-center py-2 md:text-[10px] text-black rounded-full hover:opacity-80 transition">
            build your world
          </div>
          <GoArrowRight size={35} className="text-[#C0B7E8] hidden md:block" />
        </div>
      </div>

      <div className="relative mt-8 left-[18px] md:left-0">
        <img src="/images/drop.png" alt="Visual Reality" className="w-[90%] md:w-[100%]" />

        <img
          src="/images/VR.png"
          alt="Visual Reality"
          className="absolute top-[51%] left-[19px] md:left-[13px] transform -translate-y-1/2 w-[82%] md:w-[95%]"
        />
      </div>
    </div>
  );
};

export default HeroHeader;
