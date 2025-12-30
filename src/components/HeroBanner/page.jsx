'use client';
import Image from "next/image";

export default function HeroBanner() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      <Image
        src="/HeroBanner.png"
        alt="Software Innovation Hero Banner"
        fill
        className="object-cover object-center"
        priority
      />
    </section>
  );
}
