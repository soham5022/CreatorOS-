import React, { useState } from 'react';
import { Plus, Filter, Calendar } from 'lucide-react';
import { useCreator } from '../context/CreatorContext';
import type { ContentPlatform, ContentStatus, ContentType } from '../types';

export const ContentHubPage: React.FC<{ setActiveTab: (tab: string) => void }> = ({ setActiveTab }) => {
  const { content, pillars, addContent, updateContentStatus, deleteContent } = useCreator();
  const [filterPlatform, setFilterPlatform] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // New Content Form
  const [newTitle, setNewTitle] = useState('');
  const [newPlatform, setNewPlatform] = useState<ContentPlatform>('instagram');
  const [newType, setNewType] = useState<ContentType>('carousel');
  const [newPillar, setNewPillar] = useState('Coding');
  const [newCaption, setNewCaption] = useState('');

  const filteredContent = content.filter((item) => {
    if (filterPlatform !== 'all' && item.platform !== filterPlatform) return false;
    if (filterStatus !== 'all' && item.status !== filterStatus) return false;
    return true;
  });

  const handleCreateContent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addContent({
      creatorId: 'creator_aarav_001',
      title: newTitle,
      platform: newPlatform,
      type: newType,
      status: 'draft',
      publishDate: new Date().toISOString().split('T')[0],
      contentPillar: newPillar,
      caption: newCaption,
    });
    setNewTitle('');
    setNewCaption('');
    setShowAddModal(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }} className="heading-font">
            Content Hub
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Central content management system linked to revenue & audience pillars.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setActiveTab('calendar')} className="btn btn-secondary btn-sm">
            <Calendar size={15} />
            <span>Calendar View</span>
          </button>
          <button onClick={() => setShowAddModal(true)} className="btn btn-primary btn-sm">
            <Plus size={15} />
            <span>New Content</span>
          </button>
        </div>
      </div>

      {/* Social Integration Architecture Status */}
      <div className="card" style={{ padding: '14px 18px', backgroundColor: 'var(--bg-main)' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>
          Publishing API Architecture Status
        </div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {[
            { platform: 'Instagram API', status: 'Connected', color: 'var(--color-success)' },
            { platform: 'YouTube Data API', status: 'Connected', color: 'var(--color-success)' },
            { platform: 'LinkedIn v2', status: 'Connected', color: 'var(--color-success)' },
            { platform: 'X / Twitter v2', status: 'Connected', color: 'var(--color-success)' },
            { platform: 'TikTok API', status: 'Not Connected', color: 'var(--text-muted)' },
          ].map((int, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                fontSize: '0.75rem',
              }}
            >
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: int.color }} />
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{int.platform}</span>
              <span style={{ color: 'var(--text-muted)' }}>({int.status})</span>
            </div>
          ))}
        </div>
      </div>

      {/* Content Pillar Metrics Header */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
        {pillars.map((pillar) => (
          <div key={pillar.id} className="card" style={{ padding: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span style={{ fontWeight: 700, fontSize: '0.85rem', color: pillar.color }}>{pillar.name}</span>
              <span className="badge badge-neutral" style={{ fontSize: '0.625rem' }}>{pillar.postCount} posts</span>
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }} className="heading-font">
              ₹{pillar.revenueGenerated.toLocaleString()}
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>
              Avg. Engagement: {pillar.avgEngagement}%
            </div>
          </div>
        ))}
      </div>

      {/* Filters Bar */}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          <Filter size={15} /> Filter:
        </div>

        {/* Platform Filter */}
        <select
          className="input-field"
          style={{ width: 'auto', padding: '6px 12px', fontSize: '0.85rem' }}
          value={filterPlatform}
          onChange={(e) => setFilterPlatform(e.target.value)}
        >
          <option value="all">All Platforms</option>
          <option value="instagram">Instagram</option>
          <option value="youtube">YouTube</option>
          <option value="linkedin">LinkedIn</option>
          <option value="x">X / Twitter</option>
        </select>

        {/* Status Filter */}
        <select
          className="input-field"
          style={{ width: 'auto', padding: '6px 12px', fontSize: '0.85rem' }}
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="draft">Drafts</option>
          <option value="scheduled">Scheduled</option>
          <option value="published">Published</option>
        </select>
      </div>

      {/* Content Table / Grid */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-main)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '12px 16px' }}>Title & Type</th>
              <th style={{ padding: '12px 16px' }}>Platform</th>
              <th style={{ padding: '12px 16px' }}>Content Pillar</th>
              <th style={{ padding: '12px 16px' }}>Status</th>
              <th style={{ padding: '12px 16px' }}>Saves / Reach</th>
              <th style={{ padding: '12px 16px' }}>Revenue Attributed</th>
              <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredContent.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.title}</div>
                  <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>{item.type}</div>
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <span className="badge badge-neutral" style={{ textTransform: 'capitalize' }}>{item.platform}</span>
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <span style={{ fontWeight: 600, color: 'var(--accent-primary)', fontSize: '0.8rem' }}>{item.contentPillar}</span>
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <select
                    value={item.status}
                    onChange={(e) => updateContentStatus(item.id, e.target.value as ContentStatus)}
                    className="input-field"
                    style={{ width: 'auto', padding: '4px 8px', fontSize: '0.75rem' }}
                  >
                    <option value="idea">Idea</option>
                    <option value="draft">Draft</option>
                    <option value="ready">Ready</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="published">Published</option>
                  </select>
                </td>
                <td style={{ padding: '14px 16px', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                  {item.metrics.saves.toLocaleString()} saves / {item.metrics.reach.toLocaleString()} reach
                </td>
                <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--color-success)' }}>
                  ₹{item.metrics.revenueAttributed.toLocaleString()}
                </td>
                <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                  <button onClick={() => deleteContent(item.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer', fontSize: '0.8rem' }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Content Modal */}
      {showAddModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(5, 7, 12, 0.8)',
            backdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '480px', padding: '24px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }} className="heading-font">
              Create New Content Item
            </h3>
            <form onSubmit={handleCreateContent} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Content Title</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g. 5 Python Tips for Developers"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Platform</label>
                  <select
                    className="input-field"
                    value={newPlatform}
                    onChange={(e) => setNewPlatform(e.target.value as ContentPlatform)}
                  >
                    <option value="instagram">Instagram</option>
                    <option value="youtube">YouTube</option>
                    <option value="linkedin">LinkedIn</option>
                    <option value="x">X / Twitter</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Format</label>
                  <select
                    className="input-field"
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as ContentType)}
                  >
                    <option value="carousel">Carousel</option>
                    <option value="video">Video</option>
                    <option value="post">Post</option>
                    <option value="short">Short</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Content Pillar</label>
                <select
                  className="input-field"
                  value={newPillar}
                  onChange={(e) => setNewPillar(e.target.value)}
                >
                  <option value="Coding">Coding</option>
                  <option value="Productivity">Productivity</option>
                  <option value="Career">Career</option>
                  <option value="AI">AI & Automation</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Caption Draft</label>
                <textarea
                  className="input-field"
                  rows={3}
                  placeholder="Write your post caption here..."
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary btn-sm">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  Save Content
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
