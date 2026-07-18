import { useState, useRef, useEffect } from "react";
import {
  Send, Bot, User, Sparkles, RotateCcw, Copy, Check,
  AlertCircle, BookOpen, Briefcase, Target, Globe,
  Flame, GraduationCap, HelpCircle,
} from "lucide-react";

type Message = { role: "user" | "ai"; text: string; ts: Date };

const SUGGESTIONS = [
  { text: "Create a 30-day study plan for me", icon: Target, color: "text-blue-400" },
  { text: "Best free coding resources in India?", icon: BookOpen, color: "text-purple-400" },
  { text: "How to get a tech job with no experience?", icon: Briefcase, color: "text-green-400" },
  { text: "मुझे coding कैसे शुरू करनी चाहिए?", icon: Globe, color: "text-orange-400" },
  { text: "I feel demotivated, help me push through", icon: Flame, color: "text-red-400" },
  { text: "Which government exams should I prepare for?", icon: GraduationCap, color: "text-yellow-400" },
];

const WELCOME = `Namaste! 🙏 I'm your PathSaathi AI Mentor.

I can help you with:
• 📅 Personalized study plans & daily routines
• 💻 Learning to code (Python, Web Dev, React...)
• 💼 Career guidance & job preparation
• 📝 Competitive exam strategies (UPSC, SSC, etc.)
• 🗣️ English communication skills
• 🚀 Starting a business or freelancing
• 🇮🇳 Guidance in Hindi, English, or Hinglish

What would you like to explore today?`;

function formatTime(d: Date) {
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

// Render AI text with basic markdown-like formatting
function AIMessage({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="text-sm leading-relaxed space-y-1">
      {lines.map((line, i) => {
        if (line.startsWith("**") && line.endsWith("**")) {
          return <p key={i} className="font-bold text-white">{line.slice(2, -2)}</p>;
        }
        // Bold inline **text**
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        const rendered = parts.map((part, pi) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return <strong key={pi} className="font-semibold text-slate-100">{part.slice(2, -2)}</strong>;
          }
          return <span key={pi}>{part}</span>;
        });
        if (line.startsWith("• ")) {
          return (
            <div key={i} className="flex gap-2">
              <span className="text-blue-400 shrink-0">•</span>
              <span className="text-slate-300">{rendered.map((r, ri) => <span key={ri}>{r}</span>)}</span>
            </div>
          );
        }
        if (!line.trim()) return <div key={i} className="h-1" />;
        return <p key={i} className="text-slate-300">{rendered}</p>;
      })}
    </div>
  );
}

export default function Mentor() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: WELCOME, ts: new Date() },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState<number | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "44px";
    textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + "px";
  }, [input]);

  const send = async (text: string) => {
    const msg = text.trim();
    if (!msg || loading) return;

    const userMsg: Message = { role: "user", text: msg, ts: new Date() };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: msg,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      const data = await res.json();
      const reply = data.reply || "I'm sorry, I didn't get a response. Please try again!";
      setMessages([...next, { role: "ai", text: reply, ts: new Date() }]);
    } catch {
      setError("Could not reach the server. Make sure the backend is running on port 5000.");
      // Still show a helpful message even if network fails
      setMessages([...next, {
        role: "ai",
        text: "I'm having trouble connecting right now. Please make sure the backend server is running on port 5000 (`cd server && npm run dev`).\n\n**In the meantime:** The AI service has a smart local brain — once the server is connected, I can answer questions about coding, careers, study plans, and more! 💪",
        ts: new Date(),
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  const copyMsg = (text: string, idx: number) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(idx);
    setTimeout(() => setCopied(null), 1800);
  };

  const reset = () => {
    setMessages([{ role: "ai", text: WELCOME, ts: new Date() }]);
    setError("");
  };

  const showSuggestions = messages.length <= 1;

  return (
    <div className="flex flex-col h-full" style={{ background: "hsl(222 47% 6%)" }}>
      {/* Header */}
      <div
        className="px-5 py-3 border-b flex items-center justify-between shrink-0"
        style={{ background: "hsl(222 47% 8%)", borderColor: "hsl(222 47% 13%)" }}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center border" style={{ background: "rgba(99,102,241,0.15)", borderColor: "rgba(99,102,241,0.3)" }}>
            <Bot className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">PathSaathi Mentor</p>
            <p className="text-[11px] text-green-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Online · Smart AI Brain Active
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={reset} className="p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all" title="Clear conversation">
            <RotateCcw className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium text-indigo-300 border" style={{ background: "rgba(99,102,241,0.08)", borderColor: "rgba(99,102,241,0.2)" }}>
            <Sparkles className="w-3 h-3" /> Gemini Powered
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">

        {/* Suggestion chips — only shown at start */}
        {showSuggestions && (
          <div>
            <p className="text-xs text-slate-500 font-medium mb-3 flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5" /> Try asking:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {SUGGESTIONS.map((s) => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.text}
                    onClick={() => send(s.text)}
                    className="flex items-start gap-2.5 text-left px-3.5 py-3 rounded-xl text-xs border text-slate-300 hover:text-white hover:border-blue-500/30 transition-all group"
                    style={{ background: "hsl(222 47% 10%)", borderColor: "hsl(222 47% 16%)" }}
                  >
                    <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${s.color}`} />
                    <span className="leading-snug">{s.text}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Chat messages */}
        {messages.map((msg, i) => (
          <div key={i} className={`flex items-end gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            {/* Avatar */}
            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${msg.role === "user" ? "bg-blue-600/20 border-blue-500/30" : "bg-indigo-500/20 border-indigo-500/30"}`}>
              {msg.role === "user"
                ? <User className="w-3.5 h-3.5 text-blue-400" />
                : <Bot className="w-3.5 h-3.5 text-indigo-400" />
              }
            </div>

            {/* Bubble */}
            <div className={`max-w-[80%] flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
              <div
                className={`px-4 py-3.5 rounded-2xl group relative ${msg.role === "user" ? "bg-blue-600 text-white rounded-br-sm" : "border rounded-bl-sm"}`}
                style={msg.role === "ai" ? { background: "hsl(222 47% 11%)", borderColor: "hsl(222 47% 18%)" } : {}}
              >
                {msg.role === "user"
                  ? <p className="text-sm leading-relaxed">{msg.text}</p>
                  : <AIMessage text={msg.text} />
                }

                {/* Copy button for AI messages */}
                {msg.role === "ai" && (
                  <button
                    onClick={() => copyMsg(msg.text, i)}
                    className="absolute -top-2 -right-2 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity border"
                    style={{ background: "hsl(222 47% 13%)", borderColor: "hsl(222 47% 20%)" }}
                    title="Copy message"
                  >
                    {copied === i
                      ? <Check className="w-3 h-3 text-green-400" />
                      : <Copy className="w-3 h-3 text-slate-400" />
                    }
                  </button>
                )}
              </div>
              <p className="text-[10px] text-slate-600 mt-1 px-1">{formatTime(msg.ts)}</p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {loading && (
          <div className="flex items-end gap-2.5">
            <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 border bg-indigo-500/20 border-indigo-500/30">
              <Bot className="w-3.5 h-3.5 text-indigo-400" />
            </div>
            <div className="px-4 py-3.5 rounded-2xl rounded-bl-sm border flex items-center gap-2" style={{ background: "hsl(222 47% 11%)", borderColor: "hsl(222 47% 18%)" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "160ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "320ms" }} />
              <span className="text-xs text-slate-600 ml-1">PathSaathi is thinking...</span>
            </div>
          </div>
        )}

        {/* Server error notice */}
        {error && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl border" style={{ background: "rgba(239,68,68,0.06)", borderColor: "rgba(239,68,68,0.18)" }}>
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-red-300 font-semibold text-xs">Server Connection Issue</p>
              <p className="text-red-400/60 text-xs mt-0.5">{error}</p>
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Quick suggestions after first response */}
      {messages.length > 2 && messages.length < 6 && (
        <div className="px-5 pb-2 flex gap-2 overflow-x-auto">
          {["Give me a study plan", "Free resources?", "Career advice"].map((s) => (
            <button key={s} onClick={() => send(s)}
              className="px-3 py-1.5 rounded-full text-xs whitespace-nowrap border text-slate-400 hover:text-white hover:border-blue-500/30 transition-all shrink-0"
              style={{ background: "hsl(222 47% 10%)", borderColor: "hsl(222 47% 16%)" }}>
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input area */}
      <div className="px-4 py-3.5 border-t shrink-0" style={{ background: "hsl(222 47% 7%)", borderColor: "hsl(222 47% 12%)" }}>
        <div
          className="flex items-end gap-2.5 rounded-2xl border px-4 py-2 focus-within:border-blue-500/50 transition-all"
          style={{ background: "hsl(222 47% 10%)", borderColor: "hsl(222 47% 17%)" }}
        >
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask in English, Hindi, or Hinglish..."
            className="flex-1 bg-transparent border-none text-sm text-white resize-none min-h-[44px] max-h-[120px] py-2.5 focus:outline-none focus:ring-0 placeholder-slate-600"
            rows={1}
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || loading}
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed shrink-0 mb-0.5"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-center text-slate-700 text-[10px] mt-2">
          Enter to send · Shift+Enter for new line · AI responses may vary
        </p>
      </div>
    </div>
  );
}
