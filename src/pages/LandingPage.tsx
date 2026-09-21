import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onStartCreating: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartCreating }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How is CreatorOS different from Canva or ChatGPT?',
      a: 'Canva solves asset design and ChatGPT generates raw text. CreatorOS connects the ENTIRE creator business loop: IDEA → CONTENT → AUDIENCE → PRODUCT → SALES → ANALYTICS.',
    },
    {
      q: 'Do I need existing followers to sell products?',
      a: 'No! CreatorOS includes AI Product Builder tools to structure beginner guides and Notion templates, plus storefront link-in-bio pages to start selling from day 1.',
    },
    {
      q: 'What platforms can I publish to?',
      a: 'CreatorOS supports content management and scheduling architecture for Instagram, YouTube, LinkedIn, X (Twitter), and TikTok.',
    },
    {
      q: 'Is there a transaction fee on sales?',
      a: 'Creator Pro and Business plans feature 0% platform transaction fees on digital product sales.',
    },
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)', overflowX: 'hidden' }}>
      {/* Landing Navbar */}
      <header style={{ height: '70px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', position: 'sticky', top: 0, backgroundColor: 'var(--bg-header)', backdropFilter: 'blur(12px)', zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--color-ai-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800 }}>
            C
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }} className="heading-font">
            Creator<span style={{ color: 'var(--accent-primary)' }}>OS</span>
          </span>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={onStartCreating} className="btn btn-secondary btn-sm">Sign In</button>
          <button onClick={onStartCreating} className="btn btn-ai btn-sm">
            <span>Start Creating</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ padding: '80px 24px 60px 24px', textAlign: 'center', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', borderRadius: '999px', backgroundColor: 'var(--accent-light)', color: 'var(--accent-primary)', fontSize: '0.825rem', fontWeight: 600, marginBottom: '24px' }}>
          <Sparkles size={16} /> The AI-Native Creator Business Operating System
        </div>

        <h1 style={{ fontSize: 'clamp(2.4rem, 6vw, 4.2rem)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '20px' }} className="heading-font">
          Turn creativity into a <span className="gradient-ai-text">business.</span>
        </h1>

        <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', maxWidth: '680px', margin: '0 auto 36px auto', lineHeight: 1.6 }}>
          Create content, understand your audience, launch digital products, manage your brand, and grow revenue from one intelligent workspace.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '60px' }}>
          <button onClick={onStartCreating} className="btn btn-ai btn-lg">
            <span>Start Creating Free</span>
            <ArrowRight size={18} />
          </button>
          <button onClick={onStartCreating} className="btn btn-secondary btn-lg">
            <span>Explore CreatorOS</span>
          </button>
        </div>

        {/* Hero Product Preview UI Mockup */}
        <div className="card animate-fade-in" style={{ padding: '12px', borderRadius: 'var(--radius-xl)', boxShadow: '0 20px 60px rgba(99, 102, 241, 0.25)', border: '1px solid var(--border-color-hover)' }}>
          <div style={{ borderRadius: 'var(--radius-lg)', backgroundColor: '#090d16', border: '1px solid var(--border-color)', padding: '24px', textAlign: 'left' }}>
            {/* Mock Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px', marginBottom: '20px' }}>
              <div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800 }} className="heading-font">Good evening, Aarav 👋</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>CreatorOS Command Center Active</div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <span className="badge badge-success">+25.0% MoM</span>
                <span className="badge badge-ai">₹42,680 / mo</span>
              </div>
            </div>

            {/* Mock Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
              <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>CREATOR MOMENTUM</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-primary)', marginTop: '4px' }}>72 / 100</div>
              </div>
              <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>AI INSIGHT</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '4px' }}>"Python content receives 37% more saves than average."</div>
              </div>
              <div style={{ padding: '16px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>TOP SELLER</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-success)', marginTop: '4px' }}>Python Productivity Toolkit (284 sales)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Loop Diagram */}
      <section style={{ backgroundColor: 'var(--bg-card)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', padding: '60px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <span className="badge badge-ai" style={{ marginBottom: '12px' }}>The Core Creator Business Loop</span>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '32px' }} className="heading-font">
            How CreatorOS Drives Revenue Growth
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
            {['CREATE', 'PUBLISH', 'GROW', 'UNDERSTAND AUDIENCE', 'CREATE PRODUCT', 'SELL', 'ANALYZE REVENUE'].map((step, i) => (
              <div key={i} style={{ padding: '16px 10px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                {step}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section style={{ padding: '80px 24px', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, textAlign: 'center', marginBottom: '40px' }} className="heading-font">
          Frequently Asked Questions
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="card"
              style={{ cursor: 'pointer' }}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
            >
              <div style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{faq.q}</span>
                <span>{openFaq === i ? '−' : '+'}</span>
              </div>
              {openFaq === i && (
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '12px', lineHeight: 1.6 }}>
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ padding: '80px 24px', textAlign: 'center', backgroundColor: 'var(--bg-card)', borderTop: '1px solid var(--border-color)' }}>
        <h2 style={{ fontSize: '2.4rem', fontWeight: 800, marginBottom: '16px' }} className="heading-font">
          Ready to build your creator empire?
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '28px' }}>
          Join thousands of developers, designers, and educators turning attention into revenue.
        </p>
        <button onClick={onStartCreating} className="btn btn-ai btn-lg">
          <span>Start Creating Free</span>
          <ArrowRight size={18} />
        </button>
      </section>

      {/* Footer */}
      <footer style={{ padding: '24px 32px', borderTop: '1px solid var(--border-color)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        © 2026 CreatorOS Inc. Create. Grow. Monetize. All rights reserved.
      </footer>
    </div>
  );
};
