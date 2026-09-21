import React, { useState } from 'react';
import { useCreator } from '../context/CreatorContext';

export const CustomersPage: React.FC = () => {
  const { customers } = useCreator();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = customers.filter(
    (c) => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }} className="heading-font">
          Customers CRM
        </h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Manage your customer relationship database, purchase histories, and lifetime value.
        </p>
      </div>

      {/* Search */}
      <div style={{ maxWidth: '360px' }}>
        <input
          type="text"
          className="input-field"
          placeholder="Search by customer name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Customers Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-main)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.725rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '12px 16px' }}>Customer</th>
              <th style={{ padding: '12px 16px' }}>Products Purchased</th>
              <th style={{ padding: '12px 16px' }}>Total Spent</th>
              <th style={{ padding: '12px 16px' }}>Last Purchase</th>
              <th style={{ padding: '12px 16px' }}>Segment Tag</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((cust) => (
              <tr key={cust.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src={cust.avatar} alt={cust.name} style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{cust.name}</div>
                      <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>{cust.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '14px 16px', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                  {cust.productsPurchased.join(', ')}
                </td>
                <td style={{ padding: '14px 16px', fontWeight: 700, color: 'var(--color-success)' }}>
                  ₹{cust.totalSpent.toLocaleString()}
                </td>
                <td style={{ padding: '14px 16px', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                  {cust.lastPurchaseDate}
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <span className={`badge ${cust.tag === 'VIP' ? 'badge-ai' : cust.tag === 'Repeat' ? 'badge-success' : 'badge-neutral'}`}>
                    {cust.tag}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
