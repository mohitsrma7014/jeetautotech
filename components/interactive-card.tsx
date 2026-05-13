'use client';

import { motion, useHover } from 'framer-motion';
import { ReactNode } from 'react';

interface InteractiveCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  index?: number;
  accentColor?: 'cyan' | 'purple' | 'pink';
}

const colorMap = {
  cyan: {
    bg: 'from-cyan-500/10 to-cyan-500/5',
    border: 'border-cyan-500/30',
    icon: 'text-cyan-400',
    hover: 'hover:border-cyan-400',
  },
  purple: {
    bg: 'from-purple-500/10 to-purple-500/5',
    border: 'border-purple-500/30',
    icon: 'text-purple-400',
    hover: 'hover:border-purple-400',
  },
  pink: {
    bg: 'from-pink-500/10 to-pink-500/5',
    border: 'border-pink-500/30',
    icon: 'text-pink-400',
    hover: 'hover:border-pink-400',
  },
};

export default function InteractiveCard({
  icon,
  title,
  description,
  index = 0,
  accentColor = 'cyan',
}: InteractiveCardProps) {
  const colors = colorMap[accentColor];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group relative h-full"
    >
      {/* Animated Border Gradient */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition-all duration-300" />

      {/* Card Container */}
      <div className={`relative h-full p-8 rounded-2xl border-2 ${colors.border} bg-gradient-to-br ${colors.bg} backdrop-blur-xl group-hover:bg-gradient-to-br group-hover:from-cyan-500/20 group-hover:to-purple-500/10 transition-all duration-300`}>
        {/* Glassmorphic Shine Effect */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%)',
          }}
        />

        {/* Content */}
        <div className="relative space-y-4">
          {/* Icon */}
          <motion.div
            whileHover={{ scale: 1.2, rotate: 10 }}
            className={`w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/10 flex items-center justify-center ${colors.icon}`}
          >
            {icon}
          </motion.div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-300">
            {title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-200 transition-colors duration-300">
            {description}
          </p>

          {/* Hover Arrow */}
          <motion.div
            initial={{ x: 0, opacity: 0 }}
            whileHover={{ x: 5, opacity: 1 }}
            className="inline-flex items-center gap-2 text-cyan-400 text-sm font-semibold pt-4"
          >
            Learn more
            <span>→</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
