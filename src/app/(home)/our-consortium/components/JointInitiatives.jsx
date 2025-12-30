import React from "react";

const JointInitiatives_Data = [
  {
    title: "Case Study 1: Smart Waste Management Initiative",
    object: "Enhance waste collection efficiency and recycling rates.",
    problem:
      "Inefficient waste management leading to high operational costs and low recycling rates.",
    approach: [
      "IoT-enabled waste bins for real-time tracking (Inventix).",
      "Community training on waste segregation (Sykli.fi).",
      "Soil remediation at landfill sites (Ekogrid.fi).",
    ],
    results: [
      "30% cost savings in waste collection.",
      "40% increase in recycling rates.",
    ],
  },
  {
    title: "Case Study 2: Sustainable Urban Redevelopment Project",
    object: "Redevelop urban spaces with a focus on sustainability.",
    problem: "Degraded urban infrastructure and lack of green spaces.",
    approach: [
      "Green urban planning and energy-efficient designs (Inventix).",
      "Workshops on eco-friendly construction (Sykli.fi).",
      "Flood prevention systems using innovative technologies (Ekogrid.fi).",
    ],
    results: [
      "Reduced carbon emissions by 25%.",
      "Housing for 5,000 residents with increased urban green cover.",
    ],
  },
];

const QuickLinks = [
  "Home",
  "About Us",
  "Our Projects",
  "Contact Us",
  "Privacy Policy",
];

const JointInitiatives = () => {
  return (
    <div className="w-full bg-blue-900 py-12 overflow-x-hidden">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-white px-4">
          Case Studies of Joint Initiatives
        </h1>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 sm:px-8">
        {JointInitiatives_Data.map((cs, index) => (
          <div key={index} className="text-white">
            <h2 className="text-xl font-bold text-center mb-6">
              {cs.title}
            </h2>

            <div className="space-y-4">
              {/* Object */}
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="bg-orange-300 font-bold p-3 sm:w-1/4 text-sm text-black">
                  Object:
                </div>
                <div className="bg-orange-300 p-3 sm:w-3/4 text-sm text-black">
                  {cs.object}
                </div>
              </div>

              {/* Problem */}
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="bg-white font-bold p-3 sm:w-1/4 text-sm text-black">
                  Problem:
                </div>
                <div className="bg-white p-3 sm:w-3/4 text-sm text-black">
                  {cs.problem}
                </div>
              </div>

              {/* Approach */}
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="bg-white font-bold p-3 sm:w-1/4 text-sm text-black">
                  Approach:
                </div>
                <div className="bg-white p-3 sm:w-3/4 text-sm text-black">
                  <ul className="list-disc pl-5 space-y-1">
                    {cs.approach.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Result */}
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="bg-white font-bold p-3 sm:w-1/4 text-sm text-black">
                  Result:
                </div>
                <div className="bg-white p-3 sm:w-3/4 text-sm text-black">
                  <ul className="list-disc pl-5 space-y-1">
                    {cs.results.map((res, i) => (
                      <li key={i}>{res}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="mt-10">
        <ul className="flex flex-wrap justify-center gap-2 text-white text-sm px-4">
          <li className="font-bold text-lg mr-2">Quick Links:</li>
          {QuickLinks.map((item, index) => (
            <li key={index} className="font-semibold">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default JointInitiatives;
