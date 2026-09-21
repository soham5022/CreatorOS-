import React from 'react';
import { Zap } from 'lucide-react';
import { useCreator } from '../context/CreatorContext';

export const AnalyticsPage: React.FC = () => {
  const { pillars } = useCreator();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }} className="heading-font">
          Analytics & Content Intelligence
        </h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Connect content reach and engagement directly to digital product sales.
        </p>
      </div>

      {/* AI Content Intelligence Alert */}
      <div className="card" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(99, 102, 241, 0.1) 100%)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <Zap size={16} color="var(--color-success)" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-success)' }}>AI Attribution Finding</span>
        </div>
        <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }} className="heading-font">
          "Tutorial carousels generated 37% more saves and attributed ₹28,370 in direct product revenue."
        </div>
      </div>

      {/* Pillar Performance Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)', fontWeight: 700 }} className="heading-font">
          Content Pillar Revenue Attribution
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-main)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.725rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '12px 16px' }}>Pillar Name</th>
              <th style={{ padding: '12px 16px' }}>Published Posts</th>
              <th style={{ padding: '12px 16px' }}>Avg Engagement</th>
              <th style={{ padding: '12px 16px' }}>Total Saves</th>
              <th style={{ padding: '12px 16px' }}>Revenue Attributed</th>
            </tr>
          </thead>
          <tbody>
            {pillars.map((pillar) => (
              <tr key={pillar.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '14px 16px', fontWeight: 700, color: pillar.color }}>{pillar.name}</td>
                <td style={{ padding: '14px 16px', color: 'var(--text-primary)' }}>{pillar.postCount}</td>
                <td style={{ padding: '14px 16px', color: 'var(--text-primary)' }}>{pillar.avgEngagement}%</td>
                <td style={{ padding: '14px 16px', color: 'var(--text-secondary)' }}>{pillar.totalSaves.toLocaleString()}</td>
                <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--color-success)' }}>₹{pillar.revenueGenerated.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
