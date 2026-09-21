import React, { useState } from 'react';
import { Plus, Trash2, ExternalLink, Bot, Zap } from 'lucide-react';
import { useCreator } from '../context/CreatorContext';
import { useToast } from '../context/ToastContext';
import { CreatorCopilotEngine } from '../lib/ai/creatorCopilotEngine';
import type { ProductType } from '../types';

export const ProductsPage: React.FC<{ openPublicStore: () => void }> = ({ openPublicStore }) => {
  const { products, addProduct, deleteProduct, updateProduct } = useCreator();
  const { showToast } = useToast();
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [type, setType] = useState<ProductType>('ebook');
  const [price, setPrice] = useState(999);
  const [description, setDescription] = useState('');
  const [coverImage] = useState('https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&auto=format&fit=crop&q=80');

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addProduct({
      creatorId: 'creator_aarav_001',
      title,
      type,
      price,
      currency: '₹',
      description,
      salesCopy: description,
      coverImage,
      features: ['Full Digital Access', 'Lifetime Updates', 'Community Access'],
      status: 'published',
    });

    showToast('Product Created!', 'success', `${title} is live in your CreatorOS storefront.`);
    setTitle('');
    setDescription('');
    setShowAddModal(false);
  };

  const handleAIGenerateProduct = async () => {
    setIsGenerating(true);
    const result = await CreatorCopilotEngine.generateProductIdea(aiPrompt || 'Python Beginner Guide');
    setIsGenerating(false);

    addProduct({
      creatorId: 'creator_aarav_001',
      title: result.title,
      type: result.type,
      price: result.suggestedPrice,
      currency: '₹',
      description: result.description,
      salesCopy: result.salesCopy,
      coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&auto=format&fit=crop&q=80',
      features: result.features,
      status: 'published',
      faq: result.faqs,
    });

    setShowAIModal(false);
    showToast('AI Product Generated!', 'success', `${result.title} auto-generated with full sales copy.`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }} className="heading-font">
            Digital Products & Services
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Turn your knowledge, templates, and creative assets into revenue.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={openPublicStore} className="btn btn-secondary btn-sm">
            <ExternalLink size={15} />
            <span>View Live Store</span>
          </button>
          <button onClick={() => setShowAIModal(true)} className="btn btn-ai btn-sm">
            <Bot size={15} />
            <span>AI Product Generator</span>
          </button>
          <button onClick={() => setShowAddModal(true)} className="btn btn-primary btn-sm">
            <Plus size={15} />
            <span>New Product</span>
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {products.map((prod) => (
          <div key={prod.id} className="card" style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
            {/* Image Banner */}
            <div style={{ height: '160px', position: 'relative', overflow: 'hidden' }}>
              <img src={prod.coverImage} alt={prod.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', top: 10, right: 10 }}>
                <span className={`badge ${prod.status === 'published' ? 'badge-success' : 'badge-neutral'}`}>
                  {prod.status}
                </span>
              </div>
            </div>

            {/* Content Body */}
            <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '4px' }}>
                  {prod.type}
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }} className="heading-font">
                  {prod.title}
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '16px' }}>
                  {prod.description}
                </p>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '12px', marginBottom: '12px' }}>
                  <div>
                    <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }} className="heading-font">
                      {prod.currency}{prod.price}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {prod.salesCount} Sales ({prod.currency}{prod.revenue.toLocaleString()})
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => updateProduct(prod.id, { status: prod.status === 'published' ? 'draft' : 'published' })} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                    {prod.status === 'published' ? 'Unpublish' : 'Publish'}
                  </button>
                  <button onClick={() => deleteProduct(prod.id)} className="btn btn-secondary btn-sm" style={{ color: 'var(--color-danger)' }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Product Modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(5, 7, 12, 0.8)', backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '480px', padding: '24px' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '16px' }} className="heading-font">
              Create New Digital Product
            </h3>
            <form onSubmit={handleCreateProduct} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Product Title</label>
                <input type="text" className="input-field" placeholder="e.g. Python Automation Guide" value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Product Type</label>
                  <select className="input-field" value={type} onChange={(e) => setType(e.target.value as any)}>
                    <option value="ebook">Ebook / Guide</option>
                    <option value="template">Notion / Design Template</option>
                    <option value="course">Video Course</option>
                    <option value="preset">Preset / Code Snippet</option>
                    <option value="service">1:1 Service / Coaching</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Price (₹)</label>
                  <input type="number" className="input-field" value={price} onChange={(e) => setPrice(Number(e.target.value))} required />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Description & Sales Copy</label>
                <textarea className="input-field" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary btn-sm">Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm">Save & Publish</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AI Product Generator Modal */}
      {showAIModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(5, 7, 12, 0.8)', backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '480px', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--color-ai-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                <Zap size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }} className="heading-font">
                  Turn Knowledge into a Product
                </h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>AI will generate outline, sales copy, pricing, & launch plan</p>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                What concept or topic do you want to monetize?
              </label>
              <input type="text" className="input-field" placeholder="e.g. Beginner Python Study Guide..." value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button onClick={() => setShowAIModal(false)} className="btn btn-secondary btn-sm">Cancel</button>
              <button onClick={handleAIGenerateProduct} disabled={isGenerating} className="btn btn-ai btn-sm">
                <span>{isGenerating ? 'Generating Product...' : 'Generate AI Product'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
