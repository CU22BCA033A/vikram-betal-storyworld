import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getTaleById } from '../data/tales.js';
import { useStoryStore } from '../store/useStoryStore.js';

// Placeholder stub for the Riddle Challenge mini-game (brief §11).
// Full celebratory sparkle/chime treatment lands in Phase 2.
export default function RiddleChallenge() {
  const { taleId } = useParams();
  const navigate = useNavigate();
  const tale = getTaleById(taleId);
  const markCompleted = useStoryStore((s) => s.markCompleted);
  const [chosenIndex, setChosenIndex] = useState(null);

  if (!tale) return null;

  const handleChoice = (index) => {
    setChosenIndex(index);
    markCompleted(tale.id);
  };

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-6 bg-[#1a1030] px-6 text-center text-[#FFF3DD]">
      <p className="font-display text-sm uppercase tracking-widest text-[#F4A623]">Betal asks...</p>
      <h1 className="font-display max-w-2xl text-2xl sm:text-4xl font-bold">{tale.riddle.question}</h1>

      {chosenIndex === null ? (
        <div className="flex flex-col gap-3">
          {tale.riddle.choices.map((choice, i) => (
            <button
              key={choice}
              onClick={() => handleChoice(i)}
              className="rounded-full bg-[#F4A623]/90 px-6 py-3 font-display text-[#2a1a06] hover:bg-[#F4A623]"
            >
              {choice}
            </button>
          ))}
        </div>
      ) : (
        <div className="max-w-xl">
          <p className="font-display text-lg text-[#F4A623]">
            Ooh, interesting thinking! Here's what Vikram said...
          </p>
          <p className="mt-3">{tale.riddle.choices[tale.riddle.wiseAnswerIndex]}</p>
          <p className="mt-3 italic text-[#FFF3DD]/80">{tale.riddle.explanation}</p>
          <p className="mt-4 font-display text-[#F4A623]">Moral: {tale.moral}</p>
          <button
            onClick={() => navigate('/tree')}
            className="mt-6 rounded-full bg-[#F4A623] px-8 py-3 font-display font-semibold text-[#2a1a06]"
          >
            Back to the Tree
          </button>
        </div>
      )}
      <Link to="/tree" className="text-xs underline opacity-70">
        Exit to Tree
      </Link>
    </div>
  );
}
