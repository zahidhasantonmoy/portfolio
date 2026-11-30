"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { FiPlay, FiPause, FiSquare, FiVolume2, FiHeadphones } from "react-icons/fi";

interface ArticleAudioPlayerProps {
  title: string;
  content: string;
  excerpt?: string;
  readTimeMin?: number;
  lang?: "en" | "bn";
}

function sanitizeMarkdown(markdown: string): string {
  if (!markdown) return "";
  let text = markdown;
  text = text.replace(/```[\s\S]*?```/g, " ");
  text = text.replace(/`([^`]+)`/g, "$1");
  text = text.replace(/!\[.*?\]\(.*?\)/g, " ");
  text = text.replace(/\[(.*?)\]\(.*?\)/g, "$1");
  text = text.replace(/<[^>]*>/g, " ");
  text = text.replace(/^#{1,6}\s+/gm, " ");
  text = text.replace(/^>\s+/gm, " ");
  text = text.replace(/^\s*[-*+]\s+/gm, " ");
  text = text.replace(/^\s*\d+\.\s+/gm, " ");
  text = text.replace(/[*_~]{1,3}/g, " ");
  text = text.replace(/https?:\/\/\S+/g, " ");
  text = text.replace(/\s+/g, " ").trim();
  return text;
}

function splitIntoChunks(text: string): string[] {
  if (!text) return [];
  const sentences = text.match(/[^.!?।\n]+[.!?।\n]*/g) || [text];
  const chunks: string[] = [];

  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (!trimmed) continue;

    if (trimmed.length > 250) {
      const parts = trimmed.split(/([,;，、]\s*)/);
      let buffer = "";
      for (const p of parts) {
        if ((buffer + p).length > 200) {
          if (buffer.trim()) chunks.push(buffer.trim());
          buffer = p;
        } else {
          buffer += p;
        }
      }
      if (buffer.trim()) chunks.push(buffer.trim());
    } else {
      chunks.push(trimmed);
    }
  }

  return chunks;
}

const SPEEDS = [1, 1.25, 1.5, 2, 0.8];

export default function ArticleAudioPlayer({
  title,
  content,
  excerpt,
  readTimeMin,
  lang = "en",
}: ArticleAudioPlayerProps) {
  const [isSupported, setIsSupported] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [audioMode, setAudioMode] = useState<"summary" | "full">("summary");
  const [speedIndex, setSpeedIndex] = useState(0);
  const [currentChunkIndex, setCurrentChunkIndex] = useState(0);
  const [chunks, setChunks] = useState<string[]>([]);
  const [voiceName, setVoiceName] = useState<string>("");

  const currentRate = SPEEDS[speedIndex];
  const chunksRef = useRef<string[]>([]);
  const chunkIndexRef = useRef(0);
  const isPlayingRef = useRef(false);
  const rateRef = useRef(1);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  chunksRef.current = chunks;
  chunkIndexRef.current = currentChunkIndex;
  isPlayingRef.current = isPlaying;
  rateRef.current = currentRate;

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setIsSupported(false);
      return;
    }

    synthRef.current = window.speechSynthesis;

    const cleanBody = sanitizeMarkdown(content);
    let allChunks: string[] = [];

    if (audioMode === "summary") {
      const cleanExcerpt = excerpt ? sanitizeMarkdown(excerpt) : "";
      const summaryText = cleanExcerpt.trim()
        ? cleanExcerpt.trim()
        : splitIntoChunks(cleanBody).slice(0, 3).join(" ");
      const intro =
        lang === "bn"
          ? `আর্টিকেল ওভারভিউ: ${title}। মূলভাব: `
          : `Quick audio overview of ${title}. Key takeaways: `;
      allChunks = [intro, ...splitIntoChunks(summaryText)];
    } else {
      const intro = lang === "bn" ? `আর্টিকেল: ${title}।` : `Article: ${title}.`;
      allChunks = [intro, ...splitIntoChunks(cleanBody)];
    }

    setChunks(allChunks);

    const pickVoice = () => {
      if (!synthRef.current) return;
      const voices = synthRef.current.getVoices();
      if (!voices || voices.length === 0) return;

      if (lang === "bn") {
        const bnVoice = voices.find(
          (v) =>
            v.lang.toLowerCase().startsWith("bn") ||
            v.name.toLowerCase().includes("bangla") ||
            v.name.toLowerCase().includes("bengali")
        );
        setVoiceName(bnVoice ? bnVoice.name : "Browser Default");
      } else {
        const enVoice =
          voices.find(
            (v) =>
              (v.lang.toLowerCase().startsWith("en-us") ||
                v.lang.toLowerCase().startsWith("en-gb")) &&
              (v.name.includes("Google") ||
                v.name.includes("Natural") ||
                v.name.includes("Microsoft") ||
                v.name.includes("Samantha"))
          ) || voices.find((v) => v.lang.toLowerCase().startsWith("en"));
        setVoiceName(enVoice ? enVoice.name : "Default Voice");
      }
    };

    pickVoice();
    if (synthRef.current.onvoiceschanged !== undefined) {
      synthRef.current.onvoiceschanged = pickVoice;
    }

    return () => {
      if (synthRef.current) synthRef.current.cancel();
    };
  }, [title, content, excerpt, lang, audioMode]);

  const handleToggleMode = (newMode: "summary" | "full") => {
    if (newMode === audioMode) return;
    if (synthRef.current) synthRef.current.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentChunkIndex(0);
    setAudioMode(newMode);
  };

  const speakChunk = useCallback(
    (index: number) => {
      const synth = synthRef.current;
      if (!synth || index >= chunksRef.current.length) {
        setIsPlaying(false);
        setIsPaused(false);
        setCurrentChunkIndex(0);
        return;
      }

      const text = chunksRef.current[index];
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = rateRef.current;

      const voices = synth.getVoices();
      if (lang === "bn") {
        const bnVoice = voices.find(
          (v) =>
            v.lang.toLowerCase().startsWith("bn") ||
            v.name.toLowerCase().includes("bangla") ||
            v.name.toLowerCase().includes("bengali")
        );
        if (bnVoice) utterance.voice = bnVoice;
        utterance.lang = "bn-BD";
      } else {
        const enVoice =
          voices.find(
            (v) =>
              (v.lang.toLowerCase().startsWith("en-us") ||
                v.lang.toLowerCase().startsWith("en-gb")) &&
              (v.name.includes("Google") ||
                v.name.includes("Natural") ||
                v.name.includes("Microsoft") ||
                v.name.includes("Samantha"))
          ) || voices.find((v) => v.lang.toLowerCase().startsWith("en"));
        if (enVoice) utterance.voice = enVoice;
        utterance.lang = "en-US";
      }

      utterance.onend = () => {
        if (!isPlayingRef.current) return;
        const nextIdx = index + 1;
        setCurrentChunkIndex(nextIdx);
        speakChunk(nextIdx);
      };

      utterance.onerror = () => {
        if (isPlayingRef.current) {
          const nextIdx = index + 1;
          setCurrentChunkIndex(nextIdx);
          speakChunk(nextIdx);
        }
      };

      synth.speak(utterance);
    },
    [lang]
  );

  const handlePlay = () => {
    const synth = synthRef.current;
    if (!synth) return;

    if (isPaused) {
      synth.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }

    synth.cancel();
    setIsPlaying(true);
    setIsPaused(false);
    speakChunk(currentChunkIndex);
  };

  const handlePause = () => {
    const synth = synthRef.current;
    if (!synth) return;
    synth.pause();
    setIsPaused(true);
    setIsPlaying(false);
  };

  const handleStop = () => {
    const synth = synthRef.current;
    if (!synth) return;
    synth.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentChunkIndex(0);
  };

  const handleToggleSpeed = () => {
    const nextIdx = (speedIndex + 1) % SPEEDS.length;
    setSpeedIndex(nextIdx);

    if (isPlaying && synthRef.current) {
      synthRef.current.cancel();
      rateRef.current = SPEEDS[nextIdx];
      speakChunk(currentChunkIndex);
    }
  };

  if (!isSupported) return null;

  const progressPercent =
    chunks.length > 0 ? Math.round((currentChunkIndex / chunks.length) * 100) : 0;

  const t = {
    title: lang === "bn" ? "অডিও ওভারভিউ ও ন্যারেশন" : "Audio Overview & Narration",
    summaryMode: lang === "bn" ? "১ মিনিট সারসংক্ষেপ" : "1-Min Summary",
    fullMode: lang === "bn" ? "সম্পূর্ণ আর্টিকেল" : "Full Article",
    playing: lang === "bn" ? "চলছে..." : "Playing...",
    paused: lang === "bn" ? "পজ করা হয়েছে" : "Paused",
    ready:
      audioMode === "summary"
        ? lang === "bn"
          ? "~১ মিনিট কুইক ওভারভিউ"
          : "~1 min quick overview"
        : lang === "bn"
          ? `${readTimeMin ? `${readTimeMin} মিনিট শোনা` : "শুনতে প্লে করুন"}`
          : `${readTimeMin ? `~${readTimeMin} min listen` : "Ready to play"}`,
    speed: `${currentRate}x`,
    stop: lang === "bn" ? "বন্ধ" : "Stop",
  };

  return (
    <div
      className="my-8 relative overflow-hidden rounded-2xl border border-[var(--border-strong)] p-4 sm:p-5 shadow-card"
      style={{ background: "var(--bg-surface)" }}
    >
      {/* Mode Selector Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[var(--border)]">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleToggleMode("summary")}
            className={`px-3 py-1 rounded-lg font-mono text-xs font-semibold transition-all border ${
              audioMode === "summary"
                ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent"
                : "bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border)] hover:text-[var(--text-primary)]"
            }`}
          >
            {t.summaryMode}
          </button>
          <button
            type="button"
            onClick={() => handleToggleMode("full")}
            className={`px-3 py-1 rounded-lg font-mono text-xs font-semibold transition-all border ${
              audioMode === "full"
                ? "bg-[var(--accent-primary)] text-[var(--accent-on-primary)] border-transparent"
                : "bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border)] hover:text-[var(--text-primary)]"
            }`}
          >
            {t.fullMode}
          </button>
        </div>

        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold">
          <FiHeadphones className="w-3 h-3" aria-hidden="true" />
          <span>TTS Audio</span>
        </span>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 relative z-10">
        <div className="flex items-center gap-3.5 min-w-0">
          <button
            type="button"
            onClick={isPlaying ? handlePause : handlePlay}
            aria-label={isPlaying ? "Pause audio narration" : "Play audio narration"}
            className="w-11 h-11 rounded-2xl bg-[var(--accent-primary)] text-[var(--accent-on-primary)] flex items-center justify-center shadow-sm hover:brightness-110 active:scale-95 transition-all flex-shrink-0 cursor-pointer"
          >
            {isPlaying ? <FiPause className="w-4 h-4" /> : <FiPlay className="w-4 h-4 ml-0.5" />}
          </button>

          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-[var(--text-primary)] truncate">
              {t.title}
            </p>
            <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-secondary)] mt-0.5">
              {isPlaying ? (
                <span className="inline-flex items-center gap-1.5 text-[var(--accent-primary)] font-semibold">
                  <span className="flex items-end gap-[2px] h-3">
                    <span className="w-0.5 h-full bg-[var(--accent-primary)] rounded-full animate-pulse" />
                    <span className="w-0.5 h-2/3 bg-[var(--accent-primary)] rounded-full animate-pulse" />
                    <span className="w-0.5 h-full bg-[var(--accent-primary)] rounded-full animate-pulse" />
                  </span>
                  <span>{t.playing}</span>
                </span>
              ) : isPaused ? (
                <span className="text-amber-500 font-semibold">{t.paused}</span>
              ) : (
                <span>{t.ready}</span>
              )}

              {voiceName && (
                <>
                  <span>&middot;</span>
                  <span className="truncate max-w-[140px] text-[var(--text-muted)]">
                    {voiceName}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-[var(--border)]">
          {(isPlaying || isPaused) && (
            <button
              type="button"
              onClick={handleStop}
              title={t.stop}
              aria-label={t.stop}
              className="p-2 rounded-xl border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 transition-colors"
            >
              <FiSquare className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={handleToggleSpeed}
            title="Adjust narration speed"
            className="btn-ghost px-3 py-1.5 font-mono text-xs"
          >
            <FiVolume2 className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>{t.speed}</span>
          </button>

          <span className="font-mono text-xs text-[var(--text-muted)] min-w-[36px] text-right">
            {progressPercent}%
          </span>
        </div>
      </div>

      {(isPlaying || isPaused || progressPercent > 0) && (
        <div
          className="mt-3.5 w-full rounded-full h-1.5 overflow-hidden"
          style={{ background: "var(--bg-surface-elevated)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%`, background: "var(--accent-primary)" }}
          />
        </div>
      )}
    </div>
  );
}
