"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

const categories = [
  "All",
  "Landing Page",
  "Product Design",
  "Animation",
  "Glassmorphism",
  "Cards",
];

const projects = [
  {
    title: "Lirante — Food Delivery Solution",
    category: "Product Design",
    image: "/assets/c202a0001cca4aaf.png",
    description:
      "End-to-end mobile and web ordering experience designed for speed, clarity, and delightful micro-interactions.",
  },
  {
    title: "Lirante — Merchant Dashboard",
    category: "Landing Page",
    image: "/assets/c202a0001cca4aaf.png",
    description:
      "Real-time analytics and order management platform tailored for restaurant partners and delivery fleets.",
  },
];

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState("Landing Page");
  const [activeDot, setActiveDot] = useState(0);
  const [projectList, setProjectList] = useState(projects);

  useEffect(() => {
    fetch("/api/cms?table=projects")
      .then((res) => res.json())
      .then((json) => {
        if (Array.isArray(json.data) && json.data.length > 0) {
          const cmsProjects = json.data.map(
            (p: {
              title: string;
              category: string;
              image_url?: string;
              description?: string;
            }) => ({
              title: p.title,
              category: p.category,
              image: p.image_url || "/assets/c202a0001cca4aaf.png",
              description: p.description || "",
            })
          );
          setProjectList([...cmsProjects, ...projects]);
        }
      })
      .catch(() => {});
  }, []);

  const filtered =
    selectedCategory === "All"
      ? projectList
      : projectList.filter((p) => p.category === selectedCategory);

  return (
    <section id="project" className="w-full bg-white py-20 sm:py-24 lg:py-32">
      <div className="max-w-[1574px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-0">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-6 mb-10 lg:mb-12">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-semibold tracking-[-0.015em] text-[#344054] leading-[1.1]">
            Lets have a look at
            <br />
            my <span className="text-[#fd853a]">Portfolio</span>
          </h2>
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className="bg-[#fd853a] hover:bg-[#e8732a] text-white font-bold text-lg px-9 py-4 rounded-full transition-colors cursor-pointer whitespace-nowrap"
          >
            See All
          </button>
        </div>

        {/* Category Filter Pills (above project cards) */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 sm:px-8 py-3 sm:py-3.5 rounded-full text-base sm:text-lg font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#fd853a] text-white"
                    : "bg-[#f2f4f7] text-black hover:bg-[#e4e7ec]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 2-Column Project Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filtered.map((project, idx) => (
            <div
              key={project.title + idx}
              onMouseEnter={() => setActiveDot(idx)}
              className="group relative rounded-[28px] overflow-hidden bg-[#171717] aspect-[633/371] shadow-lg cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-between p-6 sm:p-8">
                <div className="flex justify-end">
                  <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[#fd853a] bg-black/40 group-hover:bg-[#fd853a] text-[#fd853a] group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-6 h-6" />
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#fffaf5] tracking-[-0.015em]">
                    {project.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Dots */}
        <div className="mt-10 flex items-center justify-center gap-3">
          {[0, 1, 2, 3].map((dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => setActiveDot(dot)}
              aria-label={`Portfolio slide ${dot + 1}`}
              className={`h-3.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeDot === dot
                  ? "w-12 bg-[#fd853a]"
                  : "w-3.5 bg-[#e4e7ec] hover:bg-[#fd853a]/50"
              }`}
            />
          ))}
        </div>

        {/* Featured Project Highlight */}
        <div className="mt-14 max-w-[780px] mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-4">
            <h3 className="text-2xl sm:text-4xl lg:text-[44px] font-bold text-[#344054] tracking-[-0.015em]">
              Lirante - Food Delivery Solution
            </h3>
            <a
              href="#contact"
              aria-label="Inquire about Lirante"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#fd853a] hover:bg-[#e8732a] text-white flex items-center justify-center shrink-0 transition-colors"
            >
              <ArrowUpRight className="w-6 h-6" />
            </a>
          </div>
          <p className="mt-4 text-[#344054] text-base sm:text-lg lg:text-[20px] leading-relaxed">
            A comprehensive food delivery ecosystem connecting hungry customers
            with local restaurants through a fast, intuitive mobile experience.
          </p>
        </div>
      </div>
    </section>
  );
}
