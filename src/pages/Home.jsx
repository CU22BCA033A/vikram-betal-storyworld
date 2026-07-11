import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Fireflies from '../components/Fireflies.jsx';
import BanyanTree from '../components/BanyanTree.jsx';
import BetalSprite from '../components/BetalSprite.jsx';
import { useStoryStore } from '../store/useStoryStore.js';
import { useAudio } from '../audio/useAudio.js';

// The Origin Sequence (brief §8) — five short scene-beats told in the same
// language every tale inside the site uses, so a first-time visitor learns
// how the site "speaks" (scene -> narration -> Next) before picking a tale.
const BEATS = [
  {
    id: 'ujjain',
    gradient: 'linear-gradient(180deg, #F4A623 0%, #d9862a 45%, #5c3510 100%)',
    text: 'Long ago, in the golden city of Ujjain, there lived a king unlike any other — brave, endlessly fair, and loved by everyone who brought him a problem to solve.',
  },
  {
    id: 'fruit',
    gradient: 'linear-gradient(180deg, #3a1d0a 0%, #6e3b12 50%, #F4A623 100%)',
    text: 'Every day, a mysterious hooded visitor arrived with a single fruit for the king. One day, the fruit split open in his hands — and out tumbled a glittering ruby. Every fruit, it turned out, held one.',
    showFruit: true,
  },
  {
    id: 'invitation',
    gradient: 'linear-gradient(180deg, #1a0e38 0%, #3a1f5c 55%, #6B3FA0 100%)',
    text: "The visitor asked for the king's help with one task — a task only he could do, on the next moonless night, beneath an ancient tree at the edge of the old forest.",
    showHood: true,
  },
  {
    id: 'betal',
    gradient: 'linear-gradient(180deg, #0a0420 0%, #1b1240 45%, #3a2266 100%)',
    text: "Moonlight. Mist. Fireflies drifting through the dark. The great tree began to glow — and down from its branches spiraled a small, glowing spirit, grinning ear to ear. “I'm Betal,” he said. “I'll go along quietly... but only if you can out-think me. Story after story.”",
    showTree: true,
    showBetal: true,
  },
  {
    id: 'bridge',
    gradient: 'linear-gradient(180deg, #0a0420 0%, #1b1240 45%, #3a2266 80%, #6B3FA0 100%)',
    text: 'And so, night after night, Betal told King Vikram a story — twenty-five of them, each ending in a puzzle only the wisest king could solve.',
    showTree: true,
    showBetal: true,
    isBridge: true,
  },
];

export default function Home() {
  const navigate = useNavigate();
  const unlockAudio = useStoryStore((s) => s.unlockAudio);
  const introSkipped = useStoryStore((s) => s.introSkipped);
  const setIntroSkipped = useStoryStore((s) => s.setIntroSkipped);
  const audio = useAudio();

  const [phase, setPhase] = useState('title'); // 'title' | 'beat' | 'leaving'
  const [beatIndex, setBeatIndex] = useState(0);

  const goToTree = () => {
    setPhase('leaving');
    setTimeout(() => navigate('/tree'), 750);
  };

  const handleEnter = () => {
    // The user gesture that unlocks browser audio autoplay (brief §8).
    unlockAudio();
    audio.playMusic(null); // wired for Phase 6 asset drop-in; no-ops without a src
    if (introSkipped) {
      goToTree();
    } else {
      setPhase('beat');
      setBeatIndex(0);
    }
  };

  const handleNext = () => {
    audio.playNextChime(null);
    if (beatIndex < BEATS.length - 1) {
      setBeatIndex((i) => i + 1);
    } else {
      goToTree();
    }
  };

  const handleSkipIntro = () => {
    setIntroSkipped(true);
    goToTree();
  };

  const beat = BEATS[beatIndex];

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <AnimatePresence mode="wait">
        {phase === 'title' && (
          <motion.div
            key="title"
            className="absolute inset-0"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, #1a0e38 0%, #3a1f5c 35%, #6B3FA0 62%, #c9762f 85%, #F4A623 100%)',
              }}
            />
            <Fireflies count={55} />
            <BanyanTree className="absolute inset-x-0 bottom-0 h-[85%] w-full opacity-95" />

            <motion.div
              className="absolute bottom-[6%] flex items-center gap-2"
              initial={{ left: '-10%' }}
              animate={{ left: '105%' }}
              transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            >
              <div className="relative">
                <div className="h-24 w-10 rounded-t-full bg-[#0a0410]/80" />
                <div className="absolute -top-3 -right-2 h-5 w-5 rounded-full bg-[#6B3FA0]/90 shadow-[0_0_10px_4px_rgba(107,63,160,0.7)]" />
              </div>
            </motion.div>

            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
              <motion.h1
                className="font-display text-5xl sm:text-7xl font-bold tracking-wide text-[#FFF3DD] drop-shadow-[0_0_25px_rgba(244,166,35,0.45)]"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                Vikram &amp; Betal
              </motion.h1>
              <p className="mt-3 font-display text-lg sm:text-2xl text-[#F4A623]">
                The Enchanted Banyan Tree
              </p>

              <motion.button
                type="button"
                onClick={handleEnter}
                className="mt-12 rounded-full bg-[#F4A623] px-10 py-4 font-display text-xl font-semibold text-[#2a1a06] shadow-[0_0_35px_rgba(244,166,35,0.6)]"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
              >
                Enter the Kingdom
              </motion.button>

              {introSkipped && (
                <p className="mt-4 font-display text-xs text-[#FFF3DD]/60">
                  Skipping straight to the tree — replay the origin story anytime from Settings.
                </p>
              )}
            </div>
          </motion.div>
        )}

        {phase === 'beat' && (
          <motion.div
            key={`beat-${beat.id}`}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute inset-0" style={{ background: beat.gradient }} />
            <Fireflies count={beat.showTree ? 60 : 25} />

            {beat.showTree && (
              <BanyanTree className="absolute inset-x-0 bottom-0 h-[85%] w-full opacity-95" />
            )}

            {beat.showHood && (
              <div className="absolute bottom-[8%] left-1/2 -translate-x-1/2" aria-hidden="true">
                <div
                  className="h-40 w-32"
                  style={{
                    background: 'linear-gradient(180deg, #2a1a1a 0%, #150c0c 100%)',
                    clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                  }}
                />
              </div>
            )}

            {beat.showFruit && (
              <motion.div
                className="absolute left-1/2 top-[38%] -translate-x-1/2 rounded-full"
                style={{
                  width: 30,
                  height: 30,
                  background: 'radial-gradient(circle at 35% 30%, #ff8f7a 0%, #E1462C 60%, #7a1f10 100%)',
                  boxShadow: '0 0 30px 10px rgba(225,70,44,0.6)',
                }}
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              />
            )}

            {beat.showBetal && (
              <motion.div
                className="absolute left-1/2 top-[22%] -translate-x-1/2"
                initial={{ y: -80, opacity: 0, rotate: -20 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ duration: 1, ease: 'easeOut' }}
              >
                <BetalSprite size={70} />
              </motion.div>
            )}

            <div className="relative z-10 flex h-full flex-col items-center justify-end gap-8 px-6 pb-20 text-center">
              <motion.p
                key={beat.id}
                className="font-display max-w-2xl text-lg sm:text-2xl text-[#FFF3DD] drop-shadow-[0_0_15px_rgba(0,0,0,0.6)]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {beat.text}
              </motion.p>

              {beat.isBridge && (
                <motion.p
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#F4A623]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  "Which story would you like to read?"
                </motion.p>
              )}

              <motion.button
                type="button"
                onClick={handleNext}
                className="rounded-full bg-[#F4A623] px-8 py-3 font-display text-lg font-semibold text-[#2a1a06] shadow-[0_0_25px_rgba(244,166,35,0.5)]"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
              >
                {beat.isBridge ? 'Enter the Tree' : 'Next'}
              </motion.button>
            </div>

            <button
              type="button"
              onClick={handleSkipIntro}
              className="absolute right-6 top-6 z-20 rounded-full bg-black/30 px-4 py-2 font-display text-xs text-[#FFF3DD]/80 backdrop-blur"
            >
              Skip Intro
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === 'leaving' && (
          <motion.div
            className="absolute inset-0 z-30 bg-[#F4A623]"
            initial={{ opacity: 0, scale: 0.2, borderRadius: '50%' }}
            animate={{ opacity: 1, scale: 3, borderRadius: '0%' }}
            transition={{ duration: 0.75, ease: 'easeIn' }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
