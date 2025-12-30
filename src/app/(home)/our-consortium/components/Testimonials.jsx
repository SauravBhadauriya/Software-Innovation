import React from "react";

const Testimonials_data = [
  {
    para: "The IoT-enabled waste management system transformed how we collect and process waste. Real-time data has optimized our routes and significantly reduced operational costs.",
    author: "Anil Kumar,",
    identity: "Municipal Commissioner",
  },
  {
    para: "The redevelopment of our neighborhood has not only improved living conditions but also made us more conscious of sustainable practices. The inclusion of green spaces and clean energy is inspiring.",
    author: "Radhika Sharma,",
    identity: "Local Resident",
  },
  {
    para: "The circular economy model developed by Inventix and Sykli.fi has not only restored our industrial site but also turned waste into valuable resources, driving profitability in an eco-friendly way.",
    author: "Vikram Mehta,",
    identity: "CEO, Industrial Facility",
  },
];

const Testimonials = () => {
  return (
    <div className="w-full text-center flex flex-col gap-8 justify-center items-center bg-sky-600 p-10 text-white">
      <h1 className="text-4xl sm:text-5xl font-bold">Testimonials and Case Studies</h1>
      <h3 className="text-2xl sm:text-3xl">Success Stories</h3>

      <div className="flex flex-col sm:flex-row sm:flex-wrap w-full sm:justify-center gap-6 mt-6">
        {Testimonials_data.map((testimonial, index) => (
          <div
            key={index}
            className="text-xl bg-white text-black p-4 shadow-2xl rounded-2xl flex flex-col text-left opacity-95 w-full sm:w-80"
          >
            <p className="border-b-2 pb-2">{testimonial.para}</p>
            <div className="text-sky-500 mt-2">
              <h3>{testimonial.author}</h3>
              <h4>{testimonial.identity}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
