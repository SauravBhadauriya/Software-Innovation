import Image from "next/image";
import React from "react";

const PRODUCT_IDEAS_DATA = [
  {
    id: 1,
    imgSrc: "/Creative_thinking.webp",
    title: "Conceptualization and Creative thinking",
    description:
      "Elevate your projects with Inventix. Our experts excel in conceptualization and creative thinking, turning innovative ideas into tangible solutions for a brighter tomorrow.",
  },
  {
    id: 2,
    imgSrc: "/DevOpsItSuppost.webp",
    title: "DevOps and IT Support",
    description:
      "Your DevOps partner for streamlined development and seamless IT support. From CI/CD automation to 24/7 assistance, we empower your tech journey for success.",
  },
  {
    id: 3,
    imgSrc: "/Prototyping.webp",
    title: "High-fidelity design and Prototyping",
    description:
      "Elevate your digital vision with our High-Fidelity Design and Prototyping services. Bring your ideas to life with pixel-perfect precision and interactive prototypes for seamless user experiences.",
  },
  {
    id: 4,
    imgSrc: "/SolutionFramework.webp",
    title: "Infrastructure design and Solution framework",
    description:
      "Elevating possibilities with pioneering infrastructure design and cutting-edge solution frameworks.",
  },
  {
    id: 5,
    imgSrc: "/ProgramingLogic.webp",
    title: "Programming logic and Solution deployment",
    description:
      "Elevate your software projects with our expertise in programming logic and seamless solution deployment.",
  },
  {
    id: 6,
    imgSrc: "/QualityVerification.webp",
    title: "Quality Verification and validation",
    description:
      "Your trusted partner for comprehensive quality verification and validation solutions.",
  },
];

function ProductIdeas() {
  return (
    <section className="py-10">
      <h1 className="text-2xl md:text-4xl font-bold text-center">
        Product/Ideas Implementation Specialist
      </h1>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 m-8 p-10">
        {PRODUCT_IDEAS_DATA.map((item) => (
          <article
            key={item.id}
            className="flex gap-4 rounded-xl bg-white/5 p-4 hover:bg-white transition-colors hover:opacity-90"
          >
            <div className="shrink-0">
              <Image
                src={item.imgSrc}
                alt={item.title}
                width={60}
                height={50}
                className="object-contain"
              />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-1">
                {item.title}
              </h3>
              <p className="text-sm text-gray-700 leading-7">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProductIdeas;
