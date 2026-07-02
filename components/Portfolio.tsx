"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, TouchEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Theme = {
  bgFrom: string;
  bgTo: string;
  accent: string;
  accentSoft: string;
  glow: string;
  orbit: string;
};

type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  link?: string;
  theme: Theme;
};

const projects: Project[] = [
  {
    id: "orion",
    title: "ASL Hand Sign Detection System",
    subtitle:
      "Real-time American Sign Language recognition built for webcam-based interaction.",
    description:
      "Built a real-time ASL recognition web application using React, Python, MediaPipe, and Scikit-learn. The system extracts live webcam hand landmarks, trains a Random Forest model on collected gesture samples, and serves predictions through REST APIs for instant recognition.",
    image: "/sing_lang.png",
    imageAlt: "ASL hand sign recognition interface",
    link: "https://example.invalid",
    theme: {
      bgFrom: "#05070d",
      bgTo: "#0c1f3a",
      accent: "#57f3ff",
      accentSoft: "rgba(87, 243, 255, 0.18)",
      glow: "rgba(87, 243, 255, 0.35)",
      orbit: "rgba(87, 243, 255, 0.25)",
    },
  },
  {
    id: "helix",
    title: "Weather Intelligence & Air Quality Platform",
    subtitle:
      "Full-stack weather and AQI dashboard with live environmental insights and forecast visualization.",
    description:
      "Developed a full-stack weather and air-quality monitoring platform using React, Express.js, MongoDB, and Python. Integrated external weather and AQI APIs, search history persistence, ML-powered temperature prediction, and interactive data visualization for a responsive dashboard experience.",
    image: "/weather.png",
    imageAlt: "Weather intelligence dashboard",
    link: "https://example.invalid",
    theme: {
      bgFrom: "#06131a",
      bgTo: "#133245",
      accent: "#7ad7ff",
      accentSoft: "rgba(122, 215, 255, 0.18)",
      glow: "rgba(122, 215, 255, 0.32)",
      orbit: "rgba(122, 215, 255, 0.22)",
    },
  },
  {
    id: "atlas",
    title: "WanderStay Booking Platform",
    subtitle:
      "Full-stack accommodation booking platform with property browsing, access control, and CRUD operations.",
    description:
      "Built a MERN-stack accommodation booking system using MongoDB, Express.js, React, and Node.js. The platform includes secure authentication with bcrypt and sessions, property management, favorites, and image uploads with Multer following an MVC architecture.",
    image: "/placeholder.jpg",
    imageAlt: "Accommodation booking platform preview",
    theme: {
      bgFrom: "#1a1106",
      bgTo: "#3a2410",
      accent: "#ffbf73",
      accentSoft: "rgba(255, 191, 115, 0.18)",
      glow: "rgba(255, 191, 115, 0.32)",
      orbit: "rgba(255, 191, 115, 0.22)",
    },
  },
];

const pad = (value: number) => value.toString().padStart(2, "0");

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const total = projects.length;
  const autoAdvanceMs = 9000;

  const applyTheme = useCallback((theme: Theme) => {
    const root = document.documentElement;
    root.style.setProperty("--theme-bg-from", theme.bgFrom);
    root.style.setProperty("--theme-bg-to", theme.bgTo);
    root.style.setProperty("--theme-accent", theme.accent);
    root.style.setProperty("--theme-accent-soft", theme.accentSoft);
    root.style.setProperty("--theme-glow", theme.glow);
    root.style.setProperty("--theme-orbit", theme.orbit);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    applyTheme(projects[activeIndex].theme);
  }, [activeIndex, applyTheme]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(media.matches);
    updatePreference();

    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", updatePreference);
      return () => media.removeEventListener("change", updatePreference);
    }

    media.addListener(updatePreference);
    return () => media.removeListener(updatePreference);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setTimeout(() => nextSlide(), autoAdvanceMs);
    return () => window.clearTimeout(timer);
  }, [activeIndex, autoAdvanceMs, isPaused, nextSlide, prefersReducedMotion]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") nextSlide();
      if (event.key === "ArrowLeft") prevSlide();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [nextSlide, prevSlide]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    setIsPaused(true);
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = touchStartX.current - event.changedTouches[0].clientX;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 50) return;
    if (deltaX > 0) nextSlide();
    if (deltaX < 0) prevSlide();
    setIsPaused(false);
  };

  return (
    <section id="portfolio" className="relative">
      <div
        className="cinematic-shell"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        <div className="cinematic-bg" aria-hidden="true" />

        <div
          className="cinematic-orbit orbit-slow w-[70rem] h-[70rem] -left-[40rem] -top-[30rem]"
          aria-hidden="true"
        />
        <div
          className="cinematic-orbit orbit-fast w-[60rem] h-[60rem] -right-[32rem] -bottom-[28rem]"
          aria-hidden="true"
        />
        <div
          className="cinematic-halo w-[28rem] h-[28rem] left-12 top-16"
          aria-hidden="true"
        />
        <div
          className="cinematic-halo w-[24rem] h-[24rem] right-10 bottom-20"
          aria-hidden="true"
        />

        <div className="relative z-10 flex min-h-screen items-center">
          <div className="mx-auto w-full max-w-7xl px-6 pb-16 pt-24 lg:pt-28">
            <div className="mb-10 flex items-center justify-between text-white/70">
              <div className="cinematic-kicker text-xs">Project Sequence</div>
              <div className="font-display text-xs tracking-[0.4em]">
                {pad(activeIndex + 1)} / {pad(total)}
              </div>
            </div>
            <div
              className="progress-track mt-6"
              style={
                {
                  ["--progress-duration" as string]: `${autoAdvanceMs}ms`,
                } as CSSProperties
              }
            >
              <div
                key={activeIndex}
                className={`progress-fill ${
                  prefersReducedMotion ? "progress-static" : ""
                }`}
                style={{
                  animationPlayState: isPaused ? "paused" : "running",
                }}
              />
            </div>

            <div className="overflow-hidden">
              <div
                className="slide-track flex"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {projects.map((project, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <div key={project.id} className="w-full shrink-0">
                      <div
                        className={`grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] ${
                          project.id === "helix"
                            ? "translate-y-6 lg:translate-y-15"
                            : ""
                        }`}
                      >
                        <div className="space-y-6">
                          <p
                            className={`cinematic-kicker text-xs text-theme slide-fade ${
                              isActive
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 translate-x-2 md:translate-x-6"
                            } ${["orion", "atlas"].includes(project.id) ? "translate-y-3 lg:translate-y-4" : ""}`}
                          >
                            Project {pad(index + 1)}
                          </p>

                          <h2
                            className={`cinematic-title text-3xl sm:text-4xl lg:text-5xl text-white slide-fade ${
                              isActive
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 translate-x-2 md:translate-x-6"
                            }`}
                          >
                            {project.title}
                          </h2>

                          <p
                            className={`text-base sm:text-lg text-white/75 max-w-xl slide-fade delay-150 ${
                              isActive
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 translate-x-2 md:translate-x-6"
                            }`}
                          >
                            {project.subtitle}
                          </p>

                          <p
                            className={`text-sm sm:text-base text-white/60 max-w-xl slide-fade delay-300 ${
                              isActive
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 translate-x-2 md:translate-x-6"
                            }`}
                          >
                            {project.description}
                          </p>

                          <div
                            className={`flex flex-wrap gap-4 pt-4 slide-fade delay-500 ${
                              isActive
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-2"
                            }`}
                          >
                            {project.link ? (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="group inline-flex items-center gap-3 rounded-full border px-8 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white transition cta-primary"
                              >
                                View Project
                                <span className="text-theme transition group-hover:translate-x-1">
                                  &rarr;
                                </span>
                              </a>
                            ) : (
                              <button
                                type="button"
                                className="group inline-flex items-center gap-3 rounded-full border px-8 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-white transition cta-primary"
                              >
                                View Project
                                <span className="text-theme transition group-hover:translate-x-1">
                                  &rarr;
                                </span>
                              </button>
                            )}
                            <button
                              type="button"
                              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-xs uppercase tracking-[0.3em] text-white/70 transition theme-border-hover theme-text-hover"
                            >
                              Case Study
                            </button>
                          </div>
                        </div>

                        <div
                          className={`relative slide-fade delay-200 ${
                            isActive
                              ? "opacity-100 translate-y-0"
                              : "opacity-0 translate-y-4"
                          }`}
                        >
                          <div className="cinematic-frame">
                            <img
                              src={project.image}
                              alt={project.imageAlt}
                              className={`cinematic-image h-auto w-full object-contain ${
                                isActive ? "is-active" : ""
                              }`}
                              loading="lazy"
                            />
                          </div>
                          <div className="absolute -inset-6 rounded-[32px] border border-white/10 opacity-40" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 flex items-center gap-4 text-white/70">
              <button
                type="button"
                onClick={prevSlide}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition theme-border-hover theme-text-hover"
                aria-label="Previous project"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition theme-border-hover theme-text-hover"
                aria-label="Next project"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
