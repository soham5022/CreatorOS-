import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCreator } from '../context/CreatorContext';

interface OnboardingPageProps {
  onComplete: () => void;
}

export const OnboardingPage: React.FC<OnboardingPageProps> = ({ onComplete }) => {
  const { completeOnboarding } = useAuth();
  const { updateProfile } = useCreator();
  const [step, setStep] = useState(1);

  const [discipline, setDiscipline] = useState('Coding & Education');
  const [goals, setGoals] = useState<string[]>(['Make money', 'Sell products']);
  const [platforms, setPlatforms] = useState<string[]>(['Instagram', 'YouTube', 'LinkedIn', 'X']);
  const [niche, setNiche] = useState('Tech & Productivity');
  const [targetAudience, setTargetAudience] = useState('Developers and solopreneurs looking to monetize technical skills.');
  const [sellingStatus, setSellingStatus] = useState('Selling digital products');
  const [monthlyGoal, setMonthlyGoal] = useState(100000);

  const disciplinesList = [
    'Videos & Shorts',
    'Design & UI/UX',
    'Writing & Newsletters',
    'Coding & Education',
    'Photography & Visuals',
    'Coaching & Mentorship',
    'Music & Audio',
    'Solopreneurship',
  ];

  const goalsList = [
    'Grow audience',
    'Make money',
    'Build personal brand',
    'Sell products',
    'Find high-ticket clients',
    'Grow community',
  ];

  const handleFinish = () => {
    updateProfile({
      category: discipline,
      niche,
      targetAudience,
      monthlyRevenueGoal: monthlyGoal,
    });
    completeOnboarding();
    onComplete();
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-main)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <div
        className="card animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '640px',
          padding: '36px',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        {/* Step Indicator */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'var(--color-ai-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800 }}>
              C
            </div>
            <span style={{ fontWeight: 800, fontSize: '1rem' }} className="heading-font">
              CreatorOS Setup
            </span>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            Step {step} of 8
          </span>
        </div>

        {/* Progress bar */}
        <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--border-color)', borderRadius: '2px', marginBottom: '28px', overflow: 'hidden' }}>
          <div
            style={{
              width: `${(step / 8) * 100}%`,
              height: '100%',
              backgroundColor: 'var(--accent-primary)',
              transition: 'width 0.3s ease',
            }}
          />
        </div>

        {/* STEP 1: What do you create? */}
        {step === 1 && (
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }} className="heading-font">
              What do you create?
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '20px' }}>
              Select your primary creative focus so we can tailor your Create Studio & AI templates.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {disciplinesList.map((d) => (
                <div
                  key={d}
                  onClick={() => setDiscipline(d)}
                  style={{
                    padding: '14px',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${discipline === d ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                    backgroundColor: discipline === d ? 'var(--accent-light)' : 'var(--bg-main)',
                    color: discipline === d ? 'var(--accent-primary)' : 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{d}</span>
                  {discipline === d && <Check size={16} />}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Goals */}
        {step === 2 && (
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }} className="heading-font">
              What are you trying to achieve?
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '20px' }}>
              Select all core outcomes you want to drive with CreatorOS.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {goalsList.map((g) => {
                const selected = goals.includes(g);
                return (
                  <div
                    key={g}
                    onClick={() => {
                      if (selected) setGoals(goals.filter((item) => item !== g));
                      else setGoals([...goals, g]);
                    }}
                    style={{
                      padding: '14px',
                      borderRadius: 'var(--radius-md)',
                      border: `1px solid ${selected ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                      backgroundColor: selected ? 'var(--accent-light)' : 'var(--bg-main)',
                      color: selected ? 'var(--accent-primary)' : 'var(--text-primary)',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>{g}</span>
                    {selected && <Check size={16} />}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: Platforms */}
        {step === 3 && (
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }} className="heading-font">
              What platforms do you publish on?
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '20px' }}>
              Connect your audience touchpoints for Content Intelligence analytics.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {['Instagram', 'YouTube', 'LinkedIn', 'X', 'TikTok', 'Newsletter'].map((p) => {
                const selected = platforms.includes(p);
                return (
                  <div
                    key={p}
                    onClick={() => {
                      if (selected) setPlatforms(platforms.filter((item) => item !== p));
                      else setPlatforms([...platforms, p]);
                    }}
                    style={{
                      padding: '14px',
                      borderRadius: 'var(--radius-md)',
                      border: `1px solid ${selected ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                      backgroundColor: selected ? 'var(--accent-light)' : 'var(--bg-main)',
                      color: selected ? 'var(--accent-primary)' : 'var(--text-primary)',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>{p}</span>
                    {selected && <Check size={16} />}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: Target Audience */}
        {step === 4 && (
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }} className="heading-font">
              Who is your audience?
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '20px' }}>
              Describe who you help so Creator Copilot can generate high-converting copy.
            </p>
            <textarea
              className="input-field"
              rows={4}
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g. Software engineers, designers, solopreneurs..."
            />
          </div>
        )}

        {/* STEP 5: Niche */}
        {step === 5 && (
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }} className="heading-font">
              What is your specific niche?
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '20px' }}>
              Define your core topic or domain of expertise.
            </p>
            <input
              type="text"
              className="input-field"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="e.g. Python Automation, SaaS UI Design..."
            />
          </div>
        )}

        {/* STEP 6: Selling Status */}
        {step === 6 && (
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }} className="heading-font">
              Do you already sell anything?
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '20px' }}>
              This helps set up your Product Builder and Storefront defaults.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Not selling yet (just starting)', 'Selling digital products / downloads', 'Selling 1:1 services / coaching', 'Running a recurring membership'].map((status) => (
                <div
                  key={status}
                  onClick={() => setSellingStatus(status)}
                  style={{
                    padding: '14px',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${sellingStatus === status ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                    backgroundColor: sellingStatus === status ? 'var(--accent-light)' : 'var(--bg-main)',
                    color: sellingStatus === status ? 'var(--accent-primary)' : 'var(--text-primary)',
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    cursor: 'pointer',
                  }}
                >
                  {status}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 7: Monthly Goal */}
        {step === 7 && (
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }} className="heading-font">
              What is your monthly revenue goal?
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '20px' }}>
              CreatorOS tracks your progress towards this milestone on your main dashboard.
            </p>
            <div style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--color-success)', marginBottom: '16px' }} className="heading-font">
              ₹{monthlyGoal.toLocaleString()}
              <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}> / month</span>
            </div>
            <input
              type="range"
              min={10000}
              max={500000}
              step={10000}
              value={monthlyGoal}
              onChange={(e) => setMonthlyGoal(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--accent-primary)' }}
            />
          </div>
        )}

        {/* STEP 8: Finish */}
        {step === 8 && (
          <div style={{ textAlign: 'center', padding: '12px 0' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--color-ai-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', margin: '0 auto 16px auto', boxShadow: 'var(--shadow-glow)' }}>
              <Sparkles size={32} />
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '8px' }} className="heading-font">
              Your CreatorOS is Ready!
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '440px', margin: '0 auto 24px auto' }}>
              We have customized your command center for <strong>{discipline}</strong> with a target goal of <strong>₹{monthlyGoal.toLocaleString()}/mo</strong>.
            </p>
            <button onClick={handleFinish} className="btn btn-ai btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
              <span>Launch CreatorOS</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* Buttons Nav */}
        {step < 8 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px', borderTop: '1px solid var(--border-color)', paddingTop: '18px' }}>
            {step > 1 ? (
              <button onClick={() => setStep(step - 1)} className="btn btn-secondary btn-sm">
                Back
              </button>
            ) : <div />}
            <button onClick={() => setStep(step + 1)} className="btn btn-primary btn-sm">
              <span>Next Step</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
