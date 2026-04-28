import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const ARIACharacter = ({ mood = 'calm', size = 'md', className = '' }: { mood?: 'calm' | 'alert' | 'heavy' | 'celebratory' | 'growth', size?: 'sm' | 'md' | 'lg', className?: string }) => {
  const sizeMap = {
    sm: 'w-16 h-16',
    md: 'w-32 h-32',
    lg: 'w-64 h-64'
  };

  const moodConfig = {
    calm: {
      glow: 'bg-blue-400',
      core: 'from-cyan-300 via-blue-400 to-indigo-500',
      speed: 8,
      scale: [1, 1.05, 0.95, 1],
    },
    alert: {
      glow: 'bg-amber-400',
      core: 'from-orange-300 via-amber-400 to-yellow-500',
      speed: 4,
      scale: [1, 1.15, 0.85, 1],
    },
    heavy: {
      glow: 'bg-indigo-600',
      core: 'from-slate-700 via-indigo-900 to-violet-950',
      speed: 12,
      scale: [0.9, 0.95, 0.85, 0.9],
    },
    celebratory: {
      glow: 'bg-pink-400',
      core: 'from-rose-300 via-pink-400 to-purple-500',
      speed: 3,
      scale: [1, 1.25, 0.75, 1],
    },
    growth: {
      glow: 'bg-emerald-400',
      core: 'from-teal-300 via-emerald-400 to-green-500',
      speed: 6,
      scale: [1, 1.1, 1, 1.1],
    }
  };

  const config = moodConfig[mood] || moodConfig.calm;

  return (
    <div className={cn("relative flex items-center justify-center", sizeMap[size], className)} id="aria-character">
      {/* Outer Glow */}
      <motion.div
        className={cn("absolute inset-0 rounded-full opacity-20 blur-2xl", config.glow)}
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.1, 0.4, 0.1],
        }}
        transition={{
          duration: config.speed / 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Core Luminous Shape */}
      <motion.div
        className={cn("relative w-3/4 h-3/4 rounded-full bg-gradient-to-tr blur-md shadow-2xl", config.core)}
        animate={{
          borderRadius: [
            "40% 60% 70% 30% / 40% 50% 60% 50%",
            "50% 50% 50% 50% / 50% 50% 50% 50%",
            "60% 40% 30% 70% / 60% 30% 70% 40%",
            "40% 60% 70% 30% / 40% 50% 60% 50%",
          ],
          rotate: [0, 90, 180, 360],
          scale: config.scale,
        }}
        transition={{
          duration: config.speed,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Inner Spirit */}
      <motion.div
        className="absolute w-1/4 h-1/4 bg-white rounded-full mix-blend-overlay blur-sm"
        animate={{
          x: [-8, 8, -8],
          y: [-8, 8, -8],
          opacity: [0.2, 0.8, 0.2]
        }}
        transition={{
          duration: config.speed / 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};
