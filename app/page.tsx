"use client";

import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Particles from "@/components/Particles";
import ColorSplashes from "@/components/ColorSplashes";
import ParallaxSection from "@/components/ParallaxSection";
import PageLoader from "@/components/PageLoader";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-space text-foreground overflow-x-hidden">
      <PageLoader />
      <Particles />
      <ColorSplashes />
      <Navigation scrolled={scrolled} />
      <Hero />

      <ParallaxSection backgroundImage="/bg-services.jpg" speed={0.4}>
        <Services />
      </ParallaxSection>

      <Portfolio />

      <ParallaxSection backgroundImage="/bg-about.jpg" speed={0.4}>
        <About />
      </ParallaxSection>

      <ParallaxSection backgroundImage="/bg-contact.jpg" speed={0.5}>
        <Contact />
      </ParallaxSection>
    </div>
  );
}
