'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Orb {
  id: number;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
  color: string;
}

const colors = [
  'bg-primary-500/20',
  'bg-blue-500/20',
  'bg-purple-500/20',
  'bg-pink-500/20',
  'bg-cyan-500/20',
  'bg-indigo-500/20',
];

const FloatingOrbs = ({ orbCount = 8 }: { orbCount?: number }) => {
  const [orbs, setOrbs] = useState<Orb[]>([]);

  useEffect(() => {
    const generateOrbs = () => {
      return Array.from({ length: orbCount }, (_, i) => ({
        id: i,
        size: 100 + Math.random() * 300,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: 10 + Math.random() * 20,
        delay: Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    setOrbs(generateOrbs());
  }, [orbCount]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className={`absolute rounded-full blur-3xl ${orb.color}`}
          style={{
            width: orb.size,
            height: orb.size,
          }}
          initial={{
            x: `${orb.x}vw`,
            y: `${orb.y}vh`,
            scale: 0,
            opacity: 0,
          }}
          animate={{
            x: [
              `${orb.x}vw`,
              `${(orb.x + 20) % 100}vw`,
              `${(orb.x - 10) % 100}vw`,
              `${orb.x}vw`,
            ],
            y: [
              `${orb.y}vh`,
              `${(orb.y - 20) % 100}vh`,
              `${(orb.y + 10) % 100}vh`,
              `${orb.y}vh`,
            ],
            scale: [0, 1, 1.2, 1, 0.8, 1],
            opacity: [0, 0.6, 0.8, 0.6, 0.4, 0.6],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

export default FloatingOrbs;
