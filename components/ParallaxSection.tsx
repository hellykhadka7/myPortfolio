'use client';

import { useEffect, useRef, useState } from 'react';
import React from 'react';

interface ParallaxSectionProps {
  backgroundImage: string;
  children: React.ReactNode;
  speed?: number;
}

const ParallaxSection: React.FC<ParallaxSectionProps> = ({
  backgroundImage,
  children,
  speed = 0.5,
}) => {
  const [offset, setOffset] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const sectionTop = sectionRef.current.offsetTop;
      const windowScrollTop = window.scrollY;
      const distance = windowScrollTop - sectionTop;

      // Only apply parallax when section is visible
      if (distance > -window.innerHeight && distance < window.innerHeight) {
        setOffset(distance * speed);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div
      ref={sectionRef}
      className="relative w-full overflow-hidden vignette"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundAttachment: 'fixed',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
      }}
    >
      {/* Parallax moving background layer */}
      <div
        className="absolute inset-0 w-full h-full image-blur-bg"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `translateY(${offset}px)`,
          zIndex: 0,
        }}
      />

      {/* Darker overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/45 to-black/60 z-10" />

      {/* Additional dark overlay for sides */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 z-10" />

      {/* Content */}
      <div className="relative z-20">{children}</div>
    </div>
  );
};

export default ParallaxSection;
