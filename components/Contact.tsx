"use client";

import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Mail, Github, ArrowRight } from "lucide-react";

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    const element = document.getElementById("contact");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload?.error || "Something went wrong.");
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unable to send message.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const socials = [
    { icon: Mail, label: "Email", href: "mailto:hellykhadka@gmail.com" },
    { icon: Github, label: "GitHub", href: "https://github.com/hellykhadka7" },
  ];

  return (
    <section
      id="contact"
      className="section-shell min-h-screen flex items-center"
    >
      <div
        className="cinematic-orbit orbit-slow w-[68rem] h-[68rem] -left-[42rem] -bottom-[30rem]"
        aria-hidden="true"
      />
      <div
        className="cinematic-halo w-[26rem] h-[26rem] right-10 top-12"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="section-header text-center">
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <p className="section-kicker text-xs sm:text-sm mb-6">
              Let's Build Something Amazing
            </p>
            <h2 className="section-title text-4xl md:text-6xl lg:text-7xl font-semibold mb-6 leading-tight text-white">
              Always <span className="gradient-text">learning</span>.
              <br />
              Always <span className="gradient-text">experimenting</span>.
              <br />
              Always improving.
            </h2>
            <p className="section-lead text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mt-6">
              If you're looking for someone who is curious, reliable, and
              serious about growth - I'd love to connect.
              <br />
              <span className="text-theme font-semibold">
                Let's explore opportunities together.
              </span>
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-semibold uppercase tracking-[0.3em] mb-3 text-white/80"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-lg theme-input"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold uppercase tracking-[0.3em] mb-3 text-white/80"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-lg theme-input"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold uppercase tracking-[0.3em] mb-3 text-white/80"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg theme-input resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full px-8 py-4 rounded-lg text-xs font-semibold uppercase tracking-[0.3em] transition ${
                  submitted
                    ? "border border-emerald-400/60 bg-emerald-500/20 text-white"
                    : "cta-primary text-white"
                }`}
              >
                {submitted
                  ? "Message Sent"
                  : isSubmitting
                    ? "Sending..."
                    : "Send Message"}
                {!submitted && !isSubmitting && (
                  <ArrowRight size={18} className="inline-block ml-3" />
                )}
              </button>
              {error && (
                <p className="text-xs text-rose-300 uppercase tracking-[0.2em]">
                  {error}
                </p>
              )}
            </form>
          </div>

          <div
            className={`transition-all duration-700 delay-400 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="space-y-8">
              <div className="p-8 rounded-2xl glass-panel transition-all duration-300">
                <h3 className="text-xl font-semibold mb-3 text-white">
                  Direct Contact
                </h3>
                <p className="text-white/70 mb-6">
                  Prefer to reach out directly? Here are my contact details.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent-pink flex items-center justify-center text-white shadow-theme">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                      Email
                    </p>
                    <p className="font-medium text-white/90">
                      hellykhadka@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] mb-4 text-white/80">
                  Connect on Social Media
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {socials.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.href}
                        className="group p-6 rounded-xl glass-card transition-all duration-300 flex flex-col items-center justify-center gap-3"
                      >
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent-cyan flex items-center justify-center text-white transform group-hover:scale-110 transition-transform shadow-theme">
                          <Icon size={20} />
                        </div>
                        <p className="text-xs uppercase tracking-[0.3em] text-white/75 group-hover:text-white transition-colors">
                          {social.label}
                        </p>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="p-6 rounded-xl glass-panel border border-white/10">
                <p className="text-xs uppercase tracking-[0.3em] text-white/60 mb-3">
                  Current Status
                </p>
                <p className="text-base font-semibold text-white flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available for freelance projects
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-16 border-t border-white/10">
          <div
            className={`transition-all duration-700 delay-600 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div className="text-center">
              <h3 className="section-title text-2xl md:text-3xl font-semibold mb-6 text-white">
                Ready to <span className="gradient-text">collaborate?</span>
              </h3>
              <p className="section-lead text-base md:text-lg max-w-2xl mx-auto mb-10">
                Whether it's a full project, a quick consultation, or just
                exploring possibilities - I'm here for it.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button className="px-10 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.3em] text-white transition cta-primary">
                  Get Started Now
                </button>

                <button className="px-10 py-4 rounded-full text-xs font-semibold uppercase tracking-[0.3em] cta-secondary">
                  Schedule a Call
                </button>
              </div>

              <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
                <div className="text-center">
                  <p className="text-2xl sm:text-3xl font-semibold gradient-text mb-2">
                    24h
                  </p>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                    Response Time
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-2xl sm:text-3xl font-semibold gradient-text mb-2">
                    100%
                  </p>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                    Commitment
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-2xl sm:text-3xl font-semibold gradient-text mb-2">
                    Endless
                  </p>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                    Possibilities
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
