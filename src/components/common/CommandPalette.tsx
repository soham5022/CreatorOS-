import React, { useState, useEffect } from 'react';
import { Search, Sparkles, ShoppingBag, Layers, BarChart3, Store, Users, X } from 'lucide-react';
import { useCreator } from '../../context/CreatorContext';

interface CommandPaletteProps {
  onNavigate: (tabId: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ onNavigate }) => {
  const { commandPaletteOpen, setCommandPaletteOpen, products, content } = useCreator();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
      if (e.key === 'Escape' && commandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  if (!commandPaletteOpen) return null;

  const quickNavCommands = [
    { label: 'Create Instagram Carousel in Studio', route: 'create', icon: Sparkles },
    { label: 'View Products & Downloads', route: 'products', icon: ShoppingBag },
    { label: 'Open Content Hub & Calendar', route: 'content', icon: Layers },
    { label: 'View Revenue & Analytics', route: 'revenue', icon: BarChart3 },
    { label: 'Open Public Storefront', route: 'storefront', icon: Store },
    { label: 'View Customer CRM', route: 'customers', icon: Users },
  ];

  const filteredCommands = quickNavCommands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));
  const filteredProducts = products.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));
  const filteredContent = content.filter((c) => c.title.toLowerCase().includes(query.toLowerCase()));

  const handleSelect = (route: string) => {
    onNavigate(route);
    setCommandPaletteOpen(false);
    setQuery('');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(5, 7, 12, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '15vh',
      }}
      onClick={() => setCommandPaletteOpen(false)}
    >
      <div
        className="card animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '560px',
          padding: 0,
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid var(--border-color)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Bar */}
        <div style={{ display: 'flex', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid var(--border-color)', gap: '12px' }}>
          <Search size={18} color="var(--text-muted)" />
          <input
            autoFocus
            type="text"
            placeholder="Type a command, product, or content name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              color: 'var(--text-primary)',
              fontSize: '0.95rem',
              outline: 'none',
            }}
          />
          <button onClick={() => setCommandPaletteOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={18} />
          </button>
        </div>

        {/* Results Body */}
        <div style={{ maxHeight: '360px', overflowY: 'auto', padding: '12px' }}>
          {/* Commands */}
          {filteredCommands.length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', padding: '4px 8px' }}>
                Quick Commands
              </div>
              {filteredCommands.map((cmd, idx) => {
                const Icon = cmd.icon;
                return (
                  <div
                    key={idx}
                    onClick={() => handleSelect(cmd.route)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      color: 'var(--text-primary)',
                      transition: 'background 0.15s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <Icon size={16} color="var(--accent-primary)" />
                    <span>{cmd.label}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Products */}
          {filteredProducts.length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', padding: '4px 8px' }}>
                Products
              </div>
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => handleSelect('products')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    color: 'var(--text-primary)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <ShoppingBag size={15} color="var(--color-success)" />
                    <span>{p.title}</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{p.currency}{p.price}</span>
                </div>
              ))}
            </div>
          )}

          {/* Content Items */}
          {filteredContent.length > 0 && (
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', padding: '4px 8px' }}>
                Content Items
              </div>
              {filteredContent.map((c) => (
                <div
                  key={c.id}
                  onClick={() => handleSelect('content')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    color: 'var(--text-primary)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Layers size={15} color="var(--accent-primary)" />
                    <span>{c.title}</span>
                  </div>
                  <span className="badge badge-neutral" style={{ fontSize: '0.65rem' }}>{c.platform}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div style={{ padding: '8px 16px', backgroundColor: 'var(--bg-main)', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          <span>Navigate with ↑ ↓ keys</span>
          <span>ESC to exit</span>
        </div>
      </div>
    </div>
  );
};
