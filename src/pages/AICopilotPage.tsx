import React, { useState } from 'react';
import { Send, Sparkles, Zap, ArrowRight } from 'lucide-react';
import { useCreator } from '../context/CreatorContext';

export const AICopilotPage: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
  const { aiMessages, sendAIMessage } = useCreator();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;
    setInput('');
    setIsTyping(true);
    await sendAIMessage(text);
    setIsTyping(false);
  };

  const prompts = [
    'Give me content ideas for this week',
    'Why did my revenue grow by 25%?',
    'Turn my Python post into a digital product',
    'Write 5 high-converting headlines',
    'Analyze my top-performing content pillar',
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: 'calc(100vh - 120px)' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }} className="heading-font">
            Creator Copilot Workspace
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            AI Assistant trained on your creator profile, content, audience, and revenue data.
          </p>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="card" style={{ flex: 1, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {/* Prompt Chips */}
        <div style={{ padding: '12px 16px', backgroundColor: 'var(--bg-main)', borderBottom: '1px solid var(--border-color)', display: 'flex', gap: '8px', overflowX: 'auto' }}>
          {prompts.map((p, i) => (
            <button
              key={i}
              onClick={() => handleSend(p)}
              style={{
                padding: '6px 12px',
                borderRadius: '999px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-secondary)',
                fontSize: '0.78rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              ✨ {p}
            </button>
          ))}
        </div>

        {/* Message History */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {aiMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                style={{
                  alignSelf: isUser ? 'flex-end' : 'flex-start',
                  maxWidth: '75%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <div
                  style={{
                    padding: '14px 18px',
                    borderRadius: isUser ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                    backgroundColor: isUser ? 'var(--accent-primary)' : 'var(--bg-main)',
                    color: '#ffffff',
                    fontSize: '0.9rem',
                    lineHeight: 1.6,
                    border: isUser ? 'none' : '1px solid var(--border-color)',
                  }}
                >
                  {msg.text}
                </div>

                {/* Action Card */}
                {msg.actionCard && (
                  <div
                    style={{
                      padding: '14px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'rgba(139, 92, 246, 0.1)',
                      border: '1px solid rgba(139, 92, 246, 0.3)',
                      marginTop: '4px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: '#a855f7' }}>
                      <Zap size={15} />
                      {msg.actionCard.title}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '4px 0 10px 0' }}>
                      {msg.actionCard.description}
                    </div>
                    <button
                      onClick={() => setActiveTab(msg.actionCard!.targetRoute.replace('/app/', ''))}
                      className="btn btn-ai btn-sm"
                      style={{ fontSize: '0.78rem' }}
                    >
                      <span>{msg.actionCard.buttonText}</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div style={{ alignSelf: 'flex-start', fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={16} className="animate-pulse-glow" />
              Creator Copilot is analyzing dataset...
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div style={{ padding: '16px', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-main)' }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{ display: 'flex', gap: '10px' }}
          >
            <input
              type="text"
              className="input-field"
              placeholder="Ask Copilot anything about your content, audience, or products..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn btn-ai" style={{ padding: '0 20px' }}>
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
