"use client";

import { useState, useEffect } from "react";

const defaultExperiences = [
  {
    company: "Cognizant, Mumbai",
    period: "Sep 2016 - July 2020",
    role: "Experience Designer",
    description:
      "Designed enterprise web applications and design systems, collaborating with cross-functional engineering teams.",
    accent: true,
  },
  {
    company: "Sugee Pvt limited, Mumbai",
    period: "Sep 2020 - July 2023",
    role: "UI/UX Designer",
    description:
      "Led end-to-end product design for fintech and consumer mobile apps, improving user onboarding and retention.",
    accent: false,
  },
  {
    company: "Cinestox, Mumbai",
    period: "Sep 2023 - Present",
    role: "Lead UX Designer",
    description:
      "Spearheading product strategy, visual direction, and scalable design systems across web and mobile platforms.",
    accent: true,
  },
];

export default function ExperienceSection() {
  const [experiences, setExperiences] = useState(defaultExperiences);

  useEffect(() => {
    fetch("/api/cms?table=experiences")
      .then((res) => res.json())
      .then((json) => {
        if (Array.isArray(json.data) && json.data.length > 0) {
          const cmsItems = json.data.map(
            (exp: {
              company: string;
              period: string;
              role: string;
              description?: string;
              accent?: boolean;
            }) => ({
              company: exp.company,
              period: exp.period,
              role: exp.role,
              description: exp.description || "",
              accent: exp.accent ?? true,
            })
          );
          setExperiences([...defaultExperiences, ...cmsItems]);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section id="resume" className="w-full bg-[#fd853a] text-white py-20 sm:py-24 lg:py-32 rounded-[40px] lg:rounded-[50px]">
      <div className="max-w-[1574px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-0">
        <h2 className="text-center text-4xl sm:text-5xl lg:text-6xl xl:text-[74px] font-semibold tracking-[-0.015em] text-white mb-16 lg:mb-24">
          My <span className="text-[#171717]">Work Experience</span>
        </h2>

        <div className="space-y-12 lg:space-y-16">
          {experiences.map((exp, idx) => (
            <div
              key={exp.company}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start"
            >
              {/* Left: Company & Period */}
              <div className="md:col-span-5 md:text-right md:pr-8">
                <h3 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold text-white tracking-[-0.015em]">
                  {exp.company}
                </h3>
                <p className="mt-1.5 text-lg sm:text-xl text-white/80">
                  {exp.period}
                </p>
              </div>

              {/* Center: Timeline Node */}
              <div className="hidden md:flex md:col-span-2 flex-col items-center">
                <div className="w-11 h-11 rounded-full border-2 border-dashed border-white flex items-center justify-center bg-[#fd853a]">
                  <div
                    className={`w-6 h-6 rounded-full ${
                      exp.accent ? "bg-white" : "bg-[#1d2939]"
                    }`}
                  />
                </div>
                {idx < experiences.length - 1 && (
                  <div className="w-0.5 h-24 border-l-2 border-dashed border-white/60 mt-2" />
                )}
              </div>

              {/* Right: Role & Description */}
              <div className="md:col-span-5 md:pl-4">
                <h4 className="text-2xl sm:text-3xl lg:text-[36px] font-semibold text-white tracking-[-0.015em]">
                  {exp.role}
                </h4>
                <p className="mt-2 text-base sm:text-lg lg:text-[20px] text-white/85 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
