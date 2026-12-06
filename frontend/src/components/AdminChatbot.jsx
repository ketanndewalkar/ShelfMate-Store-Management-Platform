import { useEffect, useRef, useState } from "react";
import useAdminStore from "../store/adminStore";

const INITIAL_SUGGESTIONS = [
  "Platform overview",
  "Top rated stores",
  "User breakdown by role",
  "Recent activity",
];

const INITIAL_MESSAGE = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! Ask me about user counts, store ratings, recent activity, or directory lookups. I have **read-only** access.",
  suggestions: INITIAL_SUGGESTIONS,
};

/**
 * Renders lightweight inline **bold** segments safely without HTML injection.
 */
const FormattedText = ({ text }) => {
  const lines = String(text || "").split("\n");

  return (
    <div className="space-y-1.5">
      {lines.map((line, lineIdx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={lineIdx} className="h-0.5" />;
        }

        const normalizedLine = trimmed.replace(/^[-*]\s+/, "• ");
        const segments = normalizedLine.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={lineIdx} className="leading-[1.55]">
            {segments.map((seg, segIdx) => {
              if (seg.startsWith("**") && seg.endsWith("**")) {
                return (
                  <strong key={segIdx} className="font-semibold text-[#111318]">
                    {seg.slice(2, -2)}
                  </strong>
                );
              }
              return <span key={segIdx}>{seg}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
};

/**
 * Minimal, read-only AI assistant widget for ShelfMate administrators.
 */
const AdminChatbot = () => {
  const askAssistant = useAdminStore((state) => state.askAssistant);

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);

  const inputRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText) => {
    const text = String(rawText ?? input).trim();
    if (!text || isSending) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
    };

    const history = messages
      .filter((m) => m.id !== "welcome")
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsSending(true);

    try {
      const data = await askAssistant(text, history);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply,
          metrics: data.metrics || null,
          suggestions: data.suggestions || null,
          refusedWrite: Boolean(data.refusedWrite),
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          content:
            error.response?.data?.message ||
            "Could not reach the admin assistant right now.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    inputRef.current?.focus();
  };

  const latestAssistant = [...messages]
    .reverse()
    .find((m) => m.role === "assistant");
  const activeSuggestions = !isSending ? latestAssistant?.suggestions : null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {isOpen && (
        <section
          aria-label="ShelfMate Admin AI Assistant"
          className="animate-shelfmate-modal w-[calc(100vw-2rem)] sm:w-[380px] bg-white border border-[#ECECF5] rounded-[22px] shadow-[0_24px_60px_-16px_rgba(17,19,24,0.2)] overflow-hidden flex flex-col"
        >
          {/* Minimal Header */}
          <div className="px-4 py-3.5 border-b border-[#ECECF5] bg-[#FAFAFD] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#F1EFFF] text-[#6E61F6] flex items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="w-4 h-4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    d="M10 3l1.4 3.6L15 8l-3.6 1.4L10 13l-1.4-3.6L5 8l3.6-1.4L10 3Z"
                    strokeLinejoin="round"
                  />
                  <path d="M15.5 13.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6.6-1.4Z" />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-[14px] font-semibold text-[#111318] leading-none">
                    ShelfMate AI
                  </h2>
                  <span className="rounded-full bg-[#F1EFFF] text-[#6E61F6] px-2 py-0.5 text-[10px] font-semibold">
                    Read-only
                  </span>
                </div>
                <p className="text-[11px] text-[#8E95A5] mt-1">
                  Live user, store &amp; rating insights
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Clear conversation"
                aria-label="Clear conversation"
                className="shelfmate-press w-7 h-7 rounded-full text-[#6B7280] hover:text-[#111318] hover:bg-[#ECECF5]/70 flex items-center justify-center cursor-pointer transition-colors"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="w-3.5 h-3.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    d="M4.5 9.5a5.5 5.5 0 1 1 1.4 3.7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4.5 5.5v4h4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="shelfmate-press w-7 h-7 rounded-full text-[#6B7280] hover:text-[#111318] hover:bg-[#ECECF5]/70 flex items-center justify-center text-xs cursor-pointer transition-colors"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="h-[320px] overflow-y-auto px-4 py-4 space-y-3 bg-white">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`animate-shelfmate-in flex ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[86%] text-[13px] ${
                      isUser
                        ? "bg-[#6E61F6] text-white rounded-2xl rounded-br-sm px-3.5 py-2.5 shadow-[0_6px_16px_-6px_rgba(110,97,246,0.5)]"
                        : msg.refusedWrite
                        ? "bg-[#FFF7ED] border border-[#FED7AA] text-[#7C2D12] rounded-2xl rounded-bl-sm px-3.5 py-2.5"
                        : "bg-[#F7F8FC] border border-[#ECECF5] text-[#374151] rounded-2xl rounded-bl-sm px-3.5 py-2.5"
                    }`}
                  >
                    {isUser ? (
                      <p className="leading-[1.5]">{msg.content}</p>
                    ) : (
                      <FormattedText text={msg.content} />
                    )}

                    {msg.metrics && msg.metrics.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-[#E5E7F0] flex flex-wrap gap-1.5">
                        {msg.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl bg-white border border-[#ECECF5] px-2.5 py-1 flex items-center gap-1.5"
                          >
                            <span className="text-[10.5px] text-[#8E95A5]">
                              {metric.label}
                            </span>
                            <span className="text-[11.5px] font-bold text-[#111318]">
                              {metric.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isSending && (
              <div className="animate-shelfmate-in flex justify-start">
                <div className="bg-[#F7F8FC] border border-[#ECECF5] rounded-2xl rounded-bl-sm px-3.5 py-3 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6E61F6] animate-shelfmate-dot-1" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6E61F6] animate-shelfmate-dot-2" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6E61F6] animate-shelfmate-dot-3" />
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Quick Suggestion Chips */}
          {activeSuggestions && activeSuggestions.length > 0 && (
            <div className="px-4 pb-2.5 pt-1 flex flex-wrap gap-1.5 bg-white">
              {activeSuggestions.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="shelfmate-press rounded-full bg-[#F7F8FC] hover:bg-[#F1EFFF] border border-[#ECECF5] hover:border-[#D9D4FF] text-[#4B5563] hover:text-[#6E61F6] px-2.5 py-1 text-[11px] font-medium transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          {/* Minimal Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-[#ECECF5] bg-[#FAFAFD] flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about users, stores, ratings..."
              maxLength={500}
              className="flex-1 rounded-full bg-white border border-[#E5E7F0] px-3.5 py-2 text-[13px] text-[#111318] placeholder:text-[#9CA3AF] outline-none focus:border-[#6E61F6] focus:ring-3 focus:ring-[#6E61F6]/10 transition-all"
            />
            <button
              type="submit"
              disabled={!input.trim() || isSending}
              aria-label="Send message"
              className="group shelfmate-press w-9 h-9 rounded-full bg-[#6E61F6] hover:bg-[#5B4EE2] disabled:bg-[#D1D5DB] text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_-4px_rgba(110,97,246,0.45)] disabled:shadow-none cursor-pointer disabled:cursor-not-allowed transition-all"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 8h11" />
                <path d="M9 3.5L13.5 8 9 12.5" />
              </svg>
            </button>
          </form>
        </section>
      )}

      {/* Floating Launcher Pill */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Admin AI Assistant" : "Open Admin AI Assistant"}
        className="group shelfmate-press inline-flex items-center gap-2.5 rounded-full bg-[#14161D] hover:bg-[#232632] text-white pl-3.5 pr-4 py-2.5 text-[13px] font-medium shadow-[0_14px_30px_-10px_rgba(17,19,24,0.45)] hover:-translate-y-0.5 transition-all cursor-pointer"
      >
        <span className="relative w-6 h-6 rounded-full bg-[#6E61F6] text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
          {isOpen ? (
            <span className="text-[11px] leading-none">✕</span>
          ) : (
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="w-3.5 h-3.5"
              stroke="currentColor"
              strokeWidth="1.9"
            >
              <path
                d="M10 3l1.4 3.6L15 8l-3.6 1.4L10 13l-1.4-3.6L5 8l3.6-1.4L10 3Z"
                strokeLinejoin="round"
              />
            </svg>
          )}
          {!isOpen && (
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#22C55E] ring-2 ring-[#14161D]" />
          )}
        </span>
        <span>{isOpen ? "Close" : "Ask AI"}</span>
      </button>
    </div>
  );
};

export default AdminChatbot;
