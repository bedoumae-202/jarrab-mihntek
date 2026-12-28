import { useEffect, useRef, useState } from 'react';

// Soothing uplifting progression: Fmaj7 -> Cmaj7 -> Am7 -> G6 (Hz)
const CHORDS: number[][] = [
  [174.61, 220.0, 261.63, 329.63],
  [130.81, 196.0, 246.94, 329.63],
  [110.0, 164.81, 196.0, 261.63],
  [196.0, 246.94, 293.66, 329.63],
];

// Gentle C-major pentatonic shimmer notes for delicate chimes
const CHIME_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

/**
 * Pure Web Audio API calm ambient soundscape (zero external audio files).
 * Smooth warm pads + faint echo-washed chimes with gentle fade-in/out.
 */
export function useAmbientMusic() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const delayRef = useRef<DelayNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const chimeTimerRef = useRef<number | null>(null);
  const chordIdxRef = useRef(0);
  const activeNodesRef = useRef<Set<OscillatorNode>>(new Set());

  const stopTimers = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (chimeTimerRef.current !== null) {
      window.clearInterval(chimeTimerRef.current);
      chimeTimerRef.current = null;
    }
  };

  const playPadChord = () => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;

    const chord = CHORDS[chordIdxRef.current % CHORDS.length];
    chordIdxRef.current += 1;
    const now = ctx.currentTime;
    const dur = 9.2;

    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.value = freq;
      sub.type = 'triangle';
      sub.frequency.value = freq * 1.003; // gentle natural warmth

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(380, now);
      filter.frequency.linearRampToValueAtTime(620, now + dur * 0.45);
      filter.frequency.linearRampToValueAtTime(360, now + dur);

      const peak = 0.042 / (i === 0 ? 0.9 : 1.25);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 2.6);
      gain.gain.setValueAtTime(peak * 0.92, now + dur - 3.0);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(filter);
      sub.connect(filter);
      filter.connect(gain);
      gain.connect(master);

      activeNodesRef.current.add(osc);
      activeNodesRef.current.add(sub);
      osc.onended = () => activeNodesRef.current.delete(osc);
      sub.onended = () => activeNodesRef.current.delete(sub);

      osc.start(now);
      sub.start(now);
      osc.stop(now + dur + 0.15);
      sub.stop(now + dur + 0.15);
    });
  };

  const playChime = () => {
    const ctx = ctxRef.current;
    const delay = delayRef.current;
    const master = masterRef.current;
    if (!ctx || !delay || !master) return;

    const note = CHIME_NOTES[Math.floor(Math.random() * CHIME_NOTES.length)];
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.value = note;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.026, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

    osc.connect(gain);
    gain.connect(master);
    gain.connect(delay);

    activeNodesRef.current.add(osc);
    osc.onended = () => activeNodesRef.current.delete(osc);

    osc.start(now);
    osc.stop(now + 3.5);
  };

  const start = async () => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      const lowpass = ctx.createBiquadFilter();
      const delay = ctx.createDelay(1.2);
      const feedback = ctx.createGain();
      const wet = ctx.createGain();

      lowpass.type = 'lowpass';
      lowpass.frequency.value = 1850;
      master.gain.value = 0.0001;

      delay.delayTime.value = 0.48;
      feedback.gain.value = 0.38;
      wet.gain.value = 0.32;

      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(wet);
      wet.connect(lowpass);

      master.connect(lowpass);
      lowpass.connect(ctx.destination);

      ctxRef.current = ctx;
      masterRef.current = master;
      delayRef.current = delay;
    }

    const ctx = ctxRef.current;
    const master = masterRef.current!;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
    master.gain.exponentialRampToValueAtTime(0.75, now + 1.4);

    stopTimers();
    playPadChord();
    setTimeout(() => {
      if (timerRef.current !== null) playChime();
    }, 900);
    timerRef.current = window.setInterval(playPadChord, 7800);
    chimeTimerRef.current = window.setInterval(() => {
      if (Math.random() > 0.22) playChime();
    }, 2800);
    setPlaying(true);
  };

  const stop = () => {
    stopTimers();
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
      window.setTimeout(() => {
        if (!timerRef.current && ctx.state === 'running') {
          ctx.suspend().catch(() => {});
        }
      }, 720);
    }
    setPlaying(false);
  };

  const toggle = () => {
    if (playing) stop();
    else void start();
  };

  useEffect(() => {
    return () => {
      stopTimers();
      activeNodesRef.current.forEach((n) => {
        try {
          n.stop();
        } catch {
          // ignore already stopped
        }
      });
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  return { playing, toggle };
}
