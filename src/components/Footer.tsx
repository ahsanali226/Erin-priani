"use client";

import { useState, FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail, type: "newsletter" }),
      });
    } catch {
      // Fallback to UI confirmation
    }
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <footer className="w-full bg-[#272727] text-white rounded-t-[28px] pt-14 pb-10">
      <div className="max-w-[1574px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-0">
        {/* Top CTA Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-12 border-b border-[#475467]">
          <h2 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.015em] text-[#fcfcfd]">
            Lets Connect there
          </h2>
          <a
            href="#contact"
            className="self-start sm:self-auto inline-flex items-center gap-2 bg-[#fd853a] hover:bg-[#e8732a] text-white font-medium text-xl px-8 py-4 rounded-full transition-colors whitespace-nowrap"
          >
            Hire me
            <ArrowUpRight className="w-6 h-6" />
          </a>
        </div>

        {/* Middle Columns */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-[#475467]">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-6">
            <img
              src="/assets/5d3e8f83b92b95ae.svg"
              alt="Erin Logo"
              className="h-11 w-auto object-contain"
            />
            <p className="text-[#fcfcfd]/80 text-base sm:text-lg leading-relaxed max-w-[420px]">
              Graphic &amp; Product Designer crafting intuitive, high-converting
              digital experiences for ambitious brands worldwide.
            </p>
            <div className="flex items-center gap-3">
              {[
                { src: "/assets/a44df765a78aaab7.svg", label: "Facebook" },
                { src: "/assets/c94eca401aae4801.svg", label: "YouTube" },
                { src: "/assets/63e968ec39044707.svg", label: "WhatsApp" },
                { src: "/assets/29f681049e372cd1.svg", label: "Instagram" },
                { src: "/assets/2f3816fc844ba40e.svg", label: "Twitter" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#contact"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#fd853a] flex items-center justify-center transition-colors"
                >
                  <img src={social.src} alt="" className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-semibold text-[#fd853a]">
              Navigation
            </h3>
            <ul className="space-y-3 text-[#fcfcfd]/85 text-base">
              {["Home", "About", "Service", "Resume", "Project"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="hover:text-[#fd853a] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xl font-semibold text-[#fd853a]">Contact</h3>
            <ul className="space-y-3 text-[#fcfcfd]/85 text-base">
              <li>+91 7738443636</li>
              <li>erin.design@gmail.com</li>
              <li>Portfolio-erin.com</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xl font-semibold text-[#fd853a]">
              Get the latest information
            </h3>
            <form onSubmit={handleSubscribe} className="flex items-center">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Email Address"
                aria-label="Newsletter Email"
                className="w-full h-12 px-4 rounded-l-[14px] bg-white text-[#171717] placeholder:text-[#667085] text-base outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="h-12 px-4 rounded-r-[14px] bg-[#fd853a] hover:bg-[#e8732a] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
            {subscribed && (
              <p className="text-sm text-emerald-400">Subscribed!</p>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm sm:text-base text-white/75">
          <p>Copyright© 2026 Erin. All Rights Reserved.</p>
          <p>User Terms &amp; Conditions | Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}
