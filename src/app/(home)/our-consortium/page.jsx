// import HeroBanner from "@/components/HeroBanner/HeroBanner";
import Image from "next/image";
import React from "react";
import HeroBanner from "./components/HeroBanner";
import WhoWeAre from "./components/WhoWeAre";
import TechnologicalAdvancements from "./components/TechnologicalAdvancements";
// import JointProjects from "./components/ProjectsSection";
import ProjectsSection from "./components/ProjectsSection";
import Testimonials from "./components/Testimonials";
import JointInitiatives from "./components/JointInitiatives";



const page = () => {
  return (
    <>
      <HeroBanner/>
      <WhoWeAre/>
      <TechnologicalAdvancements/>
      <ProjectsSection/>
      <Testimonials/>
      <JointInitiatives/>
    </>
  );
};

export default page;
