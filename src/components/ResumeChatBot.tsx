"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaRobot,
  FaTimes,
  FaPaperPlane,
  FaRedo,
  FaChevronDown,
  FaCopy,
  FaCheck,
  FaMicrophone,
  FaVolumeUp,
  FaVolumeMute,
} from "react-icons/fa";
import { BsChatDotsFill } from "react-icons/bs";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content:
    "Hi there! I'm **Tonmoy AI**, Zahid's personal assistant. Ask me anything about his 9+ projects, skills, tech stack, blog articles, dev journals, or how to hire him! (বাংলা ও ইংরেজিতে কথা বলতে পারি)",
};

const SUGGESTIONS = [
  "Email & Phone Number",
  "Top Projects (Flexpath & AI)",
  "Education & University (BUBT)",
  "Full Tech Stack & Skills",
  "Request Resume / Contact",
  "বাংলায় তথ্য জানতে চাই",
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
            "I couldn't reach the server right now. Please try asking again in a moment, or reach Zahid directly via the [Contact Form](#contact) or on [LinkedIn](https://www.linkedin.com/in/zahidhasantonmoy/).",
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
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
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
      const bnVoice = voices.find((v) => v.lang.toLowerCase().startsWith("bn"));
      if (bnVoice) utterance.voice = bnVoice;
    } else {
      utterance.lang = "en-US";
      const enVoice = voices.find((v) => v.lang.toLowerCase().startsWith("en"));
      if (enVoice) utterance.voice = enVoice;
    }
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
      // Ignore clipboard failure
    }
  };

  const toggleListening = () => {
    if (!speechSupported) return;
    if (isListening) {
      recognitionRef.current?.stop();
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

  const renderMessageContent = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} className="font-semibold text-[var(--accent-primary)]">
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
                document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-[var(--accent-primary)] underline font-medium"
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
            className="text-[var(--accent-primary)] underline font-medium"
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
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end print:hidden"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.2 }}
            className="w-[calc(100vw-32px)] sm:w-[390px] h-[520px] max-h-[82vh] bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-3xl shadow-ocean-lg flex flex-col overflow-hidden mb-3"
          >
            {/* Deep Ocean Header */}
            <div className="bg-gradient-to-r from-[#03045E] via-[#0077B6] to-[#0096C7] px-4 py-3.5 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center">
                    <FaRobot className="text-base text-[#CAF0F8]" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-[#00B4D8] rounded-full ring-2 ring-[#03045E]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-sm font-bold">Tonmoy AI</h3>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 bg-white/15 text-[#CAF0F8] rounded-md">
                      Assistant
                    </span>
                  </div>
                  <p className="text-[11px] text-[#CAF0F8]/85">
                    Ask about projects, skills &amp; resume
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset conversation"
                  className="p-2 text-[#CAF0F8] hover:text-white rounded-xl hover:bg-white/10 transition"
                  aria-label="Reset conversation"
                >
                  <FaRedo className="text-xs" />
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
                  className="p-2 text-[#CAF0F8] hover:text-white rounded-xl hover:bg-white/10 transition"
                  aria-label="Minimize chat window"
                >
                  <FaChevronDown className="text-xs" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[var(--bg-base)]">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${m.role === "user"
                        ? "bg-[#0077B6] text-white dark:bg-[#00B4D8] dark:text-[#020520] rounded-tr-sm font-medium"
                        : "bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border)] rounded-tl-sm shadow-sm"
                      }`}
                  >
                    <div className="whitespace-pre-wrap">{renderMessageContent(m.content)}</div>

                    {m.role === "assistant" && (
                      <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-[var(--border)] text-[10px] text-[var(--text-muted)]">
                        <span className="font-mono uppercase tracking-wider text-[9px]">
                          Tonmoy AI
                        </span>
                        <div className="flex items-center gap-1.5">
                          {ttsSupported && (
                            <button
                              type="button"
                              onClick={() => toggleSpeak(m.content, idx)}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-[var(--bg-surface-hover)] hover:text-[var(--accent-primary)] transition"
                            >
                              {speakingIdx === idx ? (
                                <>
                                  <FaVolumeMute className="text-[10px] text-rose-500" />
                                  <span>Stop</span>
                                </>
                              ) : (
                                <>
                                  <FaVolumeUp className="text-[10px]" />
                                  <span>Listen</span>
                                </>
                              )}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => copyMessage(m.content, idx)}
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-[var(--bg-surface-hover)] hover:text-[var(--accent-primary)] transition"
                          >
                            {copiedIdx === idx ? (
                              <>
                                <FaCheck className="text-emerald-500 text-[10px]" />
                                <span className="text-emerald-600 dark:text-emerald-400">
                                  Copied
                                </span>
                              </>
                            ) : (
                              <>
                                <FaCopy className="text-[10px]" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl rounded-tl-sm px-4 py-2.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-[#0077B6] dark:bg-[#00B4D8] rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-[#0077B6] dark:bg-[#00B4D8] rounded-full animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 bg-[#0077B6] dark:bg-[#00B4D8] rounded-full animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className="border-t border-[var(--border)] bg-[var(--bg-surface-soft)]">
              <div className="flex items-center justify-between px-3 pt-2 pb-1 text-[11px]">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
                  Quick Prompts
                </span>
                <button
                  type="button"
                  onClick={() => setShowPrompts(!showPrompts)}
                  className="text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)] px-2 py-0.5 rounded"
                >
                  {showPrompts ? "Hide" : "Show"}
                </button>
              </div>
              {showPrompts && (
                <div className="px-3 pb-2 pt-1 flex gap-1.5 overflow-x-auto whitespace-nowrap text-[11px]">
                  {SUGGESTIONS.map((chip, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSend(chip)}
                      disabled={isLoading}
                      className="px-2.5 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-strong)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] transition flex-shrink-0"
                    >
                      {chip}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("open-resume-drawer", {
                          detail: { purpose: "Recruiter Outreach" },
                        })
                      )
                    }
                    className="px-2.5 py-1 rounded-full bg-[#CAF0F8] dark:bg-[#0077B6]/35 border border-[#90E0EF] dark:border-[#00B4D8]/40 text-[#03045E] dark:text-[#CAF0F8] font-semibold flex-shrink-0"
                  >
                    Request Resume ↗
                  </button>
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
              className="p-2.5 bg-[var(--bg-surface)] border-t border-[var(--border)] flex items-center gap-1.5"
            >
              {speechSupported && (
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    type="button"
                    onClick={toggleListening}
                    disabled={isLoading}
                    className={`p-2 rounded-xl transition ${isListening
                        ? "bg-rose-600 text-white animate-pulse"
                        : "bg-[var(--bg-surface-soft)] text-[var(--text-secondary)] border border-[var(--border)] hover:text-[var(--accent-primary)]"
                      }`}
                    aria-label={isListening ? "Stop voice input" : "Start voice input"}
                  >
                    <FaMicrophone className="text-xs" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSpeechLang((prev) => (prev === "en-US" ? "bn-BD" : "en-US"))
                    }
                    className="px-1.5 py-1 text-[10px] font-mono font-bold rounded-lg bg-[var(--bg-surface-soft)] text-[var(--accent-primary)] border border-[var(--border)]"
                  >
                    {speechLang === "en-US" ? "EN" : "বাং"}
                  </button>
                </div>
              )}

              <input
                ref={inputRef}
                id="tonmoy-ai-input"
                name="chatMessage"
                autoComplete="off"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isListening ? "Listening..." : "Ask about Zahid's work..."}
                aria-label="Ask Tonmoy AI"
                disabled={isLoading}
                className="flex-1 bg-[var(--bg-base)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-xs px-3 py-2.5 rounded-xl border border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent-primary)]"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2.5 bg-[#0077B6] hover:bg-[#03045E] dark:bg-[#00B4D8] dark:hover:bg-[#90E0EF] dark:text-[#020520] text-white disabled:opacity-45 rounded-xl transition flex-shrink-0"
                aria-label="Send message"
              >
                <FaPaperPlane className="text-xs" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative px-4 py-3.5 rounded-full bg-gradient-to-r from-[#111827] via-[#0B2C4A] to-[#0077B6] dark:from-[#0077B6] dark:to-[#38BDF8] text-[#FAF9F6] dark:text-[#0C0E14] shadow-editorial-lg hover:scale-105 active:scale-95 transition-transform flex items-center gap-2 border border-white/15 focus-ring cursor-pointer"
        aria-label={isOpen ? "Close AI Chat" : "Chat with Tonmoy AI"}
      >
        {!hasOpened && !isOpen && (
          <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#90E0EF] opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#00B4D8]" />
          </span>
        )}
        {isOpen ? (
          <FaTimes className="text-base" />
        ) : (
          <>
            <BsChatDotsFill className="text-base" />
            <span className="hidden sm:inline text-xs font-semibold pr-0.5">Ask AI</span>
          </>
        )}
      </button>
    </aside>
  );
}
