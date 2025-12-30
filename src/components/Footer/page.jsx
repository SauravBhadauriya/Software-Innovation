'use client';
import React from "react";

const footerData = {
  services: [
    "Digital Transformation",
    "eGov Consultancy",
    "Cloud Engineering",
    "Software Development",
    "Product Implementations with R&D",
    "CRM with 360 Degree Connect",
    "Modern Technologies",
  ],
  verticals: [
    "Government",
    "Social Sectors and Green Initiatives",
    "Telecom",
    "Energy and Utility",
    "Travel and Hospitality",
    "Healthcare",
    "Banking and Finance",
  ],
  technologies: [
    "AI & ML",
    "Blockchain",
    "IoT",
    "DevOps",
    "Cloud Native",
  ],
  about: [
    "Company Overview",
    "Whitepapers",
    "Solution Briefs",
    "Blog Posts",
    "Webinars",
    "Podcasts",
    "Case Studies",
  ],
};

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-10 px-4 w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        {Object.entries(footerData).map(([section, items]) => (
          <div key={section} className="min-w-0">
            <h3 className="text-lg font-bold mb-4 capitalize break-words">
              {section}
            </h3>
            <ul className="space-y-2">
              {items.map((item, index) => (
                <li key={index} className="text-sm break-words">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-700 pt-4">
        <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-2 text-center max-w-7xl mx-auto px-2">
          <h1 className="font-semibold break-words">
            Software Innovation
          </h1>
          <p className="text-sm break-words">
            © 2025 Inventix Technologies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
