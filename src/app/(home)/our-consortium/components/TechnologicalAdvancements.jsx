import React from "react";

const quickLinks = [
  "Home",
  "About Us",
  "Our Projects",
  "Contact Us",
  "Privacy Policy",
];

const Technological_Advancements_Image = [
  {
    image: "/img/sykli.webp",
    number: "01",
    heading: "SYKLI",
    para: "SYKLI Environmental College builds a sustainable future by educating professionals for the workplace and enhancing organisational performance",
    button: "Learn More",
  },
  {
    image: "/img/ekogrio.webp",
    number: "02",
    heading: "EKOGRID",
    para: "EKOGRID Oy develops and provides technologies for soil, groundwater and sediment remediation under the EKOGRID™ Technology brand name.",
    button: "Learn More",
  },
  {
    image: "/img/ajeevi.webp",
    number: "03",
    heading: "AJEEVI",
    para: "With its core mantra of “Building a Sustainable Future”, Ajeevi technologies enables cities to be sustainable using IoT and ICT-based solutions.",
    button: "Learn More",
  },
];

const TechnologicalAdvancements = () => {
  return (
    <section className="bg-black text-white overflow-x-hidden">
      
      {/* Top Content */}
      <div className="max-w-5xl mx-auto px-4 pt-20 text-center space-y-4">
        <h2 className="text-xl md:text-2xl font-bold">
          Software Innovation Consortium for Technological Advancements
        </h2>

        <p className="text-base md:text-lg text-gray-300">
          Inventix Technologies collaborates with technology leaders to create a
          consortium focused on impactful innovation through shared knowledge,
          skills, and resources.
        </p>

        <ul className="flex flex-wrap justify-center gap-2 text-sm">
          <li className="font-bold">Quick Links:</li>
          {quickLinks.map((link, index) => (
            <li key={index} className="text-gray-300">
              {link}
            </li>
          ))}
        </ul>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {Technological_Advancements_Image.map((item, index) => (
          <div key={index} className="bg-blue-900 shadow-lg">
            
            {/* Image */}
            <img
              src={item.image}
              alt={item.heading}
              className="w-full h-48 object-cover"
            />

            {/* Content */}
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center font-bold">
                  {item.number}
                </div>
                <h4 className="text-xl font-bold">{item.heading}</h4>
              </div>

              <p className="text-sm text-gray-200 leading-relaxed">
                {item.para}
              </p>

              <button className="block mx-auto bg-blue-600 hover:bg-blue-700 transition px-6 py-2 rounded-lg font-semibold">
                {item.button}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechnologicalAdvancements;
