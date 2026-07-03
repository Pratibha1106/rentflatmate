import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, Minimize2, Bot } from 'lucide-react';
import { aiChatResponses } from '../../data/mockData';
import './AIChatbot.css';

const WELCOME_MSG = {
  id: 'welcome',
  from: 'ai',
  text: "Hi! 👋 I'm **RoomMatch AI**, your smart housing assistant. I can help you find rooms, suggest compatible flatmates, and answer any questions about listings. What are you looking for?",
  time: new Date().toISOString(),
};

const QUICK_PROMPTS = [
  '🏠 Find rooms in Bangalore',
  '🤝 Find compatible flatmates',
  '💰 Budget under ₹15,000',
  '📍 Pet-friendly listings',
];

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [pulse, setPulse] = useState(true);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
      setPulse(false);
    }
  }, [open]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), from: 'user', text, time: new Date().toISOString() };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setTyping(true);

    // Simulate AI response
    await new Promise(r => setTimeout(r, 900 + Math.random() * 600));
    const aiText = aiChatResponses[Math.floor(Math.random() * aiChatResponses.length)];
    setTyping(false);
    setMessages(m => [...m, { id: Date.now() + 1, from: 'ai', text: aiText, time: new Date().toISOString() }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const formatText = (text) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>');
  };

  const formatTime = (iso) => {
    return new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* FAB Trigger */}
      <button
        id="ai-chatbot-btn"
        className={`chatbot__fab ${open ? 'chatbot__fab--open' : ''} ${pulse ? 'chatbot__fab--pulse' : ''}`}
        onClick={() => setOpen(o => !o)}
        title="Chat with RoomMatch AI"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        {!open && <span className="chatbot__fab-badge">AI</span>}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="chatbot__window animate-fade-scale">
          {/* Header */}
          <div className="chatbot__header">
            <div className="chatbot__header-info">
              <div className="chatbot__avatar">
                <Sparkles size={16} />
              </div>
              <div>
                <h4 className="chatbot__name">RoomMatch AI</h4>
                <div className="chatbot__status">
                  <span className="chatbot__status-dot" />
                  Always available
                </div>
              </div>
            </div>
            <button className="btn btn-icon btn-ghost" onClick={() => setOpen(false)}>
              <Minimize2 size={16} />
            </button>
          </div>

          {/* Messages */}
          <div className="chatbot__messages">
            {messages.map(msg => (
              <div key={msg.id} className={`chatbot__msg chatbot__msg--${msg.from}`}>
                {msg.from === 'ai' && (
                  <div className="chatbot__msg-avatar">
                    <Bot size={13} />
                  </div>
                )}
                <div className="chatbot__msg-bubble">
                  <p dangerouslySetInnerHTML={{ __html: formatText(msg.text) }} />
                  <span className="chatbot__msg-time">{formatTime(msg.time)}</span>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div className="chatbot__msg chatbot__msg--ai">
                <div className="chatbot__msg-avatar"><Bot size={13} /></div>
                <div className="chatbot__msg-bubble chatbot__typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length <= 1 && (
            <div className="chatbot__quick-prompts">
              {QUICK_PROMPTS.map(p => (
                <button key={p} className="chatbot__quick-btn" onClick={() => sendMessage(p)}>{p}</button>
              ))}
            </div>
          )}

          {/* Input */}
          <form className="chatbot__input-wrap" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              id="chatbot-input"
              type="text"
              className="chatbot__input"
              placeholder="Ask me anything about rooms..."
              value={input}
              onChange={e => setInput(e.target.value)}
              disabled={typing}
            />
            <button
              type="submit"
              className="chatbot__send btn btn-primary btn-icon"
              disabled={!input.trim() || typing}
              id="chatbot-send-btn"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
