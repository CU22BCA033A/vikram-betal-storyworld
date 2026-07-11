import { Howl, Howler } from 'howler';

// Layered audio manager (brief §12/§15): music / ambient / sfx / narration
// as independent, crossfadeable channels. Actual audio assets are added in
// Phase 6 — this manager works fine with zero files loaded (calls no-op).

const SFX_NEXT_POOL = ['sfx-next-1', 'sfx-next-2', 'sfx-next-3', 'sfx-next-4'];

class AudioManager {
  constructor() {
    this.music = null;
    this.ambient = null;
    this.sfxCache = new Map();
    this.nextChimeIndex = 0;
    this.volumes = { music: 0.6, ambient: 0.5, sfx: 0.7, narration: 1 };
    this.muted = false;
  }

  setVolumes(volumes) {
    this.volumes = { ...this.volumes, ...volumes };
    if (this.music) this.music.volume(this.effectiveVolume('music'));
    if (this.ambient) this.ambient.volume(this.effectiveVolume('ambient'));
  }

  setMuted(muted) {
    this.muted = muted;
    Howler.mute(muted);
  }

  effectiveVolume(channel) {
    return this.muted ? 0 : this.volumes[channel] ?? 1;
  }

  playMusic(src, { loop = true, fade = 800 } = {}) {
    if (!src) return;
    const prev = this.music;
    const next = new Howl({ src: [src], loop, volume: 0 });
    next.play();
    next.fade(0, this.effectiveVolume('music'), fade);
    this.music = next;
    if (prev) {
      prev.fade(prev.volume(), 0, fade);
      setTimeout(() => prev.unload(), fade + 50);
    }
  }

  stopMusic({ fade = 600 } = {}) {
    if (!this.music) return;
    this.music.fade(this.music.volume(), 0, fade);
    const toUnload = this.music;
    setTimeout(() => toUnload.unload(), fade + 50);
    this.music = null;
  }

  playAmbient(src, { loop = true, fade = 600 } = {}) {
    if (this.ambient) {
      const prev = this.ambient;
      prev.fade(prev.volume(), 0, fade);
      setTimeout(() => prev.unload(), fade + 50);
      this.ambient = null;
    }
    if (!src) return;
    const next = new Howl({ src: [src], loop, volume: 0 });
    next.play();
    next.fade(0, this.effectiveVolume('ambient'), fade);
    this.ambient = next;
  }

  playSfx(name, src) {
    if (!src) return;
    let howl = this.sfxCache.get(name);
    if (!howl) {
      howl = new Howl({ src: [src], volume: this.effectiveVolume('sfx') });
      this.sfxCache.set(name, howl);
    }
    howl.volume(this.effectiveVolume('sfx'));
    howl.play();
  }

  // Rotates through a pool of 3-4 "Next" chimes so the same sound never
  // plays twice in a row (brief §2/§12).
  playNextChime(sourcesByName) {
    const name = SFX_NEXT_POOL[this.nextChimeIndex % SFX_NEXT_POOL.length];
    this.nextChimeIndex += 1;
    if (sourcesByName?.[name]) this.playSfx(name, sourcesByName[name]);
  }
}

export const audioManager = new AudioManager();
