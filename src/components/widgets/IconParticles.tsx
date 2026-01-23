'use client';

import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import {
  IconRocket,
  IconBulb,
  IconBrandTailwind,
  IconComponents,
  IconDownload,
  IconCheck,
  IconClock,
  IconListCheck,
  IconArrowsRightLeft,
  IconSun,
  IconMoon,
  IconRss,
  IconArrowDownRight,
  IconChevronRight,
  IconSparkles,
} from '@tabler/icons-react';

const icons = [
  IconRocket,
  IconBulb,
  IconBrandTailwind,
  IconComponents,
  IconDownload,
  IconCheck,
  IconClock,
  IconListCheck,
  IconArrowsRightLeft,
  IconSun,
  IconMoon,
  IconRss,
  IconArrowDownRight,
  IconChevronRight,
  IconSparkles,
];

interface Particle {
  id: number;
  Icon: React.ComponentType<any>;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
}

const colors = [
  'text-primary-500',
  'text-blue-500',
  'text-purple-500',
  'text-pink-500',
  'text-yellow-500',
  'text-green-500',
  'text-cyan-500',
  'text-indigo-500',
];

const IconParticles = ({ particleCount = 30 }: { particleCount?: number }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      return Array.from({ length: particleCount }, (_, i) => {
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        const angle = Math.random() * Math.PI * 2;
        const distance = 30 + Math.random() * 70;

        return {
          id: i,
          Icon: icons[Math.floor(Math.random() * icons.length)],
          startX,
          startY,
          endX: startX + Math.cos(angle) * distance,
          endY: startY + Math.sin(angle) * distance,
          delay: Math.random() * 8,
          duration: 3 + Math.random() * 4,
          size: 20 + Math.random() * 40,
          color: colors[Math.floor(Math.random() * colors.length)],
        };
      });
    };

    setParticles(generateParticles());
  }, [particleCount]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          initial={{
            x: `${particle.startX}%`,
            y: `${particle.startY}%`,
            scale: 0,
            rotate: 0,
            opacity: 0,
          }}
          animate={{
            x: [`${particle.startX}%`, `${particle.endX}%`, `${particle.startX}%`],
            y: [`${particle.startY}%`, `${particle.endY}%`, `${particle.startY}%`],
            scale: [0, 1, 1.2, 0.8, 0],
            rotate: [0, 180, 360],
            opacity: [0, 0.6, 0.8, 0.6, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: particle.duration * 0.5,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <particle.Icon
              size={particle.size}
              className={`${particle.color} dark:opacity-70`}
              strokeWidth={1.5}
            />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

export default IconParticles;
