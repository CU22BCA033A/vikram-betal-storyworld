import { useMemo } from 'react';
import { motion } from 'motion/react';

// Ambient drifting firefly/lantern-light particles, used as a lightweight
// placeholder for the "hundreds of drifting firefly-lanterns" described in
// the brief (§8) until real 3D-rendered background video exists (Phase 4).
export default function Fireflies({ count = 40, color = '#F4A623' }) {
  const flies = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: 20 + Math.random() * 70,
        size: 2 + Math.random() * 3,
        duration: 6 + Math.random() * 8,
        delay: Math.random() * 6,
        xDrift: (Math.random() - 0.5) * 60,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {flies.map((f) => (
        <motion.span
          key={f.id}
          className="absolute rounded-full"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: f.size,
            height: f.size,
            background: color,
            boxShadow: `0 0 ${f.size * 3}px ${f.size}px ${color}`,
          }}
          animate={{
            y: [0, -30, 0, 20, 0],
            x: [0, f.xDrift, 0],
            opacity: [0.15, 0.9, 0.4, 0.9, 0.15],
          }}
          transition={{
            duration: f.duration,
            delay: f.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
