import { useParams, Link } from 'react-router-dom';
import { getTaleById } from '../data/tales.js';
import { MOODS } from '../data/moods.js';

// Placeholder stub — the full scene-by-scene Story Player engine (brief §10)
// is Phase 2 work. This exists only so selecting a lantern in the Hub
// (Phase 1) has somewhere real to land.
export default function StoryPlayer() {
  const { taleId } = useParams();
  const tale = getTaleById(taleId);

  if (!tale) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 bg-[#0a0420] text-[#FFF3DD]">
        <p className="font-display text-xl">That tale hasn't been found in the tree yet.</p>
        <Link to="/tree" className="underline">
          Back to the Banyan Tree
        </Link>
      </div>
    );
  }

  const mood = MOODS[tale.moodTag];

  return (
    <div className="relative flex h-screen flex-col items-center justify-center gap-6 px-6 text-center" style={{ background: mood.gradient }}>
      <Link to="/tree" className="absolute left-6 top-6 rounded-full bg-black/30 px-4 py-2 text-sm text-[#FFF3DD] backdrop-blur">
        ← Tree
      </Link>
      <p className="font-display text-sm uppercase tracking-widest text-[#FFF3DD]/70">
        Tale {tale.order}
      </p>
      <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#FFF3DD]">{tale.title}</h1>
      <p className="max-w-xl text-[#FFF3DD]/90">{tale.summary}</p>
      <p className="max-w-xl italic text-[#F4A623]">Coming soon: the full scene-by-scene telling.</p>
      <Link
        to={`/story/${tale.id}/riddle`}
        className="mt-4 rounded-full bg-[#F4A623] px-8 py-3 font-display font-semibold text-[#2a1a06]"
      >
        Skip to Betal's Riddle →
      </Link>
    </div>
  );
}
