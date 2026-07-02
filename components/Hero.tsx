"use client";

import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center py-[60px] md:py-[80px] lg:py-[100px] overflow-hidden hero-section">
      {/* Cinematic Background Elements */}
      <div
        className="cinematic-orbit orbit-slow w-[65rem] h-[65rem] -left-[38rem] -top-[28rem]"
        aria-hidden="true"
      />
      <div
        className="cinematic-orbit orbit-fast w-[55rem] h-[55rem] -right-[30rem] -bottom-[22rem]"
        aria-hidden="true"
      />
      <div
        className="cinematic-halo w-[26rem] h-[26rem] left-10 top-20"
        aria-hidden="true"
      />
      <div
        className="cinematic-halo w-[24rem] h-[24rem] right-14 bottom-24"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:gap-[40px] lg:gap-[80px] items-center">
          {/* Left: Text Content */}
          <div className="text-left lg:text-left">
            {/* Greeting */}
            <div
              className={`transition-all duration-700 ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <p className="hero-kicker">HELLO! I AM GAURAB</p>
            </div>

            {/* Main Heading */}
            <div
              className={`transition-all duration-700 delay-200 ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <h1 className="hero-title text-white">
                <span className="text-white">Developer</span>
                <br />
                <span className="text-white">Problem Solver</span>
                <br />
                <span className="hero-highlight">Constant Learner</span>
              </h1>
            </div>

            {/* Subtitle */}
            <div
              className={`transition-all duration-700 delay-400 ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <p className="hero-lead mb-10">
                I enjoy building things that make sense - systems that work
                well, scale cleanly, and feel right to use. I work across
                frontend, backend, AI, and IoT, and I&apos;m always curious about how
                different pieces connect. Let&apos;s create something amazing
                together.
              </p>
            </div>

            {/* CTA Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 transition-all duration-700 delay-600 ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <a
                href="#contact"
                className="px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.3em] text-white transition cta-primary group inline-flex"
              >
                <span className="flex items-center justify-center gap-2">
                  Let's Talk
                  <span className="group-hover:translate-x-1 transition-transform">
                    &rarr;
                  </span>
                </span>
              </a>
              <a
                href="#portfolio"
                className="px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.3em] cta-secondary backdrop-blur-sm inline-flex"
              >
                View My Work
              </a>
            </div>

            {/* Scroll Indicator */}
            <div
              className={`flex justify-center transition-all duration-700 delay-1000 lg:col-span-2 ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div className="flex flex-col items-center gap-3 animate-bounce">
                <p className="text-xs uppercase tracking-[0.35em] text-white/60">
                  Scroll to explore
                </p>
                <ArrowDown className="w-5 h-5 text-theme" />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 right-10 w-20 h-20 bg-gradient-to-br from-accent-cyan to-accent-lime rounded-lg opacity-20 animate-float-rotate" />
      <div
        className="absolute bottom-1/3 left-5 w-16 h-16 bg-gradient-to-br from-secondary to-primary rounded-full opacity-20 animate-float-rotate"
        style={{ animationDelay: "-2s" }}
      />
    </section>
  );
}
