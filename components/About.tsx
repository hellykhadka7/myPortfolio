"use client";

import { useEffect, useState } from "react";
import { Code2, Award, Users, Zap, CheckCircle2 } from "lucide-react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("about");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const skills = [
    {
      category: "Languages",
      items: ["Python", "JavaScript", "SQL", "Java", "HTML5", "CSS3", "R"],
      accent: "#57f3ff",
    },
    {
      category: "Frontend",
      items: ["React.js", "Tailwind CSS"],
      accent: "#7dff86",
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "REST APIs"],
      accent: "#6ea8ff",
    },
    {
      category: "Databases",
      items: ["MongoDB", "SQLite"],
      accent: "#ff7ad9",
    },
    {
      category: "Machine Learning",
      items: ["MediaPipe", "Scikit-learn", "NumPy"],
      accent: "#ffb347",
    },
    {
      category: "Developer Tools",
      items: ["Git", "GitHub", "VS Code", "Vercel", "Render"],
      accent: "#59f7d8",
    },
  ];


  const stats = [
    { number: "3", label: "Resume Projects", icon: Code2, accent: "#57f3ff" },
    { number: "6", label: "Tech Categories", icon: Award, accent: "#ffb347" },
    { number: "Always", label: "Learning", icon: Users, accent: "#7dff86" },
    { number: "100%", label: "Problem Solver", icon: Zap, accent: "#ff7ad9" },
  ];

  const highlights = [
    "Solve complex problems with calm focus and clear reasoning.",
    "Balance AI acceleration with strong engineering fundamentals.",
    "Build systems that are maintainable, scalable, and user-first.",
    "Adapt quickly across stacks, domains, and changing requirements.",
  ];

  return (
    <section id="about" className="section-shell section-dim section-overflow pt-20 sm:pt-24">
      <div className="section-backdrop" aria-hidden="true" />
      <div
        className="cinematic-orbit orbit-fast w-[60rem] h-[60rem] -left-[34rem] -top-[26rem]"
        aria-hidden="true"
      />
      <div
        className="cinematic-halo w-[22rem] h-[22rem] right-8 top-10"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="section-header">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <p className="section-kicker text-xs sm:text-sm mb-4">03 - About Gaurab</p>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl font-semibold mb-6 text-white">
              Why <span className="gradient-text">Gaurab?</span>
            </h2>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 mb-16">
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="space-y-6 text-white/80">
              <p className="text-base sm:text-lg leading-relaxed">
                I&apos;m a strong problem solver who thrives on difficult challenges.
                I learn fast, adapt quickly, and focus on building systems that last.
              </p>

              <p className="text-base sm:text-lg leading-relaxed">
                I use AI to move faster without sacrificing quality. I care about
                clean architecture, clarity, and long-term maintainability.
              </p>

              <ul className="space-y-3 pt-2">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/75 text-sm sm:text-base">
                    <CheckCircle2 className="w-5 h-5 text-theme mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-6">
                {[
                  "Problem Solving",
                  "AI Integration",
                  "Full-Stack",
                  "Data Science",
                  "Always Learning",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="theme-pill px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.2em]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                <div
                  key={index}
                  className="group p-6 rounded-2xl glass-card card-accent transition-all duration-300"
                  style={{ ["--card-accent" as string]: stat.accent }}
                >
                  <div className="mb-4 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent-cyan flex items-center justify-center text-white transform group-hover:scale-110 transition-transform shadow-theme">
                    <Icon size={24} />
                  </div>
                    <p className="text-2xl sm:text-3xl font-semibold mb-2 gradient-text">
                      {stat.number}
                    </p>
                    <p className="text-white/70 text-sm font-medium">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className={`transition-all duration-700 delay-600 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <h3 className="section-title text-xl sm:text-2xl font-semibold mb-10 text-white">
            Skills & Expertise
          </h3>
          <div className="overflow-x-auto p-3">
            <div className="grid grid-cols-3 gap-6 min-w-[900px]">
              {skills.map((skillGroup) => (
                <div
                  key={skillGroup.category}
                  className="p-6 rounded-2xl glass-card card-accent transition-all duration-300"
                  style={{ ["--card-accent" as string]: skillGroup.accent }}
                >
                  <h4 className="text-base sm:text-lg font-semibold mb-4 text-white/95">
                    {skillGroup.category}
                  </h4>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
                    {skillGroup.items.map((skill, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-3 text-white/75 text-sm font-medium"
                      >
                        <div className="w-2 h-2 rounded-full theme-dot flex-shrink-0" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
