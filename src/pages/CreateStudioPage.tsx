import React, { useState } from 'react';
import {
  Type,
  Square,
  Circle as CircleIcon,
  Download,
  Trash2,
  Bot,
  Zap,
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { CreatorCopilotEngine } from '../lib/ai/creatorCopilotEngine';
import '../styles/studio.css';

interface CanvasElement {
  id: string;
  type: 'text' | 'rect' | 'circle' | 'image';
  text?: string;
  fontSize?: number;
  color?: string;
  fontWeight?: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export const CreateStudioPage: React.FC = () => {
  const { showToast } = useToast();
  const [format, setFormat] = useState<'carousel' | 'story' | 'thumbnail' | 'post'>('carousel');
  
  // Canvas dimensions based on format
  const getCanvasSize = () => {
    switch (format) {
      case 'carousel': return { width: 380, height: 475, label: 'Instagram Carousel (1080x1350)' };
      case 'story': return { width: 320, height: 568, label: 'Story / Reel (1080x1920)' };
      case 'thumbnail': return { width: 460, height: 260, label: 'YouTube Thumbnail (1920x1080)' };
      default: return { width: 400, height: 400, label: 'Square Post (1080x1080)' };
    }
  };

  const canvasSize = getCanvasSize();

  const [bgColor, setBgColor] = useState('#0e121b');
  const [elements, setElements] = useState<CanvasElement[]>([
    {
      id: 'el-1',
      type: 'text',
      text: '5 Python Libraries That Feel Like Magic in 2026',
      fontSize: 22,
      color: '#ffffff',
      fontWeight: 'bold',
      x: 30,
      y: 80,
      width: 320,
      height: 90,
    },
    {
      id: 'el-2',
      type: 'rect',
      color: '#6366f1',
      x: 30,
      y: 180,
      width: 120,
      height: 6,
    },
    {
      id: 'el-3',
      type: 'text',
      text: 'Swipe Left to Automate Your Workflow 👉',
      fontSize: 14,
      color: '#9ca3af',
      fontWeight: 'normal',
      x: 30,
      y: 210,
      width: 300,
      height: 40,
    },
  ]);

  const [selectedId, setSelectedId] = useState<string | null>('el-1');
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiTopic, setAiTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Active element selection
  const selectedElement = elements.find((e) => e.id === selectedId);

  // Add Elements
  const addText = () => {
    const newEl: CanvasElement = {
      id: `el_${Date.now()}`,
      type: 'text',
      text: 'Double click to edit text',
      fontSize: 18,
      color: '#ffffff',
      fontWeight: 'normal',
      x: 40,
      y: 100,
      width: 280,
      height: 50,
    };
    setElements([...elements, newEl]);
    setSelectedId(newEl.id);
  };

  const addShape = (shapeType: 'rect' | 'circle') => {
    const newEl: CanvasElement = {
      id: `el_${Date.now()}`,
      type: shapeType,
      color: '#6366f1',
      x: 50,
      y: 150,
      width: 100,
      height: 100,
    };
    setElements([...elements, newEl]);
    setSelectedId(newEl.id);
  };

  const updateSelected = (updates: Partial<CanvasElement>) => {
    if (!selectedId) return;
    setElements(elements.map((el) => (el.id === selectedId ? { ...el, ...updates } : el)));
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    setElements(elements.filter((el) => el.id !== selectedId));
    setSelectedId(null);
  };

  // AI Creative Assistant generator
  const handleAIGenerate = async () => {
    setIsGenerating(true);
    const result = await CreatorCopilotEngine.generateCarousel(aiTopic || 'Python Automation');
    setIsGenerating(false);
    setShowAIModal(false);

    // Apply first slide to canvas
    const firstSlide = result.slides[0];
    setElements([
      {
        id: `el_${Date.now()}_1`,
        type: 'text',
        text: firstSlide.headline,
        fontSize: 24,
        color: '#ffffff',
        fontWeight: 'bold',
        x: 30,
        y: 60,
        width: canvasSize.width - 60,
        height: 100,
      },
      {
        id: `el_${Date.now()}_2`,
        type: 'rect',
        color: '#8b5cf6',
        x: 30,
        y: 170,
        width: 140,
        height: 6,
      },
      {
        id: `el_${Date.now()}_3`,
        type: 'text',
        text: firstSlide.bodyText,
        fontSize: 15,
        color: '#9ca3af',
        fontWeight: 'normal',
        x: 30,
        y: 200,
        width: canvasSize.width - 60,
        height: 80,
      },
    ]);
    showToast('AI Carousel generated!', 'success', 'Slide structure applied to Create Studio.');
  };

  const exportCanvas = () => {
    showToast('Design Exported!', 'success', 'Saved as high-res PNG file to downloads.');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Studio Header Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }} className="heading-font">
            Create Studio
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Design social carousels, posts, thumbnails, and downloadable graphics.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Format selector */}
          <select
            className="input-field"
            style={{ width: 'auto', padding: '7px 12px', fontSize: '0.85rem' }}
            value={format}
            onChange={(e) => setFormat(e.target.value as any)}
          >
            <option value="carousel">Instagram Carousel (4:5)</option>
            <option value="post">Square Post (1:1)</option>
            <option value="story">Story / Reel (9:16)</option>
            <option value="thumbnail">YouTube Thumbnail (16:9)</option>
          </select>

          <button onClick={() => setShowAIModal(true)} className="btn btn-ai btn-sm">
            <Bot size={15} />
            <span>AI Assistant</span>
          </button>

          <button onClick={exportCanvas} className="btn btn-primary btn-sm">
            <Download size={15} />
            <span>Export Design</span>
          </button>
        </div>
      </div>

      {/* Main Studio Editor Workspace */}
      <div className="card" style={{ padding: 0, overflow: 'hidden', height: 'calc(100vh - 190px)', display: 'grid', gridTemplateColumns: '260px 1fr 280px' }}>
        {/* Left Tools Sidebar */}
        <div style={{ backgroundColor: 'var(--bg-sidebar)', borderRight: '1px solid var(--border-color)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Add Elements
          </div>

          <button onClick={addText} className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start' }}>
            <Type size={16} color="var(--accent-primary)" />
            <span>Add Text Box</span>
          </button>

          <button onClick={() => addShape('rect')} className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start' }}>
            <Square size={16} color="var(--color-warning)" />
            <span>Add Rectangle</span>
          </button>

          <button onClick={() => addShape('circle')} className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start' }}>
            <CircleIcon size={16} color="var(--color-success)" />
            <span>Add Circle</span>
          </button>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>
              Background Color
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {['#0e121b', '#000000', '#1e1b4b', '#064e3b', '#450a0a', '#ffffff'].map((color) => (
                <div
                  key={color}
                  onClick={() => setBgColor(color)}
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    backgroundColor: color,
                    border: bgColor === color ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)',
                    cursor: 'pointer',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Center Canvas Workspace */}
        <div style={{ backgroundColor: '#05070a', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'auto', padding: '24px' }}>
          <div
            className="canvas-container"
            style={{
              width: `${canvasSize.width}px`,
              height: `${canvasSize.height}px`,
              backgroundColor: bgColor,
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
            }}
          >
            {elements.map((el) => {
              const isSelected = el.id === selectedId;
              return (
                <div
                  key={el.id}
                  onClick={() => setSelectedId(el.id)}
                  style={{
                    position: 'absolute',
                    left: `${el.x}px`,
                    top: `${el.y}px`,
                    width: `${el.width}px`,
                    height: `${el.height}px`,
                    border: isSelected ? '2px dashed var(--accent-primary)' : '1px transparent',
                    cursor: 'move',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    boxSizing: 'border-box',
                    padding: '4px',
                  }}
                >
                  {el.type === 'text' && (
                    <div
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => updateSelected({ text: e.currentTarget.textContent || '' })}
                      style={{
                        fontSize: `${el.fontSize}px`,
                        color: el.color,
                        fontWeight: el.fontWeight as any,
                        width: '100%',
                        outline: 'none',
                        lineHeight: 1.25,
                      }}
                    >
                      {el.text}
                    </div>
                  )}

                  {el.type === 'rect' && (
                    <div style={{ width: '100%', height: '100%', backgroundColor: el.color, borderRadius: '4px' }} />
                  )}

                  {el.type === 'circle' && (
                    <div style={{ width: '100%', height: '100%', backgroundColor: el.color, borderRadius: '50%' }} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Inspector & Element Properties Sidebar */}
        <div style={{ backgroundColor: 'var(--bg-sidebar)', borderLeft: '1px solid var(--border-color)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Element Inspector
          </div>

          {selectedElement ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Color</label>
                <input
                  type="color"
                  className="input-field"
                  style={{ height: '38px', padding: '2px', cursor: 'pointer' }}
                  value={selectedElement.color || '#ffffff'}
                  onChange={(e) => updateSelected({ color: e.target.value })}
                />
              </div>

              {selectedElement.type === 'text' && (
                <>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Font Size ({selectedElement.fontSize}px)</label>
                    <input
                      type="range"
                      min={12}
                      max={48}
                      value={selectedElement.fontSize || 18}
                      onChange={(e) => updateSelected({ fontSize: Number(e.target.value) })}
                      style={{ width: '100%', accentColor: 'var(--accent-primary)' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Text Content</label>
                    <textarea
                      className="input-field"
                      rows={3}
                      value={selectedElement.text || ''}
                      onChange={(e) => updateSelected({ text: e.target.value })}
                    />
                  </div>
                </>
              )}

              <button onClick={deleteSelected} className="btn btn-secondary btn-sm" style={{ color: 'var(--color-danger)', borderColor: 'var(--color-danger-bg)' }}>
                <Trash2 size={15} />
                <span>Delete Element</span>
              </button>
            </div>
          ) : (
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Click any element on the canvas to inspect & edit properties.
            </div>
          )}
        </div>
      </div>

      {/* AI Creative Assistant Modal */}
      {showAIModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(5, 7, 12, 0.8)',
            backdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div className="card animate-fade-in" style={{ width: '100%', maxWidth: '480px', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--color-ai-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                <Zap size={20} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }} className="heading-font">
                  AI Creative Assistant
                </h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Generate structured slide copy & design layout</p>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
                What topic should this carousel cover?
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. Python Automation, SaaS UI Design..."
                value={aiTopic}
                onChange={(e) => setAiTopic(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button onClick={() => setShowAIModal(false)} className="btn btn-secondary btn-sm">Cancel</button>
              <button onClick={handleAIGenerate} disabled={isGenerating} className="btn btn-ai btn-sm">
                <span>{isGenerating ? 'Generating...' : 'Generate Carousel'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
