import React from 'react';
import { Check } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export const PricingPage: React.FC<{ onSelectPlan?: () => void }> = ({ onSelectPlan }) => {
  const { showToast } = useToast();

  const handleChoose = (planName: string) => {
    showToast(`Subscribed to ${planName}!`, 'success', 'Plan upgrade simulated.');
    if (onSelectPlan) onSelectPlan();
  };

  const plans = [
    {
      name: 'Free',
      price: '₹0',
      period: 'forever',
      description: 'Essential tools to launch your creator business.',
      features: [
        'Up to 3 Digital Products',
        'Create Studio Canvas Editor',
        'Basic Storefront (/store/[handle])',
        '10 AI Generations / month',
        'Basic Revenue & Order Tracking',
      ],
      cta: 'Current Plan',
      isPopular: false,
    },
    {
      name: 'Creator Pro',
      price: '₹699',
      period: 'per month',
      description: 'For growing creators scaling digital sales & content.',
      features: [
        'Unlimited Digital Products & Services',
        'Unlimited AI Content & Product Generations',
        'Full Content Intelligence & Revenue Attribution',
        'Custom Storefront Branding & Domains',
        'Automated Email Newsletter Broadcasts',
        'Priority Sponsorship Media Kit Generator',
      ],
      cta: 'Upgrade to Pro',
      isPopular: true,
    },
    {
      name: 'Business',
      price: '₹1,999',
      period: 'per month',
      description: 'For creator agencies, teams & high-volume sellers.',
      features: [
        'Everything in Creator Pro',
        'Multi-member Team Workspace (3 seats)',
        '0% Transaction Fee on Creator Sales',
        'Advanced Revenue Copilot Custom Prompts',
        'Dedicated VIP Account Manager',
      ],
      cta: 'Upgrade to Business',
      isPopular: false,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', maxWidth: '1000px', margin: '0 auto', padding: '20px 0' }}>
      <div style={{ textAlign: 'center' }}>
        <span className="badge badge-ai" style={{ marginBottom: '8px' }}>Simple Transparent Pricing</span>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '8px' }} className="heading-font">
          Turn your creativity into a business.
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '520px', margin: '0 auto' }}>
          Choose the plan that fits your growth stage. Upgrade or downgrade anytime.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className="card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '32px 24px',
              border: plan.isPopular ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)',
              position: 'relative',
              backgroundColor: plan.isPopular ? 'var(--bg-card)' : 'var(--bg-card)',
              boxShadow: plan.isPopular ? 'var(--shadow-glow)' : 'var(--shadow-md)',
            }}
          >
            {plan.isPopular && (
              <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)' }}>
                <span className="badge badge-ai" style={{ background: 'var(--color-ai-gradient)', color: '#fff', padding: '4px 12px' }}>
                  Most Popular
                </span>
              </div>
            )}

            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '4px' }} className="heading-font">
                {plan.name}
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                {plan.description}
              </p>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '24px' }}>
                <span style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)' }} className="heading-font">
                  {plan.price}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>/ {plan.period}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
                {plan.features.map((feat, fIdx) => (
                  <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                    <Check size={16} color="var(--color-success)" style={{ flexShrink: 0 }} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleChoose(plan.name)}
              className={plan.isPopular ? 'btn btn-ai btn-lg' : 'btn btn-secondary btn-lg'}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <span>{plan.cta}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
