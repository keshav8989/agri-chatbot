import { useState, useRef, useEffect, useCallback } from "react";
import ReactMarkdown from "react-markdown";

/* ── Quick-start suggestions ─────────────────────────────────────────── */
const TOPIC_CHIPS = [
  { icon: "🌾", label: "Wheat disease & cure" },
  { icon: "🌱", label: "Best fertilizer for paddy" },
  { icon: "💧", label: "Drip irrigation setup" },
  { icon: "🐛", label: "Pest control tips" },
  { icon: "🌍", label: "Soil health testing" },
  { icon: "🏛️", label: "PM Kisan Yojana info" },
  { icon: "🍅", label: "Increase tomato yield" },
  { icon: "☁️", label: "Weather & sowing time" },
  { icon: "💰", label: "Mandi price today" },
  { icon: "🌿", label: "Organic farming methods" },
  { icon: "🐄", label: "Livestock/animal care" },
  { icon: "🧪", label: "Pesticide dosage guide" },
];

const HINT_CHIPS = [
  "गेहूं में पीला रतुआ का इलाज?",
  "Cotton crop mealybug treatment",
  "ਝੋਨੇ ਲਈ ਖਾਦ ਸਲਾਹ",
  "Drip vs sprinkler irrigation",
];

const LANGUAGES = [
  { code: "en", label: "EN 🇬🇧" },
  { code: "hi", label: "HI 🇮🇳" },
  { code: "pa", label: "PA 🌾" },
];

function getTime() {
  return new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

/* ── Typing indicator ────────────────────────────────────────────────── */
function TypingIndicator() {
  return (
    <div className="message-row bot">
      <div className="avatar bot">🌱</div>
      <div className="bubble bot">
        <div className="typing-bubble">
          <div className="dot" />
          <div className="dot" />
          <div className="dot" />
        </div>
      </div>
    </div>
  );
}

/* ── Single message bubble ───────────────────────────────────────────── */
function Message({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`message-row ${isUser ? "user" : "bot"}`}>
      <div className={`avatar ${isUser ? "user" : "bot"}`}>
        {isUser ? "👨‍🌾" : "🌱"}
      </div>
      <div>
        <div className={`bubble ${isUser ? "user" : "bot"}`}>
          {isUser ? (
            <p>{msg.content}</p>
          ) : (
            <ReactMarkdown>{msg.content}</ReactMarkdown>
          )}
        </div>
        <div className="message-time">{msg.time}</div>
      </div>
    </div>
  );
}

/* ── Main App ────────────────────────────────────────────────────────── */
export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState("en");
  const [error, setError] = useState("");
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => { scrollToBottom(); }, [messages, loading]);

  /* auto-resize textarea */
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 130) + "px";
  }, [input]);

  async function sendMessage(text) {
    const userText = (text || input).trim();
    if (!userText || loading) return;

    const userMsg = { role: "user", content: userText, time: getTime() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          language: lang,
          history: messages.slice(-8).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error ${res.status}`);
      }

      const data = await res.json();
      const botMsg = {
        role: "assistant",
        content: data.reply || "Sorry, I could not fetch a response. Please try again.",
        time: getTime(),
      };
      setMessages([...newMessages, botMsg]);
    } catch (err) {
      console.error(err);
      setError(err.message || "Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  const showWelcome = messages.length === 0;

  return (
    <div className="app-wrapper">
      {/* ── Header ── */}
      <header className="header">
        <div className="header-inner">
          <div className="header-brand">
            <div className="header-icon">🌿</div>
            <div>
              <div className="header-title">AgriBot AI</div>
              <div className="header-subtitle">Smart Farming Assistant</div>
            </div>
          </div>
          <div className="header-badge">🟢 Online</div>
        </div>
      </header>

      {/* ── Chat area ── */}
      <main className="chat-container">
        {/* Welcome screen */}
        {showWelcome && (
          <div className="welcome-panel">
            <span className="welcome-icon">🌾</span>
            <h1 className="welcome-title">Namaste, Kisan! 🙏</h1>
            <p className="welcome-desc">
              Ask me anything about farming — crops, soil, diseases, fertilizers,
              weather, government schemes and more. I speak <strong>English, Hindi & Punjabi</strong>.
            </p>
            <div className="topic-grid">
              {TOPIC_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  className="topic-chip"
                  onClick={() => sendMessage(chip.label)}
                >
                  <span>{chip.icon}</span>
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="messages-area">
          {messages.map((msg, i) => (
            <Message key={i} msg={msg} />
          ))}
          {loading && <TypingIndicator />}
          {error && (
            <div className="error-bubble">
              ⚠️ <strong>Error:</strong> {error}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* ── Input zone ── */}
        <div className="input-zone">
          <div className="input-wrapper">
            <select
              className="lang-select"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              title="Select language"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
            <textarea
              ref={textareaRef}
              className="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask your farming question… (Shift+Enter for new line)"
              rows={1}
              disabled={loading}
            />
            <button
              className="send-btn"
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
            >
              {loading ? "⏳" : "🌱"} <span>Send</span>
            </button>
          </div>

          {/* Quick hint chips */}
          {showWelcome && (
            <div className="input-hints">
              {HINT_CHIPS.map((hint) => (
                <button
                  key={hint}
                  className="hint-chip"
                  onClick={() => sendMessage(hint)}
                >
                  {hint}
                </button>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        🌿 AgriBot AI — Powered by Claude AI &nbsp;|&nbsp;
        Serving farmers across India &nbsp;|&nbsp;
        <a href="mailto:support@agribot.ai">Contact</a>
      </footer>
    </div>
  );
}
