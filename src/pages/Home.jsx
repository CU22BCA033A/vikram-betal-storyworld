import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Fireflies from '../components/Fireflies.jsx';
import BanyanTree from '../components/BanyanTree.jsx';
import { useStoryStore } from '../store/useStoryStore.js';
import { useAudio } from '../audio/useAudio.js';

export default function Home() {
  const navigate = useNavigate();
  const unlockAudio = useStoryStore((s) => s.unlockAudio);
  const audio = useAudio();
  const [entering, setEntering] = useState(false);

  const handleEnter = () => {
    // The user gesture that unlocks browser audio autoplay (brief §8).
    unlockAudio();
    audio.playMusic(null); // wired for Phase 6 asset drop-in; no-ops without a src
    setEntering(true);
    setTimeout(() => navigate('/tree'), 750);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Twilight sky gradient (violet -> marigold at horizon), brief §8 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #1a0e38 0%, #3a1f5c 35%, #6B3FA0 62%, #c9762f 85%, #F4A623 100%)',
        }}
      />

      <Fireflies count={55} />

      <BanyanTree className="absolute inset-x-0 bottom-0 h-[85%] w-full opacity-95" />

      {/* Vikram + Betal silhouette drifting across the base */}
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
      </div>

      <AnimatePresence>
        {entering && (
          <motion.div
            className="absolute inset-0 z-20 bg-[#F4A623]"
            initial={{ opacity: 0, scale: 0.2, borderRadius: '50%' }}
            animate={{ opacity: 1, scale: 3, borderRadius: '0%' }}
            transition={{ duration: 0.75, ease: 'easeIn' }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
