import React, { useState } from 'react';
import { Bot, Send, X, Sparkles, ArrowRight, Zap } from 'lucide-react';
import { useCreator } from '../../context/CreatorContext';

interface AICopilotDrawerProps {
  onNavigate: (route: string) => void;
}

export const AICopilotDrawer: React.FC<AICopilotDrawerProps> = ({ onNavigate }) => {
  const { copilotDrawerOpen, setCopilotDrawerOpen, aiMessages, sendAIMessage } = useCreator();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  if (!copilotDrawerOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;
    setInput('');
    setIsTyping(true);
    await sendAIMessage(text);
    setIsTyping(false);
  };

  const suggestedPrompts = [
    'Give me content ideas for this week',
    'Why is my revenue performing well?',
    'Turn my Python post into a digital product',
    'Generate 5 viral Instagram hooks',
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(5, 7, 12, 0.6)',
        backdropFilter: 'blur(4px)',
        zIndex: 9980,
        display: 'flex',
        justifyContent: 'flex-end',
      }}
      onClick={() => setCopilotDrawerOpen(false)}
    >
      <div
        className="animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '420px',
          height: '100vh',
          backgroundColor: 'var(--bg-card)',
          borderLeft: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-lg)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--color-ai-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
              <Bot size={18} />
            </div>
            <div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }} className="heading-font">
                Creator Copilot
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Context-Aware AI Assistant</div>
            </div>
          </div>
          <button onClick={() => setCopilotDrawerOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Suggested Prompts */}
        <div style={{ padding: '12px 16px', backgroundColor: 'var(--bg-main)', borderBottom: '1px solid var(--border-color)', display: 'flex', gap: '6px', overflowX: 'auto' }}>
          {suggestedPrompts.map((p, i) => (
            <button
              key={i}
              onClick={() => handleSend(p)}
              style={{
                padding: '4px 10px',
                borderRadius: '999px',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-secondary)',
                fontSize: '0.725rem',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              ✨ {p}
            </button>
          ))}
        </div>

        {/* Message Log */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {aiMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                style={{
                  alignSelf: isUser ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: isUser ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                    backgroundColor: isUser ? 'var(--accent-primary)' : 'var(--bg-main)',
                    color: '#ffffff',
                    fontSize: '0.85rem',
                    lineHeight: 1.5,
                    border: isUser ? 'none' : '1px solid var(--border-color)',
                  }}
                >
                  {msg.text}
                </div>

                {/* AI Action Card */}
                {msg.actionCard && (
                  <div
                    style={{
                      padding: '12px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'rgba(139, 92, 246, 0.1)',
                      border: '1px solid rgba(139, 92, 246, 0.3)',
                      marginTop: '4px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 700, color: '#a855f7' }}>
                      <Zap size={14} />
                      {msg.actionCard.title}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '4px 0 8px 0' }}>
                      {msg.actionCard.description}
                    </div>
                    <button
                      onClick={() => {
                        onNavigate(msg.actionCard!.targetRoute.replace('/app/', ''));
                        setCopilotDrawerOpen(false);
                      }}
                      className="btn btn-ai btn-sm"
                      style={{ width: '100%', fontSize: '0.75rem', justifyContent: 'center' }}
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
            <div style={{ alignSelf: 'flex-start', fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles size={14} className="animate-pulse-glow" />
              Creator Copilot is thinking...
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div style={{ padding: '14px', borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-main)' }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{ display: 'flex', gap: '8px' }}
          >
            <input
              type="text"
              className="input-field"
              placeholder="Ask Copilot anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn btn-ai" style={{ padding: '0 14px' }}>
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
