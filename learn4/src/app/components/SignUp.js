import React from "react";

export default function SignUp() {
  return (
    <div className="container mx-auto px-4 mt-10 text-white">
      <div className="bg-[radial-gradient(circle,_#433D60_0%,_#211E2E_100%)] flex-col items-center justify-center rounded-3xl p-5 hidden md:flex">
        <p className="font-bold text-3xl">JOIN HYDRA</p>
        <div className="w-64 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent mt-4"></div>
        <p className="font-thin text-2xl mt-4">Let's Build Your VR Exprience</p>
        <div className="mt-8 flex flex-col justify-center items-center">
          <div className="space-x-5">
            <input
              type="text"
              placeholder="First Name"
              className="bg-transparent border-2 border-white rounded-full py-3 px-5 pr-48 outline-none"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="bg-transparent border-2 border-white rounded-full py-3 px-5 pr-48 outline-none"
            />
          </div>
          <div className="space-x-5 mt-5">
            <input
              type="email"
              placeholder="Email"
              className="bg-transparent border-2 border-white rounded-full py-3 px-5 pr-48 outline-none"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="bg-transparent border-2 border-white rounded-full py-3 px-5 pr-48 outline-none"
            />
          </div>
          <div className="mt-5">
            <input
              type="text"
              placeholder="Subject"
              className="bg-transparent border-2 border-white rounded-full py-3 px-5 w-[827px] outline-none"
            />
          </div>
          <div className="space-x-5 mt-5">
            <textarea
              rows={5}
              placeholder="Tell Us Something..."
              className="bg-transparent border-2 border-white py-3 px-5 rounded-3xl w-[827px] outline-none"
            ></textarea>
          </div>
          <button
            type="submit"
            className="mt-5 bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] uppercase w-full md:w-40 text-center py-2 md:text-[10px] text-black rounded-full hover:opacity-80 transition"
          >
            send to hydra
          </button>
        </div>
      </div>

      {/* <div className="flex flex-col md:hidden"> */}
        <div className="bg-[radial-gradient(circle,_#433D60_0%,_#211E2E_100%)] flex flex-col justify-center items-center md:hidden rounded-3xl p-5 py-12">
          <p className="font-bold text-3xl">JOIN HYDRA</p>
          <div className="w-64 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent mt-4"></div>
          <p className="font-thin text-2xl mt-4">
            Let's Build Your VR Exprience
          </p>
          <div className="mt-8 flex flex-col justify-center items-center space-y-4">
              <input
                type="text"
                placeholder="First Name"
                className="bg-transparent border-2 border-white rounded-full py-3 px-5 w-[135%] outline-none"
              />
            <input
                type="text"
                placeholder="Last Name"
                className="bg-transparent border-2 border-white rounded-full py-3 px-5 w-[135%] outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                className="bg-transparent border-2 border-white rounded-full py-3 px-5 w-[135%] outline-none"
              />
              <input
                type="text"
                placeholder="Phone Number"
                className="bg-transparent border-2 border-white rounded-full py-3 px-5 w-[135%] outline-none"
              />
              <input
                type="text"
                placeholder="Subject"
                className="bg-transparent border-2 border-white rounded-full py-3 px-5 w-[135%] outline-none"
              />
              <textarea
                rows={5}
                placeholder="Tell Us Something..."
                className="bg-transparent border-2 border-white py-3 px-5 rounded-3xl w-[135%] outline-none"
              ></textarea>

            <button
              type="submit"
              className="mt-5 bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] uppercase w-full md:w-40 text-center py-2 md:text-[10px] text-black rounded-full hover:opacity-80 transition"
            >
              send to hydra
            </button>
          </div>
        </div>
      {/* </div> */}
    </div>
  );
}
