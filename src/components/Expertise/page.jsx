import Image from "next/image";
import React from "react";

const Expertise_data = [
  {
    id: 1,
    imgSrc: "/Artificial_Intelligence.webp",
    title: "Artificial Intelligence",
    description:
      "We leverage AI to empower businesses with predictive analytics, natural language processing, and automation, enhancing efficiency and decision-making.",
  },
  {
    id: 2,
    imgSrc: "/IOT_Integration.webp",
    title: "IoT Integration",
    description:
      "We link devices, unlocking data-driven insights, allowing businesses to leverage IoT potential for enhanced operations and superior customer experiences.",
  },
  {
    id: 3,
    imgSrc: "/Blockchain_Solutions.webp",
    title: "Blockchain Solutions",
    description:
      "Our expertise in blockchain ensures secure, transparent, and decentralized systems, driving trust and innovation across various industries.",
  },
];

const extraExpertise = [
  {
    id: 4,
    imgsrc: "/Vision_Virtuosity.webp",
    title: "Your Vision, Our Virtuosity",
    description:
      "At Inventix, we transform your ideas into reality. Our commitment to innovation, expertise in cutting-edge technologies, and dedication to precision ensure that your projects thrive. Discover the synergy of your vision and our virtuosity, creating a future where possibilities know no bounds.",
  },
];

function Expertise() {
  return (
    <div className="flex flex-col justify-center items-center w-full px-4">
      <div className="py-20 w-full max-w-7xl text-center">
        <h1 className="text-3xl md:text-4xl font-bold">
          Our Area of Expertise
        </h1>

        <div className="expertise-container flex flex-col lg:flex-row justify-center items-center gap-10 pt-10">
          {Expertise_data.map((item) => (
            <div
              key={item.id}
              className="w-full sm:w-96 flex flex-col justify-center items-center"
            >
              <Image
                src={item.imgSrc}
                alt={item.title}
                width={400}
                height={300}
                className="w-full h-auto"
              />
              <div className="bg-sky-400 w-full -translate-y-10 h-auto p-4">
                <h3 className="text-xl md:text-2xl font-semibold">
                  {item.title}
                </h3>
                <p className="text-sm md:text-[18px]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-100 flex flex-col lg:flex-row justify-center items-center gap-8 mt-16 p-6">
          <Image
            src={extraExpertise[0].imgsrc}
            alt={extraExpertise[0].title}
            width={500}
            height={400}
            className="w-full max-w-md h-auto"
          />
          <div className="text-left w-full lg:w-[580px]">
            <h3 className="text-xl md:text-2xl font-bold">
              {extraExpertise[0].title}
            </h3>
            <p className="text-gray-400 leading-relaxed mt-3">
              {extraExpertise[0].description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Expertise;
