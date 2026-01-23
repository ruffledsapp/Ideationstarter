'use client';

import { motion } from 'framer-motion';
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
];

interface FloatingIcon {
  id: number;
  Icon: React.ComponentType<any>;
  x: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
  opacity: number;
}

const IconSnow = ({ iconCount = 20 }: { iconCount?: number }) => {
  const [floatingIcons, setFloatingIcons] = useState<FloatingIcon[]>([]);

  useEffect(() => {
    const generateIcons = () => {
      return Array.from({ length: iconCount }, (_, i) => ({
        id: i,
        Icon: icons[Math.floor(Math.random() * icons.length)],
        x: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 15 + Math.random() * 15,
        size: 24 + Math.random() * 48,
        rotation: Math.random() * 360,
        opacity: 0.1 + Math.random() * 0.3,
      }));
    };

    setFloatingIcons(generateIcons());
  }, [iconCount]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {floatingIcons.map((item) => (
        <motion.div
          key={item.id}
          className="absolute"
          initial={{
            x: `${item.x}vw`,
            y: '-10%',
            rotate: item.rotation,
            scale: 0,
          }}
          animate={{
            y: '110vh',
            rotate: item.rotation + 360,
            scale: [0, 1, 1, 0.5, 0],
            x: [
              `${item.x}vw`,
              `${item.x + Math.sin(item.id) * 15}vw`,
              `${item.x - Math.cos(item.id) * 15}vw`,
              `${item.x + Math.sin(item.id * 2) * 10}vw`,
              `${item.x}vw`,
            ],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'linear',
            x: {
              duration: item.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            },
            scale: {
              duration: item.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
          style={{
            opacity: item.opacity,
          }}
        >
          <item.Icon
            size={item.size}
            className="text-primary-500 dark:text-primary-400"
            strokeWidth={1.5}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default IconSnow;
