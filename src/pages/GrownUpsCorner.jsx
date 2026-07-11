import { Link } from 'react-router-dom';
import { TALES } from '../data/tales.js';

// Brief §17: one short paragraph per tale on its real origin and moral,
// for parents/teachers. No ads, no external links, no data collection.
export default function GrownUpsCorner() {
  return (
    <div className="min-h-screen bg-[#FFF3DD] px-6 py-10 text-[#1a1030]">
      <Link to="/tree" className="text-sm underline">
        ← Back to the Tree
      </Link>
      <h1 className="font-display mt-4 text-3xl font-bold">Grown-Ups' Corner</h1>
      <p className="mt-2 max-w-2xl text-sm text-[#1a1030]/80">
        These 25 tales are adapted from the <em>Vetala Panchavimshati</em> (also known as
        "Baital Pachisi" — "twenty-five tales of Betal"), a centuries-old Sanskrit
        story cycle. Adaptations here are softened for ages 5–12: see each tale below
        for its moral.
      </p>

      <div className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
        {TALES.map((tale) => (
          <div key={tale.id} className="rounded-xl border border-[#1a1030]/15 p-4">
            <p className="font-display text-sm font-semibold">
              {tale.order}. {tale.title}
            </p>
            <p className="mt-1 text-sm text-[#1a1030]/80">{tale.summary}</p>
            <p className="mt-2 text-sm font-medium italic">Moral: {tale.moral}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
