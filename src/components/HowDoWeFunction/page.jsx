import Image from "next/image";
import React from "react";

const HowDoWeFunction_data = [
  {
    id: 1,
    imgSrc: "/Project_req.webp",
    title: "ALIGNING IT WITH PROJECT REQUIREMENTS",
    description:
      "Inventix excels in aligning IT with project requirements. We begin with comprehensive analysis, design tailored solutions, follow agile development practices, and conduct rigorous testing to ensure precision, reliability, and project success. ",
  },
  {
    id: 2,
    imgSrc: "/Data_Drivin.webp",
    title: "DATA-DRIVEN APPROACH",
    description:
      "At Inventix, we operate on a data-driven approach, leveraging advanced analytics, AI, and comprehensive data insights to make informed decisions, optimize processes, and drive business growth with precision. ",
  },
  {
    id: 3,
    imgSrc: "/Development.webp",
    title: "REDUCING DEVELOPMENT HEADACHE",
    description:
      "At Inventix, we streamline development by employing agile methodologies, efficient project management, and a collaborative approach. Our expertise minimizes complexities, ensuring a headache-free development process for your projects. ",
  },
];

function HowDoWeFunction() {
  return (
    <div className="bg-black text-white px-4 py-16 md:p-20">
      <h2 className="text-3xl md:text-4xl text-center font-bold">
        How Do We Function
      </h2>

      <div className="how-we-function-container flex flex-col lg:flex-row justify-center items-center p-4 md:p-10 w-full gap-8">
        {HowDoWeFunction_data.map((item) => (
          <div
            key={item.id}
            className="hover:bg-white hover:text-black h-auto lg:h-80 p-4 hover:border-4 hover:border-gray-500 transition duration-300 ease-in-out how-we-function-item w-full sm:w-[420px]"
          >
            <div className="flex justify-center items-center gap-4 text-sm font-semibold w-full mb-4">
              <Image
                src={item.imgSrc}
                alt={item.title}
                width={70}
                height={60}
              />
              <h3 className="text-center">{item.title}</h3>
            </div>

            <p className="text-gray-500 text-sm leading-relaxed text-center lg:text-left">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HowDoWeFunction;
