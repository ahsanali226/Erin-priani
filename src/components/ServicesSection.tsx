"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "UI/ UX Design",
    image: "/assets/2a3261b721bb65e4.png",
  },
  {
    title: "Web Design",
    image: "/assets/5c5350f20b45e5a2.png",
  },
  {
    title: "Landing Page",
    image: "/assets/ade4ce9cd34fc9a7.png",
  },
];

export default function ServicesSection() {
  const [activeDot, setActiveDot] = useState(0);

  return (
    <section
      id="service"
      className="relative w-full bg-gradient-to-br from-[#171717] via-[#2c1a10] to-[#171717] text-white py-20 sm:py-24 lg:py-28 rounded-[40px] lg:rounded-[56px] overflow-hidden"
    >
      {/* Warm Ambient Glow matching Figma */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[700px] h-[450px] bg-[#fd853a]/25 blur-[150px] rounded-full" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[600px] h-[350px] bg-[#fd853a]/20 blur-[140px] rounded-full" />

      <div className="relative z-10 max-w-[1574px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-0">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-medium tracking-[-0.015em] text-[#fcfcfd]">
            My <span className="text-[#fd853a]">Services</span>
          </h2>
          <p className="text-white/90 text-base sm:text-lg lg:text-[20px] leading-[1.45] max-w-[580px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus
            nunc, posuere in justo vulputate, bibendum sodales
          </p>
        </div>

        {/* 3-Column Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9">
          {services.map((service, idx) => (
            <div
              key={service.title}
              onMouseEnter={() => setActiveDot(idx)}
              className="group relative flex flex-col justify-between rounded-[38px] lg:rounded-[44px] bg-[#686868]/20 backdrop-blur-md border-2 border-white/40 hover:border-[#fd853a]/80 pt-7 sm:pt-9 px-0 pb-0 overflow-hidden transition-all duration-300"
            >
              {/* Card Title + Divider */}
              <div className="px-7 sm:px-9 pb-6 border-b-2 border-white/25">
                <h3 className="text-2xl sm:text-3xl lg:text-[32px] font-medium tracking-[-0.015em] text-white">
                  {service.title}
                </h3>
              </div>

              {/* Layered Preview Image + Bottom-Right Circular Arrow */}
              <div className="relative mt-6 px-5 sm:px-6 pb-5 sm:pb-6">
                <div className="relative rounded-[28px] overflow-hidden aspect-[4/3.6]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Bottom-Right Circular Arrow Button */}
                <a
                  href="#project"
                  aria-label={`View ${service.title} projects`}
                  className="absolute bottom-4 right-4 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#1d2939] group-hover:bg-[#fd853a] border-4 border-[#171717] flex items-center justify-center text-white transition-colors duration-300 shadow-xl"
                >
                  <ArrowUpRight className="w-7 h-7 sm:w-8 sm:h-8" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Dots */}
        <div className="mt-12 flex items-center justify-center gap-3">
          {services.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveDot(idx)}
              aria-label={`Select service ${idx + 1}`}
              className={`h-3.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeDot === idx
                  ? "w-12 bg-[#fd853a]"
                  : "w-3.5 bg-[#e4e7ec]/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
