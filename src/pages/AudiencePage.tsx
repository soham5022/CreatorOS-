import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export const AudiencePage: React.FC = () => {

  const platformGrowth = [
    { platform: 'YouTube', followers: 45200, growth: '+14%' },
    { platform: 'Instagram', followers: 28400, growth: '+18%' },
    { platform: 'X / Twitter', followers: 19500, growth: '+9%' },
    { platform: 'LinkedIn', followers: 16800, growth: '+22%' },
    { platform: 'Newsletter', followers: 8200, growth: '+31%' },
  ];

  const demographicData = [
    { range: '18-24', percentage: 22 },
    { range: '25-34', percentage: 58 },
    { range: '35-44', percentage: 14 },
    { range: '45+', percentage: 6 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }} className="heading-font">
          Audience Intelligence
        </h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Deep demographic breakdown, retention insights, and platform reach.
        </p>
      </div>

      {/* Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        <div className="card">
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Audience</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-primary)', margin: '4px 0' }} className="heading-font">
            118,100
          </div>
          <div style={{ fontSize: '0.725rem', color: 'var(--color-success)' }}>+18.4% growth this month</div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Avg Engagement Rate</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-success)', margin: '4px 0' }} className="heading-font">
            8.9%
          </div>
          <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>2.4x industry benchmark</div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Newsletter Subscribers</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-ai)', margin: '4px 0' }} className="heading-font">
            8,200
          </div>
          <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>46.2% open rate</div>
        </div>
      </div>

      {/* Platform Breakdown & Demographics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {/* Platforms Table */}
        <div className="card">
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px' }} className="heading-font">
            Audience Distribution by Platform
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {platformGrowth.map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.85rem' }}>{item.platform}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.85rem' }}>{item.followers.toLocaleString()}</span>
                  <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>{item.growth}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Age Demographics Bar Chart */}
        <div className="card">
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px' }} className="heading-font">
            Age Demographics (%)
          </h3>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demographicData}>
                <XAxis dataKey="range" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: '#121722', borderColor: '#1e2636', color: '#fff' }} />
                <Bar dataKey="percentage" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
