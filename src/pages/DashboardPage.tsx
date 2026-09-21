import React, { useState } from 'react';
import {
  Sparkles,
  Zap,
  CheckCircle2,
  Circle,
  Plus,
  ArrowUpRight,
  ShoppingBag,
  Bot,
  Clock,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { useCreator } from '../context/CreatorContext';

interface DashboardPageProps {
  setActiveTab: (tab: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ setActiveTab }) => {
  const { profile, tasks, toggleTask, addTask, products, setCopilotDrawerOpen } = useCreator();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [showAddTask, setShowAddTask] = useState(false);

  // Time based greeting helper
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask(newTaskTitle, 'medium', 15);
    setNewTaskTitle('');
    setShowAddTask(false);
  };

  const revenueSources = [
    { label: 'Products', amount: '₹28,370', percentage: '66%' },
    { label: 'Services', amount: '₹8,500', percentage: '20%' },
    { label: 'Memberships', amount: '₹3,810', percentage: '9%' },
    { label: 'Affiliates', amount: '₹2,000', percentage: '5%' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '40px' }}>
      {/* 1. Header Greeting & Quick Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }} className="heading-font">
            {getGreeting()}, {profile.name} 👋
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Here is how your creator business is performing today.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setActiveTab('create')} className="btn btn-ai btn-sm">
            <Sparkles size={15} />
            <span>Create Studio</span>
          </button>
          <button onClick={() => setActiveTab('products')} className="btn btn-secondary btn-sm">
            <ShoppingBag size={15} />
            <span>New Product</span>
          </button>
        </div>
      </div>

      {/* 2. AI Business Insight Banner */}
      <div
        className="card animate-fade-in"
        style={{
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(168, 85, 247, 0.12) 100%)',
          border: '1px solid rgba(139, 92, 246, 0.3)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', maxWidth: '680px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'var(--color-ai-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              flexShrink: 0,
            }}
          >
            <Zap size={20} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span className="badge badge-ai">AI Revenue Intelligence</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Updated 1 hour ago</span>
            </div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }} className="heading-font">
              "Your Python productivity content received 37% more saves than average."
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Audience retention spikes on tutorial carousels. Consider packaging this topic into a downloadable study guide or Notion toolkit.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => setActiveTab('products')} className="btn btn-primary btn-sm">
            <span>Create Product</span>
          </button>
          <button onClick={() => setCopilotDrawerOpen(true)} className="btn btn-secondary btn-sm">
            <Bot size={14} />
            <span>Ask AI</span>
          </button>
        </div>
      </div>

      {/* 3. Top Metrics Row (Revenue Card & Creator Momentum Wheel) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {/* Revenue Overview Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Monthly Revenue
              </span>
              <span className="badge badge-success" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <ArrowUpRight size={12} /> +25.0% MoM
              </span>
            </div>

            <div style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '6px' }} className="heading-font">
              ₹{profile.currentMonthlyRevenue.toLocaleString()}
            </div>

            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
              Goal: ₹{profile.monthlyRevenueGoal.toLocaleString()} / month ({(profile.currentMonthlyRevenue / profile.monthlyRevenueGoal * 100).toFixed(0)}% achieved)
            </div>

            {/* Progress bar towards goal */}
            <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--bg-main)', borderRadius: '3px', overflow: 'hidden', marginBottom: '20px' }}>
              <div
                style={{
                  width: `${Math.min(100, (profile.currentMonthlyRevenue / profile.monthlyRevenueGoal) * 100)}%`,
                  height: '100%',
                  backgroundColor: 'var(--color-success)',
                  borderRadius: '3px',
                }}
              />
            </div>
          </div>

          {/* Revenue Source breakdown pills */}
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Revenue Channels
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
              {revenueSources.map((src, i) => (
                <div
                  key={i}
                  style={{
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--bg-main)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.78rem',
                  }}
                >
                  <span style={{ color: 'var(--text-secondary)' }}>{src.label}</span>
                  <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{src.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Creator Momentum Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Creator Momentum
                </span>
                <span className="badge badge-ai" style={{ fontSize: '0.65rem' }}>OS Score</span>
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-primary)' }} className="heading-font">
                {profile.momentum.totalScore}<span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>/100</span>
              </div>
            </div>

            {/* Health Bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
              {[
                { label: 'Audience Growth', score: profile.momentum.audience, color: '#6366f1' },
                { label: 'Content Volume', score: profile.momentum.content, color: '#10b981' },
                { label: 'Product Portfolio', score: profile.momentum.products, color: '#f59e0b' },
                { label: 'Revenue Health', score: profile.momentum.revenue, color: '#ec4899' },
                { label: 'Consistency', score: profile.momentum.consistency, color: '#8b5cf6' },
              ].map((item, idx) => (
                <div key={idx}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '4px' }}>
                    <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{item.label}</span>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 700 }}>{item.score}</span>
                  </div>
                  <div style={{ width: '100%', height: '5px', backgroundColor: 'var(--bg-main)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${item.score}%`, height: '100%', backgroundColor: item.color, borderRadius: '3px' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '16px', fontSize: '0.7rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldCheck size={14} color="var(--accent-primary)" />
            <span>Creator Momentum is a CreatorOS-generated health indicator.</span>
          </div>
        </div>
      </div>

      {/* 4. Today's Plan & Quick Product Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {/* Today's Creator Plan */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }} className="heading-font">
                Today's Creator Plan
              </h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {tasks.filter((t) => t.completed).length} of {tasks.length} tasks completed
              </p>
            </div>
            <button
              onClick={() => setShowAddTask(!showAddTask)}
              style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', fontWeight: 600 }}
            >
              <Plus size={16} /> Add Task
            </button>
          </div>

          {showAddTask && (
            <form onSubmit={handleCreateTask} style={{ marginBottom: '14px', display: 'flex', gap: '8px' }}>
              <input
                type="text"
                className="input-field"
                placeholder="What needs to be done today?"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-sm">Add</button>
            </form>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {tasks.map((task) => (
              <div
                key={task.id}
                onClick={() => toggleTask(task.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: task.completed ? 'var(--bg-main)' : 'var(--bg-card-hover)',
                  border: '1px solid var(--border-color)',
                  cursor: 'pointer',
                  opacity: task.completed ? 0.6 : 1,
                  transition: 'all 0.15s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {task.completed ? (
                    <CheckCircle2 size={18} color="var(--color-success)" />
                  ) : (
                    <Circle size={18} color="var(--text-muted)" />
                  )}
                  <span
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      textDecoration: task.completed ? 'line-through' : 'none',
                    }}
                  >
                    {task.title}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="badge badge-neutral" style={{ fontSize: '0.65rem' }}>
                    <Clock size={10} style={{ marginRight: '3px' }} />
                    {task.estimatedMins}m
                  </span>
                  <span
                    className={`badge ${
                      task.priority === 'high'
                        ? 'badge-warning'
                        : task.priority === 'medium'
                        ? 'badge-ai'
                        : 'badge-neutral'
                    }`}
                    style={{ fontSize: '0.65rem' }}
                  >
                    {task.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Digital Products Overview */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }} className="heading-font">
                Top Digital Products
              </h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {products.filter((p) => p.status === 'published').length} active products live in store
              </p>
            </div>
            <button
              onClick={() => setActiveTab('products')}
              style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              View All <ChevronRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {products.slice(0, 3).map((prod) => (
              <div
                key={prod.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-main)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img
                    src={prod.coverImage}
                    alt={prod.title}
                    style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {prod.title}
                    </div>
                    <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>
                      {prod.salesCount} sales • {prod.currency}{prod.price}
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-success)' }}>
                    {prod.currency}{prod.revenue.toLocaleString()}
                  </div>
                  <span className={`badge ${prod.status === 'published' ? 'badge-success' : 'badge-neutral'}`} style={{ fontSize: '0.625rem' }}>
                    {prod.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
