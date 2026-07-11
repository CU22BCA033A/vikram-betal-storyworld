import { motion } from 'motion/react';

// A single glowing lantern hotspot on the Banyan Tree Hub (brief §9).
// Positioned absolutely by the parent using fixed {x,y}% coordinates.
export default function Lantern({
  x,
  y,
  color,
  isCompleted,
  isActive,
  onHover,
  onLeave,
  onSelect,
  index,
}) {
  return (
    <motion.button
      type="button"
      className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full outline-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      onClick={onSelect}
      aria-label={`Tale ${index + 1} lantern`}
      whileHover={{ scale: 1.35 }}
      whileTap={{ scale: 0.9 }}
      animate={{
        scale: isActive ? 1.25 : [1, 1.08, 1],
        opacity: [0.75, 1, 0.75],
      }}
      transition={{
        scale: isActive ? { duration: 0.2 } : { duration: 2.4 + (index % 5) * 0.2, repeat: Infinity },
        opacity: { duration: 2.4 + (index % 5) * 0.2, repeat: Infinity },
      }}
    >
      <span
        className="block rounded-full"
        style={{
          width: isCompleted ? 22 : 18,
          height: isCompleted ? 22 : 18,
          background: color,
          boxShadow: `0 0 14px 5px ${color}${isCompleted ? 'cc' : '88'}`,
        }}
      />
      {isCompleted && (
        <span
          className="absolute inset-0 -z-10 rounded-full blur-sm"
          style={{ background: color, opacity: 0.5 }}
        />
      )}
    </motion.button>
  );
}
