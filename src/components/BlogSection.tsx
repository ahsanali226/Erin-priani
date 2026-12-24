"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

const defaultPosts = [
  {
    title: "Design Unraveled: Behind the Scenes of UI/UX Magic",
    category: "UI/ UX Design",
    author: "Erin",
    date: "10 Nov, 2023",
    description: "",
    image: "/assets/c3e463f79de46dad.png",
  },
  {
    title: "Sugee: Loan Management System for Rural Sector.",
    category: "App Design",
    author: "Erin",
    date: "09 Oct, 2023",
    description: "",
    image: "/assets/94ad2a7744635164.png",
  },
  {
    title: "Cinetrade: Innovative way to invest in Digital Media",
    category: "App Design",
    author: "Erin",
    date: "13 Aug, 2023",
    description: "",
    image: "/assets/0958fc8d152a597c.png",
  },
];

export default function BlogSection() {
  const [posts, setPosts] = useState(defaultPosts);

  useEffect(() => {
    fetch("/api/cms?table=blog_posts")
      .then((res) => res.json())
      .then((json) => {
        if (Array.isArray(json.data) && json.data.length > 0) {
          const cmsPosts = json.data.map(
            (p: {
              title: string;
              category: string;
              author?: string;
              published_date?: string;
              description?: string;
              image_url?: string;
            }) => ({
              title: p.title,
              category: p.category,
              author: p.author || "Erin",
              date: p.published_date || "",
              description: p.description || "",
              image: p.image_url || "/assets/c3e463f79de46dad.png",
            })
          );
          setPosts([...cmsPosts, ...defaultPosts]);
        }
      })
      .catch(() => {});
  }, []);
  return (
    <section className="w-full bg-white py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1574px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-0">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 lg:mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-[48px] font-bold tracking-[-0.015em] text-[#344054] leading-[1.15]">
            From my
            <br />
            blog post
          </h2>
          <a
            href="#blog"
            className="self-start sm:self-auto bg-[#fd853a] hover:bg-[#e8732a] text-white font-bold text-lg px-9 py-4 rounded-full transition-colors whitespace-nowrap"
          >
            See All
          </a>
        </div>

        {/* 3-Column Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.title} className="group flex flex-col">
              <div className="relative rounded-[20px] overflow-hidden aspect-[416/432] bg-[#f2f4f7]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-4 right-4 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#1d2939] group-hover:bg-[#fd853a] text-white flex items-center justify-center transition-colors shadow-lg">
                  <ArrowUpRight className="w-7 h-7" />
                </span>
              </div>

              <div className="mt-6 flex flex-col items-start gap-4">
                <span className="px-5 py-2 rounded-full bg-[#f2f4f7] text-[#171717] text-sm sm:text-base font-normal">
                  {post.category}
                </span>

                <div className="flex items-center gap-6 text-[#344054] text-sm sm:text-base">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#fd853a]" />
                    {post.author}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#fd853a]" />
                    {post.date}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-[28px] font-medium text-[#344054] group-hover:text-[#fd853a] transition-colors leading-snug">
                  {post.title}
                </h3>
                {post.description && (
                  <p className="text-[#667085] text-sm sm:text-base leading-relaxed line-clamp-2">
                    {post.description}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
