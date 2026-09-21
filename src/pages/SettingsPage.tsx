import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { useCreator } from '../context/CreatorContext';
import { useToast } from '../context/ToastContext';

export const SettingsPage: React.FC = () => {
  const { profile, updateProfile } = useCreator();
  const { showToast } = useToast();

  const [name, setName] = useState(profile.name);
  const [handle, setHandle] = useState(profile.handle);
  const [bio, setBio] = useState(profile.bio);
  const [niche, setNiche] = useState(profile.niche);
  const [goal, setGoal] = useState(profile.monthlyRevenueGoal);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      handle,
      bio,
      niche,
      monthlyRevenueGoal: goal,
    });
    showToast('Settings Saved!', 'success', 'Creator profile updated successfully.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '640px' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }} className="heading-font">
          Account & OS Settings
        </h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Manage profile details, revenue targets, and connected platforms.
        </p>
      </div>

      <div className="card">
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Full Name</label>
            <input type="text" className="input-field" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Creator Handle (@)</label>
            <input type="text" className="input-field" value={handle} onChange={(e) => setHandle(e.target.value)} required />
          </div>

          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Niche / Focus</label>
            <input type="text" className="input-field" value={niche} onChange={(e) => setNiche(e.target.value)} required />
          </div>

          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Monthly Revenue Target (₹)</label>
            <input type="number" className="input-field" value={goal} onChange={(e) => setGoal(Number(e.target.value))} required />
          </div>

          <div>
            <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Bio / Description</label>
            <textarea className="input-field" rows={3} value={bio} onChange={(e) => setBio(e.target.value)} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
            <button type="submit" className="btn btn-primary btn-sm">
              <Save size={15} />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
