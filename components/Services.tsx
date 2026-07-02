"use client";

import { useEffect, useState } from "react";
import { Zap, Palette, Code, Smartphone, Sparkles } from "lucide-react";

export default function Services() {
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

    const element = document.getElementById("services");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      id: 1,
      title: "Languages & Frontend",
      description:
        "Python, JavaScript, SQL, Java, HTML5, CSS3, and R paired with React.js and Tailwind CSS for responsive interfaces.",
      icon: Code,
      gradient: "from-primary to-accent-pink",
      accent: "#57f3ff",
    },
    {
      id: 2,
      title: "Backend & APIs",
      description:
        "Node.js and Express.js for REST APIs, authentication, data flow, and scalable application logic.",
      icon: Zap,
      gradient: "from-accent-cyan to-accent-lime",
      accent: "#7dff86",
    },
    {
      id: 3,
      title: "Machine Learning",
      description:
        "MediaPipe, Scikit-learn, and NumPy for gesture recognition, feature extraction, and model-driven predictions.",
      icon: Smartphone,
      gradient: "from-secondary to-primary",
      accent: "#6ea8ff",
    },
    {
      id: 4,
      title: "Databases & Tools",
      description:
        "MongoDB and SQLite supported by Git, GitHub, VS Code, Vercel, and Render for reliable delivery and deployment.",
      icon: Palette,
      gradient: "from-accent-pink to-accent-cyan",
      accent: "#ff7ad9",
    },
  ];

  const toolTags = [
    "Python",
    "JavaScript",
    "SQL",
    "Java",
    "HTML5",
    "CSS3",
    "React",
    "Tailwind CSS",
    "MediaPipe",
    "Scikit-learn",
    "MongoDB",
  ];

  return (
    <section id="services" className="section-shell section-dim">
      <div className="section-backdrop" aria-hidden="true" />
      <div
        className="cinematic-orbit orbit-slow w-[58rem] h-[58rem] -right-[32rem] -top-[24rem]"
        aria-hidden="true"
      />
      <div
        className="cinematic-halo w-[24rem] h-[24rem] left-12 bottom-12"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="section-header">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <p className="section-kicker text-xs sm:text-sm mb-4">
              02 - What I Work With
            </p>
            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-end">
              <div>
                <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl font-semibold mb-5 text-white">
                  Versatile stack. Focused <span className="gradient-text">execution</span>.
                </h2>
                <p className="section-lead text-base sm:text-lg text-white/75 max-w-2xl">
                  I design and build full-stack systems with strong fundamentals.
                  Reliable backend logic, responsive UIs, and AI-driven workflows that ship.
                </p>
              </div>
              <div className="section-surface rounded-2xl p-6">
                <div className="flex items-center gap-2 text-white/90 mb-4">
                  <Sparkles className="w-5 h-5 text-theme" />
                  <p className="text-sm font-semibold uppercase tracking-[0.2em]">
                    Daily Tooling
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {toolTags.map((tool) => (
                    <span
                      key={tool}
                      className="theme-pill px-3 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.18em]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className={`group transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div
                  className="relative p-8 rounded-2xl glass-card card-accent transition-all duration-300"
                  style={{ ["--card-accent" as string]: service.accent }}
                >
                  <div
                    className={`mb-6 w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white transform group-hover:scale-110 transition-transform duration-300 shadow-theme`}
                  >
                    <Icon size={24} />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-white">
                    {service.title}
                  </h3>
                  <p className="text-white/75 leading-relaxed mb-5">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/50">
                    <span className="h-1 w-6 rounded-full bg-white/30" />
                    Focus
                  </div>
                  <div className="h-1 w-0 theme-underline group-hover:w-full transition-all duration-300 mt-4" />
                </div>
              </div>
            );
          })}
        </div>

        <div
          className={`mt-16 p-8 rounded-2xl glass-panel transition-all duration-700 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-semibold mb-2 text-white">
                Modern AI Integration
              </h3>
              <p className="text-white/70">
                I use modern AI tools daily to speed up development and improve
                decision-making, while relying on solid fundamentals and clear
                thinking.
              </p>
            </div>
            <button className="px-8 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.3em] text-white transition cta-primary whitespace-nowrap">
              Explore More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
