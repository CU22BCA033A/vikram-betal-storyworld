import { useEffect } from 'react';
import { audioManager } from './audioManager';
import { useStoryStore } from '../store/useStoryStore';

// Keeps the Howler-based audio manager in sync with settings state, and
// exposes the manager's playback methods to components.
export function useAudio() {
  const settings = useStoryStore((s) => s.settings);

  useEffect(() => {
    audioManager.setVolumes({
      music: settings.musicVolume,
      ambient: settings.ambientVolume,
      sfx: settings.sfxVolume,
      narration: settings.narrationVolume,
    });
    audioManager.setMuted(settings.muted);
  }, [settings.musicVolume, settings.ambientVolume, settings.sfxVolume, settings.narrationVolume, settings.muted]);

  return audioManager;
}
