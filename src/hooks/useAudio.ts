"use client";
import { useCallback, useRef } from "react";

export const useAudio = () => {
  const audioContextRef = useRef<AudioContext | null>(null);

  const getContext = (): AudioContext | null => {
    if (typeof window === "undefined") return null;
    try {
      if (!audioContextRef.current) {
        const AudioContextClass =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (AudioContextClass) {
          audioContextRef.current = new AudioContextClass();
        }
      }
      return audioContextRef.current;
    } catch {
      return null;
    }
  };

  const playTone = (
    freq: number,
    type: OscillatorType,
    duration: number,
    volume: number = 0.06
  ) => {
    try {
      const ctx = getContext();
      if (!ctx) return;
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => { });
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.008, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore Web Audio errors so clicks are never blocked
    }
  };

  const playClick = useCallback(() => {
    playTone(1100, "sine", 0.08, 0.04);
    setTimeout(() => playTone(620, "triangle", 0.04, 0.02), 10);
  }, []);

  const playHover = useCallback(() => {
    playTone(780, "sine", 0.03, 0.01);
  }, []);

  const playSuccess = useCallback(() => {
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      setTimeout(() => playTone(freq, "sine", 0.35, 0.04), i * 90);
    });
  }, []);

  const playSwoosh = useCallback(() => {
    try {
      const ctx = getContext();
      if (!ctx) return;
      if (ctx.state === "suspended") ctx.resume().catch(() => { });

      const bufferSize = Math.floor(ctx.sampleRate * 0.4);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(220, ctx.currentTime);
      filter.frequency.linearRampToValueAtTime(1800, ctx.currentTime + 0.18);
      filter.frequency.linearRampToValueAtTime(120, ctx.currentTime + 0.4);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
    } catch {
      // Ignore Web Audio errors
    }
  }, []);

  return { playClick, playHover, playSuccess, playSwoosh };
};
