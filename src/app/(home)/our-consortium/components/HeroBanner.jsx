import Image from "next/image";
import React from "react";

const HeroBanner = () => {
  return (
    <main className="flex flex-col lg:flex-row justify-center items-center bg-sky-500 min-h-[60vh] px-4 lg:px-16 overflow-x-hidden">
      {/* Text Section */}
      <div className="w-full max-w-xl text-white flex flex-col gap-4 text-center lg:text-left mb-8 lg:mb-0">
        <h2 className="text-2xl sm:text-3xl font-bold">
          Software Innovation Consortium & Strategic Partners
        </h2>
        <p className="text-lg sm:text-xl font-semibold">
          Driving Sustainable Solutions Through Global Expertise
        </p>
      </div>

      {/* Image Section */}
      <div className="w-full max-w-2xl flex justify-center">
        <Image
          src="/consoritum_HeroBanner.webp"
          alt="Career Banner"
          width={820}
          height={300}
          className="w-full h-auto"
        />
      </div>
    </main>
  );
};

export default HeroBanner;
