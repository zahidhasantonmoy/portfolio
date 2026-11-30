"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiSend,
  FiRotateCcw,
  FiChevronDown,
  FiCopy,
  FiCheck,
  FiMic,
  FiVolume2,
  FiVolumeX,
  FiMessageSquare,
  FiFileText,
  FiMail,
} from "react-icons/fi";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content:
    "Hi there! I'm **Tonmoy AI**, Zahid's personal AI assistant. Ask me anything about his 9+ projects, skills, tech stack, blog articles, dev journals, or how to hire him! (বাংলা ও ইংরেজিতে কথা বলতে পারি)",
};

const SUGGESTIONS = [
  "Email & Phone Number",
  "Top Projects (Flexpath & AI)",
  "Education & University (BUBT)",
  "Full Tech Stack & Skills",
  "Request Resume / Contact",
  "বাংলায় তথ্য জানতে চাই",
];

export default function ResumeChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [showPrompts, setShowPrompts] = useState(true);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [speechLang, setSpeechLang] = useState<"en-US" | "bn-BD">("en-US");
  const [speechSupported, setSpeechSupported] = useState(false);
  const [ttsSupported, setTtsSupported] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRec =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      setSpeechSupported(!!SpeechRec);
      if ("speechSynthesis" in window) {
        setTtsSupported(true);
      }
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasOpened(true);
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [isOpen, messages]);

  const handleSend = async (contentToSend?: string) => {
    const text = (contentToSend || input).trim();
    if (!text || isLoading) return;

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingIdx(null);

    const newMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    if (!contentToSend) setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();
      if (data.reply) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
      } else {
        throw new Error("No reply received");
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I couldn't reach the server right now. Please try asking again in a moment, or feel free to contact Zahid directly via the [Contact Form](#contact) or on [LinkedIn](https://www.linkedin.com/in/zahidhasantonmoy/)!",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingIdx(null);
    setMessages([INITIAL_MESSAGE]);
  };

  const cleanTextForSpeech = (raw: string): string => {
    return raw
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/!\[.*?\]\(.*?\)/g, " ")
      .replace(/\[(.*?)\]\(.*?\)/g, "$1")
      .replace(/[*_~#]/g, " ")
      .replace(/https?:\/\/\S+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };

  const toggleSpeak = (text: string, idx: number) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    const synth = window.speechSynthesis;

    if (speakingIdx === idx) {
      synth.cancel();
      setSpeakingIdx(null);
      return;
    }

    synth.cancel();

    const clean = cleanTextForSpeech(text);
    if (!clean) return;

    const utterance = new SpeechSynthesisUtterance(clean);
    const isBengali = /[\u0980-\u09FF]/.test(clean);

    const voices = synth.getVoices();
    if (isBengali) {
      utterance.lang = "bn-BD";
      const bnVoice = voices.find(
        (v) =>
          v.lang.toLowerCase().startsWith("bn") ||
          v.name.toLowerCase().includes("bangla") ||
          v.name.toLowerCase().includes("bengali")
      );
      if (bnVoice) utterance.voice = bnVoice;
    } else {
      utterance.lang = "en-US";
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
    }

    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onend = () => setSpeakingIdx(null);
    utterance.onerror = () => setSpeakingIdx(null);

    setSpeakingIdx(idx);
    synth.speak(utterance);
  };

  const copyMessage = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 2000);
    } catch {
      // ignore
    }
  };

  const toggleListening = () => {
    if (!speechSupported) return;

    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    try {
      const SpeechRec =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRec();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = speechLang;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const renderMessageContent = (text: string, isUser: boolean) => {
    const parts = text.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong
            key={index}
            className={
              isUser ? "font-bold underline" : "font-semibold text-[var(--accent-primary)]"
            }
          >
            {part.slice(2, -2)}
          </strong>
        );
      }
      const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
      if (linkMatch) {
        const linkText = linkMatch[1];
        const href = linkMatch[2];
        const isInternalAnchor = href.startsWith("#");
        const isDirectAction = href.startsWith("mailto:") || href.startsWith("tel:");

        if (isInternalAnchor) {
          return (
            <a
              key={index}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                  target.scrollIntoView({ behavior: "smooth" });
                  setIsOpen(false);
                }
              }}
              className="text-[var(--accent-primary)] hover:underline font-semibold cursor-pointer"
            >
              {linkText}
            </a>
          );
        }

        return (
          <a
            key={index}
            href={href}
            target={isDirectAction ? undefined : "_blank"}
            rel={isDirectAction ? undefined : "noopener noreferrer"}
            className="text-[var(--accent-primary)] hover:underline font-semibold"
          >
            {linkText}
          </a>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <aside
      aria-label="AI Assistant"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end print:hidden"
    >
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.2 }}
            className="w-[calc(100vw-32px)] sm:w-[400px] h-[530px] max-h-[82vh] rounded-3xl border border-[var(--border-strong)] shadow-2xl flex flex-col overflow-hidden mb-3 backdrop-blur-xl"
            style={{ background: "var(--bg-surface)", color: "var(--text-primary)" }}
          >
            {/* Header */}
            <div
              className="px-4 py-3.5 flex items-center justify-between border-b border-[var(--border)]"
              style={{ background: "var(--bg-base)" }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative flex-shrink-0">
                  <div className="w-9 h-9 rounded-xl overflow-hidden border border-[var(--border-strong)]">
                    <img
                      src="/images/portrait-cafe.jpg"
                      alt="Tonmoy AI"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-[var(--bg-base)]" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)]">
                      Tonmoy AI
                    </h3>
                    <span className="font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent-primary)] font-bold">
                      Assistant
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                    Ask about projects, stack &amp; hiring
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset conversation"
                  className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-surface)] transition-colors"
                  aria-label="Reset conversation"
                >
                  <FiRotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== "undefined" && "speechSynthesis" in window) {
                      window.speechSynthesis.cancel();
                    }
                    setSpeakingIdx(null);
                    setIsOpen(false);
                  }}
                  title="Minimize"
                  className="p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-surface)] transition-colors"
                  aria-label="Minimize chat window"
                >
                  <FiChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Message Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {messages.map((m, idx) => {
                const isUser = m.role === "user";
                return (
                  <div key={idx} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                    <div
                      style={
                        isUser
                          ? {
                              background: "var(--accent-primary)",
                              color: "var(--accent-on-primary)",
                            }
                          : {
                              background: "var(--bg-base)",
                              color: "var(--text-primary)",
                            }
                      }
                      className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                        isUser
                          ? "rounded-tr-sm font-medium"
                          : "border border-[var(--border)] rounded-tl-sm"
                      }`}
                    >
                      <div className="whitespace-pre-wrap">
                        {renderMessageContent(m.content, isUser)}
                      </div>

                      {!isUser && (
                        <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-[var(--border)] text-[10px] text-[var(--text-muted)]">
                          <span className="font-mono text-[9px] uppercase tracking-wider">
                            Tonmoy AI
                          </span>

                          <div className="flex items-center gap-1.5">
                            {ttsSupported && (
                              <button
                                type="button"
                                onClick={() => toggleSpeak(m.content, idx)}
                                title={
                                  speakingIdx === idx ? "Stop speaking" : "Listen to response"
                                }
                                className={`inline-flex items-center gap-1 font-mono text-[10px] px-1.5 py-0.5 rounded transition-colors ${
                                  speakingIdx === idx
                                    ? "text-rose-500 bg-rose-500/10 font-semibold"
                                    : "text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
                                }`}
                              >
                                {speakingIdx === idx ? (
                                  <>
                                    <FiVolumeX className="w-3 h-3" />
                                    <span>Stop</span>
                                  </>
                                ) : (
                                  <>
                                    <FiVolume2 className="w-3 h-3" />
                                    <span>Listen</span>
                                  </>
                                )}
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => copyMessage(m.content, idx)}
                              title="Copy answer"
                              className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)] hover:text-[var(--accent-primary)] px-1.5 py-0.5 rounded transition-colors"
                            >
                              {copiedIdx === idx ? (
                                <>
                                  <FiCheck className="w-3 h-3 text-[var(--accent-primary)]" />
                                  <span className="text-[var(--accent-primary)] font-semibold">
                                    Copied
                                  </span>
                                </>
                              ) : (
                                <>
                                  <FiCopy className="w-3 h-3" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex justify-start">
                  <div
                    className="border border-[var(--border)] rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5"
                    style={{ background: "var(--bg-base)" }}
                  >
                    <span className="w-1.5 h-1.5 bg-[var(--accent-primary)] rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-[var(--accent-primary)] rounded-full animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 bg-[var(--accent-primary)] rounded-full animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts & Direct Actions */}
            <div
              className="border-t border-[var(--border)] flex flex-col"
              style={{ background: "var(--bg-base)" }}
            >
              <div className="flex items-center justify-between px-3.5 pt-2 pb-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                  Quick Prompts
                </span>
                <button
                  type="button"
                  onClick={() => setShowPrompts(!showPrompts)}
                  className="font-mono text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)] px-1.5 py-0.5 rounded"
                >
                  {showPrompts ? "Hide" : "Show"}
                </button>
              </div>

              {showPrompts && (
                <div className="px-3.5 pb-2.5 pt-1 flex gap-1.5 overflow-x-auto whitespace-nowrap text-[11px]">
                  {SUGGESTIONS.map((chip, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSend(chip)}
                      disabled={isLoading}
                      className="px-2.5 py-1 rounded-lg border border-[var(--border)] hover:border-[var(--accent-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors flex-shrink-0 font-mono text-[10px]"
                      style={{ background: "var(--bg-surface)" }}
                    >
                      {chip}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        window.dispatchEvent(
                          new CustomEvent("open-resume-drawer", {
                            detail: { purpose: "Recruiter Outreach" },
                          })
                        );
                      }
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--accent-secondary)]/40 bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)] font-mono text-[10px] font-semibold flex-shrink-0"
                  >
                    <FiFileText className="w-3 h-3" />
                    <span>Request Resume</span>
                  </button>

                  <a
                    href="#contact"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--accent-primary)]/40 bg-[var(--accent-soft)] text-[var(--accent-primary)] font-mono text-[10px] font-semibold flex-shrink-0"
                  >
                    <FiMail className="w-3 h-3" />
                    <span>Contact</span>
                  </a>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (isListening && recognitionRef.current) {
                  recognitionRef.current.stop();
                  setIsListening(false);
                }
                handleSend();
              }}
              className="p-2.5 border-t border-[var(--border)] flex items-center gap-1.5"
              style={{ background: "var(--bg-surface)" }}
            >
              {speechSupported && (
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    type="button"
                    onClick={toggleListening}
                    disabled={isLoading}
                    title={
                      isListening
                        ? "Stop voice input"
                        : `Voice input (${speechLang === "en-US" ? "English" : "বাংলা"})`
                    }
                    className={`relative p-2 rounded-xl border transition-colors ${
                      isListening
                        ? "bg-rose-500 text-white border-rose-500 animate-pulse"
                        : "border-[var(--border)] bg-[var(--bg-base)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
                    }`}
                    aria-label={isListening ? "Stop voice recording" : "Start voice input"}
                  >
                    <FiMic className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setSpeechLang((prev) => (prev === "en-US" ? "bn-BD" : "en-US"))
                    }
                    title="Switch speech language"
                    className="px-1.5 py-1.5 font-mono text-[10px] font-bold rounded-lg border border-[var(--border)] bg-[var(--bg-base)] text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors flex-shrink-0"
                  >
                    {speechLang === "en-US" ? "EN" : "বাং"}
                  </button>
                </div>
              )}

              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isListening
                    ? speechLang === "bn-BD"
                      ? "কথা বলুন..."
                      : "Listening..."
                    : "Ask about Zahid's work..."
                }
                disabled={isLoading}
                className="flex-1 text-xs px-3 py-2.5 rounded-xl border border-[var(--border)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                style={{ background: "var(--bg-base)", color: "var(--text-primary)" }}
              />

              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2.5 rounded-xl bg-[var(--accent-primary)] text-[var(--accent-on-primary)] disabled:opacity-45 hover:brightness-110 transition-all flex items-center justify-center flex-shrink-0"
                aria-label="Send message"
              >
                <FiSend className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Architectural Floating Trigger Pill */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        style={{
          background: isOpen ? "var(--bg-surface)" : "var(--bg-surface)",
          color: "var(--text-primary)",
        }}
        className="relative group px-3.5 py-2.5 rounded-full border border-[var(--border-strong)] shadow-xl backdrop-blur-xl flex items-center gap-2.5 hover:border-[var(--accent-primary)] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer focus-ring"
        aria-label={isOpen ? "Close AI Chat" : "Chat with Tonmoy AI"}
      >
        {!hasOpened && !isOpen && (
          <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
          </span>
        )}

        {isOpen ? (
          <FiX className="w-4 h-4 text-[var(--text-primary)]" />
        ) : (
          <>
            <span className="w-7 h-7 rounded-full bg-[var(--accent-primary)] text-[var(--accent-on-primary)] inline-flex items-center justify-center flex-shrink-0">
              <FiMessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="hidden sm:inline font-mono text-xs font-semibold pr-1 text-[var(--text-primary)]">
              Ask AI
            </span>
          </>
        )}
      </button>
    </aside>
  );
}
