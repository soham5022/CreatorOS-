import React, { useState } from 'react';
import { Search, Plus, Bell, Bot, ExternalLink, Moon, Sun } from 'lucide-react';
import { useCreator } from '../../context/CreatorContext';

interface HeaderProps {
  setActiveTab: (tab: string) => void;
  openPublicStore: () => void;
}

export const Header: React.FC<HeaderProps> = ({ setActiveTab, openPublicStore }) => {
  const { notifications, markNotificationsAsRead, setCommandPaletteOpen, setCopilotDrawerOpen } = useCreator();
  const [showNotifications, setShowNotifications] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const unreadCount = notifications.filter((n) => !n.read).length;

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  return (
    <header
      style={{
        height: '64px',
        backgroundColor: 'var(--bg-header)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        position: 'sticky',
        top: 0,
        zIndex: 30,
      }}
    >
      {/* Search Input / Command Palette Trigger */}
      <div style={{ flex: 1, maxWidth: '400px' }}>
        <button
          onClick={() => setCommandPaletteOpen(true)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 14px',
            backgroundColor: 'var(--bg-main)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-muted)',
            fontSize: '0.85rem',
            cursor: 'pointer',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Search size={16} />
            <span>Search or command (Cmd + K)...</span>
          </div>
          <kbd style={{
            fontSize: '0.7rem',
            backgroundColor: 'var(--bg-card)',
            padding: '2px 6px',
            borderRadius: '4px',
            border: '1px solid var(--border-color)',
          }}>
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Action Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Quick Public Storefront Button */}
        <button
          onClick={openPublicStore}
          className="btn btn-secondary btn-sm"
          title="View Live Storefront"
        >
          <ExternalLink size={14} />
          <span>Live Store</span>
        </button>

        {/* AI Copilot Drawer Trigger */}
        <button
          onClick={() => setCopilotDrawerOpen(true)}
          className="btn btn-ai btn-sm"
        >
          <Bot size={15} />
          <span>Ask AI</span>
        </button>

        {/* Create Action Button */}
        <button
          onClick={() => setActiveTab('create')}
          className="btn btn-primary btn-sm"
        >
          <Plus size={15} />
          <span>Create</span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          style={{
            background: 'none',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '8px',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
          }}
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications Popover */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              if (!showNotifications) markNotificationsAsRead();
            }}
            style={{
              background: 'none',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '8px',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  width: '8px',
                  height: '8px',
                  backgroundColor: 'var(--accent-primary)',
                  borderRadius: '50%',
                }}
              />
            )}
          </button>

          {showNotifications && (
            <div
              className="animate-fade-in card"
              style={{
                position: 'absolute',
                top: '46px',
                right: 0,
                width: '320px',
                padding: '16px',
                zIndex: 100,
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Notifications</h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{notifications.length} recent</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '280px', overflowY: 'auto' }}>
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    style={{
                      padding: '10px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--bg-main)',
                      border: '1px solid var(--border-color)',
                    }}
                  >
                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>{n.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{n.description}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '4px' }}>{n.time}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
