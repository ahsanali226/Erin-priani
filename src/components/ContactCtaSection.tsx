"use client";

import { useState, FormEvent } from "react";
import { Mail, Star, Award, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function ContactCtaSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, type: "contact" }),
      });
    } catch {
      // Fallback to UI confirmation
    }
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section id="contact" className="w-full bg-white py-20 sm:py-24 lg:py-28">
      <div className="max-w-[960px] mx-auto px-4 sm:px-8 text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.015em] text-[#344054] leading-[1.15]">
          Have an Awesome Project
          <br />
          Idea? <span className="text-[#fd853a]">Let&apos;s Discuss</span>
        </h2>

        {/* Email Pill Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 mx-auto max-w-[832px] flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-2.5 sm:p-3 rounded-3xl sm:rounded-full border border-[#e4e7ec] bg-white shadow-sm focus-within:border-[#fd853a] transition-colors"
        >
          <div className="flex items-center gap-4 flex-1 px-2">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#ffead5] flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-[#fd853a]" />
            </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Enter Email Address"
              aria-label="Email Address"
              className="w-full bg-transparent text-[#171717] placeholder:text-[#667085] text-base sm:text-xl outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-[#fd853a] hover:bg-[#e8732a] text-white font-medium text-lg sm:text-xl px-10 py-4 sm:py-5 rounded-full transition-colors cursor-pointer shrink-0"
          >
            Send
          </button>
        </form>

        {submitted && (
          <p className="mt-4 inline-flex items-center gap-2 text-emerald-600 font-medium text-base">
            <CheckCircle2 className="w-5 h-5" />
            Thanks! Erin will get back to you shortly.
          </p>
        )}

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-[#171717] text-sm sm:text-base font-medium">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 fill-[#fd853a] text-[#fd853a]" />
            <span>4.9/5 Average Ratings</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#fd853a]" />
            <span>25+ Winning Awards</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#fd853a]" />
            <span>Certified Product Designer</span>
          </div>
        </div>
      </div>
    </section>
  );
}
