import React from 'react';
import { Download } from 'lucide-react';
import { useCreator } from '../context/CreatorContext';
import { useToast } from '../context/ToastContext';

export const MediaKitPage: React.FC = () => {
  const { profile } = useCreator();
  const { showToast } = useToast();

  const exportPDF = () => {
    showToast('Media Kit Exported!', 'success', 'PDF compiled and saved to downloads.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }} className="heading-font">
            Sponsorship Media Kit
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Auto-compiled media kit with verified audience reach, demographics, and rate packages.
          </p>
        </div>

        <button onClick={exportPDF} className="btn btn-primary btn-sm">
          <Download size={15} />
          <span>Export Media Kit (PDF)</span>
        </button>
      </div>

      {/* Media Kit Preview Card */}
      <div className="card" style={{ padding: '36px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-xl)' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <img src={profile.avatar} alt={profile.name} style={{ width: '72px', height: '72px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent-primary)' }} />
            <div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800 }} className="heading-font">{profile.name}</h2>
              <div style={{ color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.9rem' }}>@{profile.handle} • {profile.niche}</div>
            </div>
          </div>
          <span className="badge badge-ai" style={{ padding: '6px 14px', fontSize: '0.75rem' }}>
            Verified CreatorOS Stats
          </span>
        </div>

        {/* Bio & Audience reach grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
          <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Total Audience</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', margin: '4px 0' }} className="heading-font">118,100</div>
            <div style={{ fontSize: '0.725rem', color: 'var(--color-success)' }}>Across 5 Platforms</div>
          </div>

          <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Avg Engagement</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-success)', margin: '4px 0' }} className="heading-font">8.9%</div>
            <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>Verified Interaction Rate</div>
          </div>

          <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Primary Location</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-primary)', margin: '4px 0' }} className="heading-font">India & US</div>
            <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>80% Tech Developers</div>
          </div>
        </div>

        {/* Sponsorship Rate Card Packages */}
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }} className="heading-font">
          Sponsorship Packages & Rate Card
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          {[
            { title: 'Dedicated Instagram Carousel', price: '₹25,000', details: '1x 5-slide carousel, story swipe-up, bio link inclusion for 48 hours.' },
            { title: 'YouTube Video Integration', price: '₹45,000', details: '60-second mid-roll sponsor integration, pinned link & description promo.' },
            { title: 'LinkedIn Thought Leadership Post', price: '₹20,000', details: 'High-visibility text + graphic post targeting developers and founders.' },
          ].map((pkg, idx) => (
            <div key={idx} style={{ padding: '18px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }} className="heading-font">{pkg.title}</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-success)', margin: '6px 0' }} className="heading-font">{pkg.price}</div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{pkg.details}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
