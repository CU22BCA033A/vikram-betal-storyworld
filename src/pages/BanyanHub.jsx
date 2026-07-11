import { useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Fireflies from '../components/Fireflies.jsx';
import BanyanTree from '../components/BanyanTree.jsx';
import Lantern from '../components/Lantern.jsx';
import BetalSprite from '../components/BetalSprite.jsx';
import { TALES } from '../data/tales.js';
import { LANTERN_POSITIONS } from '../data/lanternPositions.js';
import { useStoryStore } from '../store/useStoryStore.js';
import { useAudio } from '../audio/useAudio.js';

export default function BanyanHub() {
  const navigate = useNavigate();
  const audio = useAudio();
  const completedTaleIds = useStoryStore((s) => s.completedTaleIds);
  const sequentialMode = useStoryStore((s) => s.settings.sequentialMode);

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedTale, setSelectedTale] = useState(null);
  const [bursting, setBursting] = useState(false);

  const completedCount = completedTaleIds.length;

  const lanterns = useMemo(
    () =>
      TALES.map((tale, i) => ({
        tale,
        pos: LANTERN_POSITIONS[i],
        isCompleted: completedTaleIds.includes(tale.id),
        isLocked: sequentialMode && i > completedCount,
      })),
    [completedTaleIds, sequentialMode, completedCount]
  );

  const hovered = hoveredIndex !== null ? lanterns[hoveredIndex] : null;

  const confirmSelect = (tale, locked) => {
    if (locked) return;
    audio.playSfx('lantern-select', null);
    setSelectedTale(tale);
    setBursting(true);
    setTimeout(() => navigate(`/story/${tale.id}`), 900);
  };

  const surpriseMe = () => {
    const pool = sequentialMode
      ? lanterns.filter((l) => !l.isLocked)
      : lanterns;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    confirmSelect(pick.tale, false);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #0a0420 0%, #1b1240 45%, #3a2266 80%, #6B3FA0 100%)',
        }}
      />
      <Fireflies count={70} />
      <BanyanTree className="absolute inset-x-0 bottom-0 h-[90%] w-full" />

      {/* top bar */}
      <div className="relative z-20 flex items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="font-display rounded-full bg-black/30 px-4 py-2 text-sm text-[#FFF3DD] backdrop-blur"
        >
          ← Home
        </Link>
        <h1 className="font-display text-xl sm:text-2xl text-[#FFF3DD] drop-shadow-[0_0_15px_rgba(244,166,35,0.5)]">
          The Great Banyan Tree
        </h1>
        <div className="flex gap-2">
          <Link
            to="/grown-ups"
            className="font-display rounded-full bg-black/30 px-3 py-2 text-sm text-[#FFF3DD] backdrop-blur"
          >
            Grown-Ups
          </Link>
          <Link
            to="/settings"
            className="font-display rounded-full bg-black/30 px-3 py-2 text-sm text-[#FFF3DD] backdrop-blur"
          >
            Settings
          </Link>
        </div>
      </div>

      {/* lantern field */}
      <div className="absolute inset-0 z-10">
        {lanterns.map(({ tale, pos, isCompleted, isLocked }, i) => (
          <div key={tale.id} style={{ opacity: isLocked ? 0.35 : 1 }}>
            <Lantern
              x={pos.x}
              y={pos.y}
              color={tale.colorAccent}
              index={i}
              isCompleted={isCompleted}
              isActive={hoveredIndex === i}
              onHover={() => {
                setHoveredIndex(i);
                audio.playSfx('lantern-hover', null);
              }}
              onLeave={() => setHoveredIndex(null)}
              onSelect={() => confirmSelect(tale, isLocked)}
            />
          </div>
        ))}
      </div>

      {/* hover teaser card */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key={hovered.tale.id}
            className="absolute z-30 w-64 -translate-x-1/2 rounded-2xl bg-[#1a1030]/90 p-4 text-center shadow-xl backdrop-blur"
            style={{
              left: `${hovered.pos.x}%`,
              top: `calc(${hovered.pos.y}% + 6%)`,
              border: `1px solid ${hovered.tale.colorAccent}88`,
            }}
            initial={{ opacity: 0, y: -8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.9 }}
            transition={{ duration: 0.18 }}
          >
            <p className="font-display text-sm font-semibold text-[#F4A623]">
              Tale {hovered.tale.order} · {hovered.tale.title}
            </p>
            <p className="mt-1 text-xs italic text-[#FFF3DD]/90">"{hovered.tale.teaser}"</p>
            {hovered.isLocked && (
              <p className="mt-1 text-[10px] uppercase tracking-wide text-[#E1462C]">
                Finish earlier tales first
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Betal — surprise me */}
      <div className="absolute bottom-6 left-6 z-30 flex flex-col items-center gap-2">
        <BetalSprite size={56} onClick={surpriseMe} label="Ask Betal to surprise you with a tale" />
        <span className="font-display text-xs text-[#FFF3DD]/80">Surprise me!</span>
      </div>

      {/* progress trail */}
      <div className="absolute bottom-6 right-6 z-30 rounded-full bg-black/30 px-4 py-2 text-sm text-[#FFF3DD] backdrop-blur">
        {completedCount} of {TALES.length} tales explored
      </div>

      {/* lantern-bursts-into-light transition (brief §9) */}
      <AnimatePresence>
        {bursting && selectedTale && (
          <motion.div
            className="absolute inset-0 z-40"
            style={{
              background: `radial-gradient(circle at ${lanterns.find((l) => l.tale.id === selectedTale.id)?.pos.x}% ${
                lanterns.find((l) => l.tale.id === selectedTale.id)?.pos.y
              }%, ${selectedTale.colorAccent} 0%, transparent 60%)`,
            }}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 6 }}
            transition={{ duration: 0.9, ease: 'easeIn' }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
