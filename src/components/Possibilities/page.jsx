import Image from "next/image";
import React from "react";

const Possibilities_data = [
  {
    id: 1,
    imgSrc: "/AIML.webp",
    title: "AI AND ML",
  },
  {
    id: 2,
    imgSrc: "/CYBERSECURITY.webp",
    title: "CYBERSECURITY",
  },
  {
    id: 3,
    imgSrc: "/iOT.webp",
    title: "IOT",
  },
  {
    id: 4,
    imgSrc: "/SAAS.webp",
    title: "SAAS",
  },
];

function Possibilities() {
  return (
    <div className="bg-[url('/possibilities_bg.png')] bg-cover bg-center min-h-screen px-4 py-16 flex flex-col justify-center text-center gap-10 text-white">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold m-4">
          Endless Possibilities with Inventix
        </h1>
        <p className="max-w-3xl mx-auto text-sm md:text-base">
          At Inventix, we are dedicated to staying at the forefront of
          technology. Our commitment to constant innovation ensures your
          business is always equipped for tomorrows challenges.
        </p>
      </div>

      <div className="possibilities-container flex flex-col sm:flex-row flex-wrap justify-center items-center text-center gap-6 md:gap-10 p-4 md:p-10">
        {Possibilities_data.map((item) => (
          <div
            key={item.id}
            className="possibilities-item border border-gray-300 p-6 md:p-10 rounded-lg w-full sm:w-[220px] flex flex-col justify-center items-center gap-4"
          >
            <Image
              src={item.imgSrc}
              alt={item.title}
              width={40}
              height={40}
            />
            <h3 className="text-xl md:text-2xl font-bold">
              {item.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Possibilities;
