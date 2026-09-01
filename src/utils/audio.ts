// Lightweight Web Audio API sound generator for notifications

class SoundEffects {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Play pleasant chime for new order broadcast (Rapido / Swiggy style alert)
  playOrderAlert() {
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      
      // Chime sequence
      [
        { freq: 587.33, start: 0, dur: 0.15 }, // D5
        { freq: 880.00, start: 0.15, dur: 0.25 }, // A5
        { freq: 1174.66, start: 0.35, dur: 0.35 } // D6
      ].forEach(note => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(note.freq, now + note.start);
        
        gain.gain.setValueAtTime(0.3, now + note.start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + note.start + note.dur);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now + note.start);
        osc.stop(now + note.start + note.dur);
      });
    } catch {
      // Audio playback fails gracefully if user hasn't interacted yet
    }
  }

  // Play crisp positive confirmation sound
  playSuccess() {
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      [
        { freq: 523.25, start: 0, dur: 0.12 }, // C5
        { freq: 659.25, start: 0.1, dur: 0.12 }, // E5
        { freq: 783.99, start: 0.2, dur: 0.25 }  // G5
      ].forEach(note => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.freq, now + note.start);
        
        gain.gain.setValueAtTime(0.25, now + note.start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + note.start + note.dur);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(now + note.start);
        osc.stop(now + note.start + note.dur);
      });
    } catch {}
  }
}

export const soundEffects = new SoundEffects();
