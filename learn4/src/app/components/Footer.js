import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";

export default function Footer() {
  return (
    <div className="container mx-auto px-4 mt-20 text-white py-5">
      <div className="hidden md:flex justify-between mb-10">
        <div className="">
          <img src="/images/Logo.png" alt="hydra" className="w-48 h-40" />
        </div>

        <div className="w-1 h-32 bg-gradient-to-b from-transparent via-[#C0B7E8] to-transparent mt-4 hidden md:flex"></div>

        <div className="uppercase text-sm flex-col space-y-4 hidden md:flex">
          <p>about</p>
          <p>services</p>
          <p>technologies</p>
          <p>how to</p>
          <p>join hydra</p>
        </div>

        <div className="w-1 h-32 bg-gradient-to-b from-transparent via-[#C0B7E8] to-transparent mt-4 hidden md:flex"></div>

        <div className="uppercase text-sm flex-col space-y-4 hidden md:flex">
          <p>F.A.Q</p>
          <p>sitemap</p>
          <p>conditions</p>
          <p>licenses</p>
        </div>

        <div className="w-1 h-32 bg-gradient-to-b from-transparent via-[#C0B7E8] to-transparent mt-4 hidden md:flex"></div>

        <div>
          <p>SOCIALIZE WITHE HYDRA</p>
          <div className="flex space-x-4 mt-4">
            <span className="bg-[#C0B7E8] text-[#433D60] rounded-full p-1">
              <FaFacebook />
            </span>
            <span className="bg-[#C0B7E8] text-[#433D60] rounded-full p-1">
              <FaTwitter />
            </span>
            <span className="bg-[#C0B7E8] text-[#433D60] rounded-full p-1">
              <FaLinkedinIn />
            </span>
            <span className="bg-[#C0B7E8] text-[#433D60] rounded-full p-1">
              <FaYoutube />
            </span>
            <span className="bg-[#C0B7E8] text-[#433D60] rounded-full p-1">
              <FaInstagram />
            </span>
            <span className="bg-[#C0B7E8] text-[#433D60] rounded-full p-1">
              <FaPinterest />
            </span>
          </div>
          <div className="bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] uppercase w-full md:w-52 text-center py-3 mt-7 md:text-[10px] text-black rounded-full hover:opacity-80 transition">
            build your world
          </div>
        </div>
      </div>

      <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#C0B7E8] to-transparent mt-4 hidden md:flex"></div>

      <div className="hidden md:flex justify-center text-sm mt-3">
        <p>
          2023 © HYDRA LANDING PAGE - BY ZINE. E. FALOUTI - ALL RIGHTS RESERVED{" "}
        </p>
      </div>

      <div className="md:hidden flex flex-col justify-center items-center text-center">
        <div className="mb-5">
          <img src="/images/Logo.png" alt="hydra" className="w-64 h-64" />
        </div>

        <div>
          <p>SOCIALIZE WITHE HYDRA</p>

          <div className="flex space-x-4 mt-4">
            <span className="bg-[#C0B7E8] text-[#433D60] rounded-full p-1">
              <FaFacebook />
            </span>
            <span className="bg-[#C0B7E8] text-[#433D60] rounded-full p-1">
              <FaTwitter />
            </span>
            <span className="bg-[#C0B7E8] text-[#433D60] rounded-full p-1">
              <FaLinkedinIn />
            </span>
            <span className="bg-[#C0B7E8] text-[#433D60] rounded-full p-1">
              <FaYoutube />
            </span>
            <span className="bg-[#C0B7E8] text-[#433D60] rounded-full p-1">
              <FaInstagram />
            </span>
            <span className="bg-[#C0B7E8] text-[#433D60] rounded-full p-1">
              <FaPinterest />
            </span>
          </div>

          <div className="bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] uppercase w-full text-center py-3 mt-7 text-black rounded-full hover:opacity-80 transition">
            build your world
          </div>
        </div>

        <div className="w-[70%] h-[2px] bg-gradient-to-r from-transparent via-[#C0B7E8] to-transparent mt-4"></div>

      <div className="text-sm mt-3">
        <p>
          2023 © HYDRA LANDING PAGE <br /> BY ZINE. E. FALOUTI <br /> ALL RIGHTS RESERVED{" "}
        </p>
      </div>
      </div>
    </div>
  );
}
