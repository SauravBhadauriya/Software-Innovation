import Expertise from "@/components/Expertise/page";
import HeroBanner from "@/components/HeroBanner/page";
import HowDoWeFunction from "@/components/HowDoWeFunction/page";
import Possibilities from "@/components/Possibilities/page";
import ProductIdeas from "@/components/Product_Ideas/page";
import Image from "next/image";

export default function Home() {
  return (
    <>
    {/* Hero section under navbar */}
        <HeroBanner />
        <Expertise />
        <HowDoWeFunction />
        <Possibilities />
        <ProductIdeas />
        

    </>
  );
}
