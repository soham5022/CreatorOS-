import React from 'react';
import { Home, Sparkles, Layers, Store, User } from 'lucide-react';

interface MobileNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'create', label: 'Create', icon: Sparkles },
    { id: 'content', label: 'Content', icon: Layers },
    { id: 'storefront', label: 'Store', icon: Store },
    { id: 'settings', label: 'Profile', icon: User },
  ];

  return (
    <nav
      style={{
        display: 'none',
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '60px',
        backgroundColor: 'var(--bg-header)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid var(--border-color)',
        zIndex: 50,
        justifyContent: 'space-around',
        alignItems: 'center',
      }}
      className="mobile-nav-container"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: '0.68rem',
              fontWeight: isActive ? 600 : 400,
            }}
          >
            <Icon size={18} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
