import { useState, useRef, useEffect } from 'react';
import { Send, Phone, Video, MoreVertical, Search, ArrowLeft, CheckCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { mockChats } from '../data/mockData';
import './Chat.css';

export default function Chat() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState(mockChats);
  const [activeId, setActiveId] = useState(mockChats[0]?.id);
  const [input, setInput] = useState('');
  const [searchQ, setSearchQ] = useState('');
  const bottomRef = useRef(null);

  const active = conversations.find(c => c.id === activeId);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [active?.messages?.length]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim() || !active) return;
    const msg = { id: Date.now(), sender: 'me', text: input.trim(), time: new Date().toISOString() };
    setConversations(cs => cs.map(c =>
      c.id === activeId ? { ...c, messages: [...c.messages, msg], lastMessage: msg.text, unreadCount: 0 } : c
    ));
    setInput('');
  };

  const filteredConvs = conversations.filter(c =>
    c.participant.name.toLowerCase().includes(searchQ.toLowerCase())
  );

  const formatTime = (iso) => {
    const d = new Date(iso);
    const now = new Date();
    if (d.toDateString() === now.toDateString()) {
      return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    }
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  return (
    <div className="chat-page page-enter">
      {/* Conversations List */}
      <aside className={`chat-list ${activeId ? 'chat-list--hidden-mobile' : ''}`}>
        <div className="chat-list__header">
          <h2 className="chat-list__title">Messages</h2>
          <div className="chat-list__search">
            <Search size={14} className="chat-list__search-icon" />
            <input
              id="chat-search"
              type="text"
              className="form-input"
              placeholder="Search conversations..."
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              style={{ paddingLeft: '2.25rem' }}
            />
          </div>
        </div>

        <div className="chat-list__convs">
          {filteredConvs.length === 0 ? (
            <p className="text-secondary text-sm" style={{ padding: '1rem' }}>No conversations yet.</p>
          ) : (
            filteredConvs.map(c => (
              <button
                key={c.id}
                id={`conv-${c.id}`}
                className={`chat-list__item ${activeId === c.id ? 'chat-list__item--active' : ''}`}
                onClick={() => setActiveId(c.id)}
              >
                <div className="chat-list__avatar-wrap">
                  <img src={c.participant.avatar} alt={c.participant.name} className="chat-list__avatar" />
                  {c.participant.isOnline && <span className="chat-list__online-dot" />}
                </div>
                <div className="chat-list__item-info">
                  <div className="chat-list__item-header">
                    <span className="chat-list__name">{c.participant.name}</span>
                    <span className="chat-list__time">{formatTime(c.lastMessageTime)}</span>
                  </div>
                  <div className="chat-list__preview">
                    <span className="chat-list__last-msg">{c.lastMessage}</span>
                    {c.unreadCount > 0 && <span className="chat-list__unread">{c.unreadCount}</span>}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </aside>

      {/* Chat Window */}
      <main className={`chat-window ${!activeId ? 'chat-window--hidden-mobile' : ''}`}>
        {active ? (
          <>
            {/* Header */}
            <div className="chat-window__header">
              <button className="btn btn-icon btn-ghost chat-window__back" onClick={() => setActiveId(null)}>
                <ArrowLeft size={18} />
              </button>
              <div className="chat-window__header-avatar-wrap">
                <img src={active.participant.avatar} alt={active.participant.name} className="chat-window__header-avatar" />
                {active.participant.isOnline && <span className="chat-window__online-dot" />}
              </div>
              <div className="chat-window__header-info">
                <h3 className="chat-window__header-name">{active.participant.name}</h3>
                <p className="chat-window__header-status">
                  {active.participant.isOnline ? '🟢 Online' : 'Last seen recently'}
                </p>
              </div>
              <div className="chat-window__header-actions">
                <button className="btn btn-icon btn-ghost" title="Voice Call"><Phone size={18} /></button>
                <button className="btn btn-icon btn-ghost" title="Video Call"><Video size={18} /></button>
                <button className="btn btn-icon btn-ghost" title="More"><MoreVertical size={18} /></button>
              </div>
            </div>

            {/* Listing Reference */}
            {active.listingRef && (
              <div className="chat-window__listing-ref">
                <span className="text-xs text-muted">Re: Listing</span>
                <span className="badge badge-primary text-xs">{active.listingRef}</span>
              </div>
            )}

            {/* Messages */}
            <div className="chat-window__messages">
              {active.messages.map((msg, i) => (
                <div key={msg.id} className={`chat-msg chat-msg--${msg.sender}`}>
                  {msg.sender === 'them' && (
                    <img src={active.participant.avatar} alt="" className="chat-msg__avatar" />
                  )}
                  <div className="chat-msg__bubble">
                    <p>{msg.text}</p>
                    <div className="chat-msg__meta">
                      <span>{formatTime(msg.time)}</span>
                      {msg.sender === 'me' && <CheckCheck size={13} style={{ color: 'rgba(255,255,255,0.6)' }} />}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form className="chat-window__input-row" onSubmit={sendMessage}>
              <input
                id="chat-input"
                type="text"
                className="form-input chat-window__input"
                placeholder="Type a message..."
                value={input}
                onChange={e => setInput(e.target.value)}
              />
              <button
                id="chat-send-btn"
                type="submit"
                className="btn btn-primary btn-icon"
                disabled={!input.trim()}
                style={{ width: '44px', height: '44px', borderRadius: '50%' }}
              >
                <Send size={17} />
              </button>
            </form>
          </>
        ) : (
          <div className="chat-window__empty">
            <div className="chat-window__empty-icon">💬</div>
            <h3>Select a conversation</h3>
            <p className="text-secondary">Choose a chat from the list to start messaging.</p>
          </div>
        )}
      </main>
    </div>
  );
}
