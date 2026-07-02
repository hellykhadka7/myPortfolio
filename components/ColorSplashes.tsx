'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

const ColorSplashes = () => {
  const [splashes, setSplashes] = useState<
    Array<{
      id: number;
      color: string;
      x: number;
      y: number;
      size: number;
      drift: number;
      duration: number;
      rotate: number;
    }>
  >([]);
  const [nextId, setNextId] = useState(0);

  useEffect(() => {
    const colors = ['#6633ff', '#ff1493', '#00d9ff', '#00ff88', '#ff6b9d', '#c44569'];

    const interval = setInterval(() => {
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const randomX = Math.random() * 100;
      const randomY = Math.random() * 100;
      const size = 320 + Math.random() * 360;
      const drift = 6 + Math.random() * 12;
      const duration = 20 + Math.random() * 12;
      const rotate = (Math.random() * 16) - 8;
      const newSplash = {
        id: nextId,
        color: randomColor,
        x: randomX,
        y: randomY,
        size,
        drift,
        duration,
        rotate,
      };

      setSplashes((prev) => [...prev, newSplash]);
      setNextId((prev) => prev + 1);

      // Remove splash after animation completes
      setTimeout(() => {
        setSplashes((prev) => prev.filter((splash) => splash.id !== newSplash.id));
      }, duration * 1000 + 2600);
    }, 3800);

    return () => clearInterval(interval);
  }, [nextId]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {splashes.map((splash, index) => {
        const animationClasses = ['splash-1', 'splash-2', 'splash-3', 'splash-4'];
        const animationClass = animationClasses[index % 4];

        return (
          <div
            key={splash.id}
            className={`absolute rounded-full splash-orb ${animationClass}`}
            style={
              {
                left: `${splash.x}%`,
                top: `${splash.y}%`,
                width: `${splash.size}px`,
                height: `${splash.size}px`,
                opacity: 0.35,
                mixBlendMode: 'screen',
                ['--splash-color' as string]: splash.color,
                ['--splash-drift' as string]: `${splash.drift}px`,
                ['--splash-duration' as string]: `${splash.duration}s`,
                ['--splash-rotate' as string]: `${splash.rotate}deg`,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
};

export default ColorSplashes;
