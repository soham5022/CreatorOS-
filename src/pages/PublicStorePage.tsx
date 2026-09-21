import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, ArrowLeft, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCreator } from '../context/CreatorContext';
import { useToast } from '../context/ToastContext';
import type { Product } from '../types';

interface PublicStorePageProps {
  onBackToApp: () => void;
}

export const PublicStorePage: React.FC<PublicStorePageProps> = ({ onBackToApp }) => {
  const { profile, products, processDemoCheckout } = useCreator();
  const { showToast } = useToast();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);

  // Checkout form
  const [custName, setCustName] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [coupon, setCoupon] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const publishedProducts = products.filter((p) => p.status === 'published');

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct || !custName || !custEmail) return;

    setIsProcessing(true);
    setTimeout(() => {
      processDemoCheckout(selectedProduct.id, custName, custEmail);
      setIsProcessing(false);
      setOrderComplete(true);

      // Trigger Confetti Celebration!
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (err) {
        // Fallback
      }
      showToast('Order Confirmed!', 'success', 'Demo order processed successfully.');
    }, 1000);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)' }}>
      {/* Top Banner Bar */}
      <div style={{ padding: '12px 24px', backgroundColor: 'var(--bg-header)', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={onBackToApp} className="btn btn-secondary btn-sm">
          <ArrowLeft size={15} />
          <span>Back to CreatorOS App</span>
        </button>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Public Storefront Preview Mode • /store/{profile.handle}
        </span>
      </div>

      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '40px 24px' }}>
        {/* Creator Profile Storefront Banner */}
        <div className="card" style={{ padding: '32px', textAlign: 'center', marginBottom: '36px', background: 'linear-gradient(180deg, var(--bg-card) 0%, var(--bg-main) 100%)' }}>
          <img
            src={profile.avatar}
            alt={profile.name}
            style={{ width: '96px', height: '96px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--accent-primary)', margin: '0 auto 16px auto' }}
          />
          <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '6px' }} className="heading-font">
            {profile.name}
          </h1>
          <div style={{ fontSize: '0.9rem', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '12px' }}>
            @{profile.handle} • {profile.niche}
          </div>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto 20px auto', lineHeight: 1.6 }}>
            {profile.bio}
          </p>

          {/* Social Badges */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {profile.connectedPlatforms.filter((p) => p.connected).map((plat, i) => (
              <span key={i} className="badge badge-neutral" style={{ textTransform: 'capitalize', fontSize: '0.725rem', padding: '4px 12px' }}>
                {plat.platform}: {(plat.followers / 1000).toFixed(1)}k
              </span>
            ))}
          </div>
        </div>

        {/* Featured Storefront Products */}
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '16px' }} className="heading-font">
            Digital Products & Resources
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {publishedProducts.map((prod) => (
              <div
                key={prod.id}
                className="card"
                style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s ease' }}
                onClick={() => {
                  setSelectedProduct(prod);
                  setShowCheckout(true);
                  setOrderComplete(false);
                }}
              >
                <div style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
                  <img src={prod.coverImage} alt={prod.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', bottom: 10, left: 10 }}>
                    <span className="badge badge-ai" style={{ backgroundColor: 'rgba(10, 13, 20, 0.85)', backdropFilter: 'blur(4px)' }}>
                      {prod.type}
                    </span>
                  </div>
                </div>

                <div style={{ padding: '18px' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }} className="heading-font">
                    {prod.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
                    {prod.description}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                    <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-success)' }} className="heading-font">
                      {prod.currency}{prod.price}
                    </div>
                    <button className="btn btn-primary btn-sm">
                      <span>Get Instant Access</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Signup Banner */}
        <div className="card" style={{ marginTop: '48px', padding: '32px', textAlign: 'center', backgroundColor: 'var(--bg-card)' }}>
          <Mail size={32} color="var(--accent-primary)" style={{ margin: '0 auto 12px auto' }} />
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '6px' }} className="heading-font">
            Join {profile.name}'s Weekly Digest
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', maxWidth: '440px', margin: '0 auto 18px auto' }}>
            Get Python tips, developer insights, and exclusive product discounts delivered directly to your inbox.
          </p>
          <div style={{ display: 'flex', maxWidth: '400px', margin: '0 auto', gap: '8px' }}>
            <input type="email" className="input-field" placeholder="Enter your email..." />
            <button className="btn btn-primary btn-sm">Subscribe</button>
          </div>
        </div>
      </div>

      {/* Demo Checkout Modal */}
      {showCheckout && selectedProduct && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(5, 7, 12, 0.85)', backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '520px', padding: '28px' }}>
            {!orderComplete ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div>
                    <span className="badge badge-ai" style={{ marginBottom: '4px' }}>Secure Creator Checkout</span>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }} className="heading-font">{selectedProduct.title}</h3>
                  </div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-success)' }} className="heading-font">
                    {selectedProduct.currency}{selectedProduct.price}
                  </div>
                </div>

                <form onSubmit={handleCheckoutSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Your Name</label>
                    <input type="text" className="input-field" placeholder="e.g. Sanya Sharma" value={custName} onChange={(e) => setCustName(e.target.value)} required />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Email Address (for instant file delivery)</label>
                    <input type="email" className="input-field" placeholder="sanya@example.com" value={custEmail} onChange={(e) => setCustEmail(e.target.value)} required />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Coupon Code (Optional)</label>
                    <input type="text" className="input-field" placeholder="e.g. CREATOR10" value={coupon} onChange={(e) => setCoupon(e.target.value)} />
                  </div>

                  <div style={{ padding: '10px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)', fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ShieldCheck size={16} color="var(--color-success)" />
                    <span>256-bit SSL Demo Encrypted Payment. Instant Access Provided.</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                    <button type="button" onClick={() => setShowCheckout(false)} className="btn btn-secondary btn-sm">Cancel</button>
                    <button type="submit" disabled={isProcessing} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                      <span>{isProcessing ? 'Processing Order...' : `Pay ${selectedProduct.currency}${selectedProduct.price}`}</span>
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '16px 0' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: 'var(--color-success-bg)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
                  <CheckCircle2 size={32} />
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '6px' }} className="heading-font">
                  Payment Successful! 🎉
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                  Thank you <strong>{custName}</strong>! Access link sent to <strong>{custEmail}</strong>.
                </p>
                <button onClick={() => setShowCheckout(false)} className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                  Done & Return to Store
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
