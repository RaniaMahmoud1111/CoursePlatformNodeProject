import { useCallback, useEffect, useRef, useState } from "react";
import { sendChatMessage } from "../../services/chatService";

/**
 * Chat box for course Q&A. Requires JWT (parent must only render when user may chat).
 */
function CourseChatbot({ courseId, disabled, disabledHint }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || disabled || sending) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", text }]);

    setSending(true);
    try {
      const response = await sendChatMessage(text, courseId);
      const reply = response?.data?.reply ?? "No reply.";
      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
    } catch (err) {
      const msg = err?.response?.data?.message || "Could not get a reply.";
      setMessages((prev) => [...prev, { role: "bot", text: msg, isError: true }]);
    } finally {
      setSending(false);
    }
  };

  if (disabled) {
    return (
      <div className="chatbot chatbot--disabled">
        <h4>Course assistant</h4>
        <p className="muted-text">{disabledHint || "Sign in and enroll to ask questions about this course."}</p>
      </div>
    );
  }

  return (
    <div className="chatbot">
      <h4>Course assistant</h4>
      <p className="muted-text chatbot__subtitle">Ask about lessons and topics in this course.</p>
      <div className="chatbot__messages" role="log" aria-live="polite">
        {messages.length === 0 && (
          <p className="muted-text chatbot__empty">Send a message to start.</p>
        )}
        {messages.map((m, index) => (
          <div
            key={`${index}-${m.role}`}
            className={`chatbot__bubble chatbot__bubble--${m.role}${m.isError ? " chatbot__bubble--error" : ""}`}
          >
            <span className="chatbot__label">{m.role === "user" ? "You" : "Assistant"}</span>
            <p>{m.text}</p>
          </div>
        ))}
        {sending && (
          <div className="chatbot__bubble chatbot__bubble--bot">
            <span className="chatbot__label">Assistant</span>
            <p className="muted-text">Thinking...</p>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <form className="chatbot__form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          disabled={sending}
          maxLength={2000}
          aria-label="Message"
        />
        <button type="submit" disabled={sending || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}

export default CourseChatbot;
