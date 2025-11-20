import React from "react";

export default function About() {
  return (
    <div className="container mx-auto px-4 mt-10 text-white">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start">
        <div className="uppercase text-[30px] flex flex-col items-center md:items-start">
          <p className="font-bold">introduction</p>
          <div className="flex">
            <p className="font-thin -mt-1">to hydra vr</p>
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

      <div className="flex flex-col space-y-9 md:flex-row justify-between items-center md:items-start mt-10">
        <img src="/images/about.png" alt="about" className="md:w-[33%] w-[90%]" />

        <div>
          <div className="uppercase text-[30px] hidden md:block">
            <p className="font-bold">about</p>
            <p className="font-thin -mt-2">hydra vr</p>
          </div>

          <div className="mt-5 leading-relaxed text-sm">
            Eget mi proin sed libero enim sed faucibus turpis. Nisl rhoncus
            mattis rhoncus
            <br className="hidden md:block" /> urna neque viverra justo. Vivamus at augue eget arcu dictum.
            Ultrices gravida
            <br className="hidden md:block" /> dictum fusce ut placerat orci. Aenean et tortor at risus
            viverra adipiscing at in.
            <br className="hidden md:block" /> Mattis aliquam faucibus purus in massa. Est placerat in
            egestas erat imperdiet
            <br className="hidden md:block" /> sed. Consequat semper viverra nam libero justo laoreet sit
            amet. Aliquam
            <br className="hidden md:block" />
            etiam erat velit scelerisque in dictum non consectetur a. Laoreet
            sit amet
            <br className="hidden md:block" /> cursus sit amet. Vel eros donec ac odio tempor orci dapibus.
            Sem nulla pha
            <br className="hidden md:block" /> retra diam sit amet nisl suscipit adipiscing bibendum. Leo a
            diam sollicitudi
            <br className="hidden md:block" /> n tempor.
          </div>

          <div className="mt-5 bg-gradient-to-l from-[#C0B7E8] to-[#8176AF] uppercase w-full md:w-40 text-center py-2 md:text-[10px] text-black rounded-full hover:opacity-80 transition">let's get in touch</div>
        </div>
      </div>
    </div>
  );
}
