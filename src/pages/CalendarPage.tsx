import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useCreator } from '../context/CreatorContext';

export const CalendarPage: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
  const { content } = useCreator();
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'list'>('month');

  // Days of month simulator (September 2026)
  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }} className="heading-font">
            Content Calendar
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Schedule and visualize your multi-platform publishing timeline.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ display: 'flex', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '2px' }}>
            {['month', 'week', 'list'].map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode as any)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  backgroundColor: viewMode === mode ? 'var(--accent-primary)' : 'transparent',
                  color: viewMode === mode ? '#ffffff' : 'var(--text-secondary)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                }}
              >
                {mode}
              </button>
            ))}
          </div>

          <button onClick={() => setActiveTab('content')} className="btn btn-primary btn-sm">
            <Plus size={15} />
            <span>Schedule Post</span>
          </button>
        </div>
      </div>

      {/* Month Navigation */}
      <div className="card" style={{ padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button className="btn btn-secondary btn-sm" style={{ padding: '6px' }}>
            <ChevronLeft size={16} />
          </button>
          <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }} className="heading-font">
            September 2026
          </span>
          <button className="btn btn-secondary btn-sm" style={{ padding: '6px' }}>
            <ChevronRight size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} /> Published
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#6366f1' }} /> Scheduled
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#f59e0b' }} /> Draft
          </span>
        </div>
      </div>

      {/* Month View Grid */}
      {viewMode === 'month' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', backgroundColor: 'var(--bg-main)', borderBottom: '1px solid var(--border-color)', textAlign: 'center', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', padding: '10px 0' }}>
            <div>MON</div><div>TUE</div><div>WED</div><div>THU</div><div>FRI</div><div>SAT</div><div>SUN</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', backgroundColor: 'var(--border-color)' }}>
            {daysInMonth.map((day) => {
              const dateStr = `2026-09-${day < 10 ? '0' + day : day}`;
              const dayItems = content.filter((c) => c.publishDate === dateStr);

              return (
                <div
                  key={day}
                  style={{
                    minHeight: '100px',
                    backgroundColor: 'var(--bg-card)',
                    padding: '8px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: day === 21 ? 'var(--accent-primary)' : 'var(--text-muted)' }}>
                    {day}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '4px' }}>
                    {dayItems.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          padding: '4px 6px',
                          borderRadius: '4px',
                          backgroundColor: item.status === 'published' ? 'var(--color-success-bg)' : 'var(--accent-light)',
                          color: item.status === 'published' ? 'var(--color-success)' : 'var(--accent-primary)',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          overflow: 'hidden',
                          whiteSpace: 'nowrap',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
