import { useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MOODS } from '../data/moods.js';

const TOTAL_DURATION_MS = 1300;

// The reusable "flight through light" transition template (brief §9):
// one particle-tunnel component, recolored/reweighted per mood tag,
// rather than 25 bespoke transition renders. Particle shape/behavior is
// driven off each mood's `particleType` token from moods.js.
const PARTICLE_PRESETS = {
  dust: { shape: 'dot', count: 26, sizeRange: [2, 5], speed: 1 },
  fireflies: { shape: 'glow', count: 30, sizeRange: [3, 6], speed: 0.9 },
  petals: { shape: 'petal', count: 20, sizeRange: [6, 12], speed: 0.8 },
  pollen: { shape: 'dot', count: 34, sizeRange: [2, 4], speed: 1.1 },
  bubbles: { shape: 'ring', count: 24, sizeRange: [5, 12], speed: 0.7 },
  spores: { shape: 'glow', count: 22, sizeRange: [3, 6], speed: 0.85 },
  incense: { shape: 'streak', count: 16, sizeRange: [10, 22], speed: 0.6 },
  embers: { shape: 'streak', count: 28, sizeRange: [8, 18], speed: 1.3 },
  'gold-burst': { shape: 'glow', count: 40, sizeRange: [3, 8], speed: 1.2 },
};

function Particle({ color, preset, index }) {
  const angle = (index / preset.count) * Math.PI * 2 + Math.random() * 0.3;
  const distance = 55 + Math.random() * 40;
  const x = Math.cos(angle) * distance;
  const y = Math.sin(angle) * distance;
  const size = preset.sizeRange[0] + Math.random() * (preset.sizeRange[1] - preset.sizeRange[0]);
  const duration = (0.7 + Math.random() * 0.4) / preset.speed;
  const delay = Math.random() * 0.15;

  const baseStyle = {
    position: 'absolute',
    left: '50%',
    top: '50%',
    background: preset.shape === 'ring' ? 'transparent' : color,
    border: preset.shape === 'ring' ? `2px solid ${color}` : 'none',
    borderRadius: preset.shape === 'petal' ? '0 70% 0 70%' : '50%',
    width: preset.shape === 'streak' ? size * 2.5 : size,
    height: preset.shape === 'streak' ? size * 0.4 : size,
    boxShadow: preset.shape === 'glow' ? `0 0 ${size * 2}px ${size * 0.6}px ${color}` : 'none',
  };

  return (
    <motion.span
      style={baseStyle}
      initial={{ x: 0, y: 0, opacity: 0, scale: 0.3, rotate: preset.shape === 'petal' ? Math.random() * 360 : 0 }}
      animate={{ x: `${x}vw`, y: `${y}vh`, opacity: [0, 1, 0], scale: 1.4 }}
      transition={{ duration, delay, ease: 'easeIn' }}
    />
  );
}

export default function JourneyTransition({ active, moodTag, onComplete }) {
  const mood = MOODS[moodTag] ?? MOODS['forest-night'];
  const preset = PARTICLE_PRESETS[mood.particleType] ?? PARTICLE_PRESETS.dust;
  const color = mood.glow;

  const particles = useMemo(
    () => Array.from({ length: preset.count }, (_, i) => i),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [moodTag]
  );

  useEffect(() => {
    if (!active) return undefined;
    const timer = setTimeout(() => onComplete?.(), TOTAL_DURATION_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="absolute rounded-full"
            style={{ background: color, width: 40, height: 40 }}
            initial={{ scale: 0.5, opacity: 0.9 }}
            animate={{ scale: 60, opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeIn' }}
          />
          {particles.map((i) => (
            <Particle key={i} color={color} preset={preset} index={i} />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
