import React, { useState } from 'react';
import { ArrowUpRight, Bot, Sparkles } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useCreator } from '../context/CreatorContext';

export const RevenuePage: React.FC = () => {
  const { profile, orders, products, setCopilotDrawerOpen } = useCreator();
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);

  const revenueData = [
    { month: 'Apr', revenue: 14200, orders: 18 },
    { month: 'May', revenue: 19800, orders: 24 },
    { month: 'Jun', revenue: 26400, orders: 31 },
    { month: 'Jul', revenue: 31000, orders: 38 },
    { month: 'Aug', revenue: 34150, orders: 42 },
    { month: 'Sep', revenue: profile.currentMonthlyRevenue, orders: orders.length + 45 },
  ];

  const handleAskRevenueCopilot = (question: string) => {
    setSelectedQuestion(question);
    if (question.includes('drop')) {
      setAiAnswer('Revenue grew by +25.0% MoM! No drop detected. Your top conversion surge occurred after publishing the Python Productivity carousel.');
    } else if (question.includes('best')) {
      setAiAnswer(`Your top performing product is "${products[0]?.title || 'Python Productivity Toolkit'}" generating ${products[0]?.currency || '₹'}${products[0]?.revenue.toLocaleString()} across ${products[0]?.salesCount} orders.`);
    } else {
      setAiAnswer('Recommendation: Launch a lightweight $9 Notion content dashboard template. Developers respond with a 4.2% conversion rate to downloadable workflow systems.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }} className="heading-font">
            Revenue Dashboard
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Financial analytics, payout tracking, and AI revenue intelligence.
          </p>
        </div>

        <button onClick={() => setCopilotDrawerOpen(true)} className="btn btn-ai btn-sm">
          <Bot size={15} />
          <span>Ask Revenue Copilot</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        <div className="card">
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Current Month</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-success)', margin: '4px 0' }} className="heading-font">
            ₹{profile.currentMonthlyRevenue.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <ArrowUpRight size={12} color="var(--color-success)" /> +25.0% MoM
          </div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Annual Run Rate</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', margin: '4px 0' }} className="heading-font">
            ₹{(profile.currentMonthlyRevenue * 12).toLocaleString()}
          </div>
          <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>Projected 12-Month ARR</div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Average Order Value</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-primary)', margin: '4px 0' }} className="heading-font">
            ₹1,240
          </div>
          <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>+12% from bundles</div>
        </div>

        <div className="card">
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Pending Payout</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-warning)', margin: '4px 0' }} className="heading-font">
            ₹18,450
          </div>
          <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>Auto-transfer in 3 days</div>
        </div>
      </div>

      {/* AI Revenue Copilot Widget */}
      <div className="card" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(99, 102, 241, 0.1) 100%)', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Sparkles size={18} color="#a855f7" />
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }} className="heading-font">
            Revenue Copilot Insights
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
          {['Why did my revenue drop?', 'Which product is performing best?', 'What should I sell next?'].map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleAskRevenueCopilot(q)}
              style={{
                padding: '6px 12px',
                borderRadius: '999px',
                backgroundColor: selectedQuestion === q ? 'var(--accent-primary)' : 'var(--bg-card)',
                color: selectedQuestion === q ? '#ffffff' : 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
                fontSize: '0.78rem',
                cursor: 'pointer',
              }}
            >
              {q}
            </button>
          ))}
        </div>

        {aiAnswer && (
          <div style={{ padding: '12px 14px', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-main)', border: '1px solid var(--border-color)', fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
            🤖 {aiAnswer}
          </div>
        )}
      </div>

      {/* Recharts Revenue Trend */}
      <div className="card">
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '16px' }} className="heading-font">
          6-Month Revenue Trajectory (₹)
        </h3>
        <div style={{ width: '100%', height: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#121722', borderColor: '#1e2636', color: '#fff' }} />
              <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Orders Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)', fontWeight: 700, fontSize: '0.95rem' }} className="heading-font">
          Recent Orders
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-main)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.725rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '12px 16px' }}>Order</th>
              <th style={{ padding: '12px 16px' }}>Customer</th>
              <th style={{ padding: '12px 16px' }}>Product</th>
              <th style={{ padding: '12px 16px' }}>Amount</th>
              <th style={{ padding: '12px 16px' }}>Payment</th>
              <th style={{ padding: '12px 16px' }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((ord) => (
              <tr key={ord.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '12px 16px', fontWeight: 600, color: 'var(--accent-primary)' }}>{ord.orderNumber}</td>
                <td style={{ padding: '12px 16px', color: 'var(--text-primary)' }}>{ord.customerName}</td>
                <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{ord.productTitle}</td>
                <td style={{ padding: '12px 16px', fontWeight: 700, color: 'var(--color-success)' }}>{ord.currency}{ord.amount}</td>
                <td style={{ padding: '12px 16px', color: 'var(--text-muted)', fontSize: '0.75rem' }}>{ord.paymentMethod}</td>
                <td style={{ padding: '12px 16px', color: 'var(--text-muted)', fontSize: '0.75rem' }}>{ord.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
