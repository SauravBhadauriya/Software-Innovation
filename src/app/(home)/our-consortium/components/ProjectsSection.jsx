import React from "react";

const ProjectsData = [
  {
    title: "Smart Waste Management Initiative",
    image: "/img/project1.webp",
    objective:
      "Revolutionize urban waste systems with intelligent technology, education, and sustainable practices.",
    methodology: [
      {
        company: "Inventix",
        desc: "Introduced IoT-enabled waste bins and real-time analytics for efficient collection and reduced costs.",
      },
      {
        company: "Sykli.fi",
        desc: "Developed training programs on effective waste segregation for municipal staff and residents",
      },
      {
        company: "Ekogrid.fi",
        desc: "Implemented eco-friendly soil remediation at landfill sites using electrokinetic technology.",
      },
    ],
    results: [
      "30% improvement in collection efficiency",
      "40% increase in recycling rates in pilot cities.",
    ],
  },
  {
    title: "Sustainable Urban Redevelopment Project",
    image: "/img/project2.webp",
    objective:
      "Transform neglected urban areas into green, vibrant, and eco-efficient communities.",
    methodology: [
      {
        company: "Inventix",
        desc: "Designed sustainable urban layouts integrating green spaces and renewable energy sources.",
      },
      {
        company: "Sykli.fi",
        desc: "Delivered workshops on eco-friendly construction techniques for local builders and policymakers.",
      },
      {
        company: "Ekogrid.fi",
        desc: "Deployed water purification systems to mitigate flood risks in redeveloped areas.",
      },
    ],
    results: [
      "Created energy-efficient housing for 5,000+ residents.",
      "Reduced carbon emissions by 25%.",
      "Increased green cover and urban biodiversity.",
    ],
  },
  {
    title: "Industrial Site Restoration & Circular Economy Model",
    image: "/img/project3.webp",
    Objective:
      "Restore polluted industrial areas while creating sustainable business ecosystems.",
    methodology: [
      {
        company: "Inventix",
        desc: "Crafted circular economy frameworks to maximize resource recovery.",
      },
      {
        compnay: "Sykli.fi:",
        desc: "Trained industries on waste-to-resource innovations for sustained economic viability.",
      },
      {
        company: "Ekogrid.fi:",
        desc: "Applied in-situ remediation technologies for contaminated soils and groundwater.",
      },
    ],
    results: [
      "Rehabilitated 120 hectares of industrial land.",
      "Diverted 80% of waste materials from landfills.",
      "Created eco-friendly economic opportunities for the local population.",
    ],
  },
];


const ProjectsSection = () => {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      {/* Header */}
      <div className="px-4 sm:px-10 pt-10 flex flex-col gap-4 pb-6">
        <div>
          <h2 className="text-3xl text-sky-500 font-bold">
            Joint Projects & Initiatives
          </h2>
          <p className="font-semibold">Impactful Projects</p>
        </div>
        <p className="font-semibold">
          Notable Collaborative Projects by Inventix, Sykli.fi, and Ekogrid.fi
        </p>
      </div>

      {ProjectsData.map((project, index) => {
        const isEven = index % 2 === 1;

        return (
          <div
            key={index}
            className="flex flex-col lg:flex-row items-center gap-8 px-4 sm:px-10 py-10 border-b border-gray-700"
          >
            {isEven ? (
              <>
                {/* Content */}
                <div className="w-full lg:w-1/2 flex flex-col gap-4">
                  <h2 className="font-bold text-xl">{project.title}</h2>

                  <p>
                    <span className="font-bold">Objective:</span>{" "}
                    {project.objective}
                  </p>

                  <div>
                    <h3 className="font-bold">Methodology:</h3>
                    <ul className="space-y-1">
                      {project.methodology.map((item, i) => (
                        <li key={i}>
                          <span className="font-semibold">
                            {item.company}:
                          </span>{" "}
                          {item.desc}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold">Results:</h3>
                    <ul className="list-disc list-inside space-y-1">
                      {project.results.map((result, i) => (
                        <li key={i}>{result}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Image */}
                <div className="w-full lg:w-1/2 flex justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full max-w-md h-auto rounded-lg"
                  />
                </div>
              </>
            ) : (
              <>
                {/* Image */}
                <div className="w-full lg:w-1/2 flex justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full max-w-md h-auto rounded-lg"
                  />
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 flex flex-col gap-4">
                  <h2 className="font-bold text-xl">{project.title}</h2>

                  <p>
                    <span className="font-bold">Objective:</span>{" "}
                    {project.objective}
                  </p>

                  <div>
                    <h3 className="font-bold">Methodology:</h3>
                    <ul className="space-y-1">
                      {project.methodology.map((item, i) => (
                        <li key={i}>
                          <span className="font-semibold">
                            {item.company}:
                          </span>{" "}
                          {item.desc}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-bold">Results:</h3>
                    <ul className="list-disc list-inside space-y-1">
                      {project.results.map((result, i) => (
                        <li key={i}>{result}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ProjectsSection;
