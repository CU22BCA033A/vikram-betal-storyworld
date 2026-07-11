import { Link, useNavigate } from 'react-router-dom';
import { useStoryStore } from '../store/useStoryStore.js';

export default function Settings() {
  const navigate = useNavigate();
  const settings = useStoryStore((s) => s.settings);
  const updateSettings = useStoryStore((s) => s.updateSettings);
  const introSkipped = useStoryStore((s) => s.introSkipped);
  const setIntroSkipped = useStoryStore((s) => s.setIntroSkipped);

  const replayOriginStory = () => {
    setIntroSkipped(false);
    navigate('/');
  };

  const sliders = [
    { key: 'musicVolume', label: 'Music' },
    { key: 'ambientVolume', label: 'Ambient sounds' },
    { key: 'sfxVolume', label: 'Sound effects' },
    { key: 'narrationVolume', label: 'Narration' },
  ];

  const toggles = [
    { key: 'muted', label: 'Mute all' },
    { key: 'captionsOn', label: 'Captions' },
    { key: 'reducedMotion', label: 'Reduced motion' },
    { key: 'sequentialMode', label: 'Sequential mode (1 → 25 order)' },
    { key: 'justRead', label: '"Just read it" (skip ambient animation)' },
  ];

  return (
    <div className="min-h-screen bg-[#1a1030] px-6 py-10 text-[#FFF3DD]">
      <Link to="/tree" className="text-sm underline">
        ← Back to the Tree
      </Link>
      <h1 className="font-display mt-4 text-3xl font-bold">Settings</h1>

      <div className="mt-8 max-w-md space-y-6">
        {sliders.map(({ key, label }) => (
          <label key={key} className="block">
            <span className="font-display text-sm">{label}</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings[key]}
              onChange={(e) => updateSettings({ [key]: Number(e.target.value) })}
              className="mt-1 w-full"
            />
          </label>
        ))}

        {toggles.map(({ key, label }) => (
          <label key={key} className="flex items-center justify-between font-display text-sm">
            {label}
            <input
              type="checkbox"
              checked={settings[key]}
              onChange={(e) => updateSettings({ [key]: e.target.checked })}
              className="h-5 w-5"
            />
          </label>
        ))}

        <label className="block">
          <span className="font-display text-sm">Language</span>
          <select
            value={settings.language}
            onChange={(e) => updateSettings({ language: e.target.value })}
            className="mt-1 w-full rounded bg-black/30 p-2"
          >
            <option value="en">English</option>
            <option value="hi">Hindi (coming soon)</option>
            <option value="kn">Kannada (coming soon)</option>
          </select>
        </label>

        {introSkipped && (
          <button
            type="button"
            onClick={replayOriginStory}
            className="rounded-full bg-[#F4A623] px-6 py-3 font-display font-semibold text-[#2a1a06]"
          >
            Replay the Origin Story
          </button>
        )}
      </div>
    </div>
  );
}
