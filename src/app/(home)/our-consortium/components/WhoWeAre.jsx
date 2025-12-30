import Image from "next/image";
import React from "react";

const WhoWeAre_Data = [
  {
    Main_Heading: "Who We Are ...",
    HeadingOne: "Introduction to Inventix Consortium",
    ParaOne:
      "Inventix Consortium is a forward-thinking alliance that drives sustainable development through cutting-edge, environmentally responsible solutions. With a mission to create a lasting positive impact on communities and the planet, the consortium leverages innovation to address critical environmental challenges.",
    HeadingTwo: "The scope of its work spans diverse sectors, including:",
    listItem: [
      {
        heading: "Environmental Technology:",
        description:
          "Developing advanced systems and tools to mitigate environmental degradation and promote eco-friendly practices.",
      },
      {
        heading: "Sustainable Urban Development:",
        description:
          "Designing and implementing strategies for greener, smarter cities that balance growth with ecological preservation.",
      },
      {
        heading: "Waste Management:",
        description:
          "Providing comprehensive solutions for efficient waste handling, recycling, and resource recovery to minimize environmental footprints.",
      },
    ],
    paragraph:
      "Inventix Consortium is committed to fostering a future where technology and sustainability converge to enhance quality of life while preserving the planet for generations to come.",
  },
];

const WhoWeAre = () => {
  const data = WhoWeAre_Data[0];
  return (
    <section className="flex flex-col lg:flex-row justify-center items-start lg:items-center bg-black text-white border-b-2 border-gray-500 py-8 px-4 lg:px-20 gap-8">
      {/* Text Section */}
      <div className="flex-1 flex flex-col gap-6">
        <h1 className="text-3xl lg:text-4xl font-bold text-blue-600">
          {data.Main_Heading}
        </h1>

        <div className="flex flex-col gap-4">
          <h2 className="font-bold text-lg lg:text-xl">{data.HeadingOne}</h2>
          <p className="text-sm lg:text-base">{data.ParaOne}</p>
        </div>

        <div>
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-300 mb-4 lg:mb-6">
            {data.HeadingTwo}
          </h3>
          <ul className="pl-4 lg:pl-6 flex flex-col gap-3">
            {data.listItem.map((item, index) => (
              <li key={index} className="text-sm lg:text-base leading-relaxed">
                <div className="flex items-start gap-2 lg:gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1">
                    <span className="font-bold text-gray-100 mr-1 lg:mr-2">
                      {item.heading}
                    </span>
                    <span className="text-gray-300">{item.description}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm lg:text-base">{data.paragraph}</p>
        </div>
      </div>

      {/* Image Section */}
      <div className="flex-1 flex justify-center lg:justify-end">
        <Image
          src="/Who_We_Are....webp"
          width={800}
          height={1000}
          className="w-full max-w-md lg:max-w-lg h-auto object-cover rounded-lg"
          alt="Who We Are"
        />
      </div>
    </section>
  );
};

export default WhoWeAre;
