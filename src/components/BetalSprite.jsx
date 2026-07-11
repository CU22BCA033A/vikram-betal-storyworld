import { motion } from 'motion/react';

// Placeholder for Betal — a small glowing blue-violet firefly-bat spirit
// (brief §6). Stands in for the alpha-channel character performance loop
// until Phase 5 renders the real thing.
export default function BetalSprite({ size = 64, className = '', onClick, label }) {
  const Comp = onClick ? motion.button : motion.div;
  return (
    <Comp
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      aria-label={label}
      className={`relative ${className} ${onClick ? 'cursor-pointer' : ''}`}
      style={{ width: size, height: size }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={onClick ? { scale: 1.15 } : undefined}
      whileTap={onClick ? { scale: 0.9, rotate: 15 } : undefined}
    >
      <div
        className="absolute inset-0 rounded-full blur-md"
        style={{ background: 'radial-gradient(circle, #a97fe0 0%, #6B3FA0 60%, transparent 100%)' }}
      />
      <div
        className="absolute inset-[15%] rounded-full flex items-center justify-center"
        style={{ background: 'radial-gradient(circle at 35% 30%, #d9c2ff 0%, #8a5fd6 60%, #4b2678 100%)' }}
      >
        <div className="flex gap-[18%]">
          <span className="block rounded-full bg-white" style={{ width: '18%', height: '18%', aspectRatio: '1/1' }} />
          <span className="block rounded-full bg-white" style={{ width: '18%', height: '18%', aspectRatio: '1/1' }} />
        </div>
      </div>
      {/* tiny wings */}
      <motion.div
        className="absolute rounded-full"
        style={{ left: '-30%', top: '30%', width: '35%', height: '35%', background: 'rgba(107,63,160,0.6)' }}
        animate={{ scaleX: [1, 0.6, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{ right: '-30%', top: '30%', width: '35%', height: '35%', background: 'rgba(107,63,160,0.6)' }}
        animate={{ scaleX: [1, 0.6, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      />
    </Comp>
  );
}
